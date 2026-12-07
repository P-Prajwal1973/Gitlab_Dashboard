import os
import re
import json
import time
import sqlite3
from datetime import datetime, timezone
from urllib.parse import urlparse

import requests
import pandas as pd
from bs4 import BeautifulSoup
from pydantic import BaseModel, Field
from google import genai
from google.genai import types

import time
from google.genai.errors import APIError


# ---------------------------------------------------------
# 1. Configuration & Target Public URLs
# ---------------------------------------------------------
RAW_DIR = "data/raw"
OUT_DIR = "data/processed"
os.makedirs(RAW_DIR, exist_ok=True)
os.makedirs(OUT_DIR, exist_ok=True)

HEADERS = {
    "User-Agent": "StageXDataAnalystAssessment/1.0 (StudentPortfolioProject; contact@example.com)",
    "Accept-Language": "en-US,en;q=0.9",
}

TARGET_URLS = {
    "company_about": "https://about.gitlab.com/company/",
    "leadership_team": "https://about.gitlab.com/company/team/e-group/",
    "global_locations": "https://about.gitlab.com/company/visiting/",
    "platform_products": "https://about.gitlab.com/platform/",
    "wikipedia_overview": "https://en.wikipedia.org/wiki/GitLab_Inc.",
    "sec_subsidiaries": "https://www.sec.gov/Archives/edgar/data/1653482/000162828024012963/gitlab-20240131xexx211fy24.htm",
}


# ---------------------------------------------------------
# 2. Strict Pydantic Output Schema (Task 3 & Task 4)
# ---------------------------------------------------------
class SocialLinks(BaseModel):
    linkedin: str | None = None
    github: str | None = None
    x_twitter: str | None = None
    youtube: str | None = None


class CompanyOverview(BaseModel):
    company_name: str
    ticker_symbol: str | None = None
    founded_year: int | None = None
    incorporated_year: int | None = None
    founders: list[str]
    headquarters: str
    operating_model: str
    employee_count_estimate: int | None = None
    industry: str
    business_domains: list[str]
    website: str
    social_links: SocialLinks
    ai_executive_summary: str
    missing_fields_flagged: list[str]


class LeaderProfile(BaseModel):
    id: str
    name: str
    role_designation: str
    category: str = Field(description="C-Suite, Board of Directors, or VP / Senior Leadership")
    department: str
    in_seat_since: str | None = None
    bio_summary: str
    profile_url: str | None = None
    linkedin_url: str | None = None
    source_url: str


class OfficeLocation(BaseModel):
    entity_name: str
    city: str
    country: str
    region: str = Field(description="North America, EMEA, APAC, or LATAM")
    type: str


class ProductService(BaseModel):
    name: str
    category: str
    deployment_models: list[str]
    description: str


class Subsidiary(BaseModel):
    name: str
    jurisdiction: str
    region: str


class InvestorAcquisition(BaseModel):
    name: str
    relationship_type: str
    domain: str


class Partner(BaseModel):
    name: str
    partner_type: str


class NetworkAndPresence(BaseModel):
    locations: list[OfficeLocation]
    products_and_services: list[ProductService]
    subsidiaries: list[Subsidiary]
    investors_and_acquisitions: list[InvestorAcquisition]
    partners: list[Partner]


class GitLabIntelligenceSchema(BaseModel):
    company_overview: CompanyOverview
    people_and_leadership: list[LeaderProfile]
    network_and_presence: NetworkAndPresence


# ---------------------------------------------------------
# 3. Step 1: Web Scraping & Local Raw Caching (Task 2)
# ---------------------------------------------------------
def fetch_and_cache_pages(urls: dict[str, str], force_refresh: bool = False) -> dict[str, str]:
    extracted_texts = {}

    for key, url in urls.items():
        raw_html_path = os.path.join(RAW_DIR, f"{key}.html")
        clean_txt_path = os.path.join(RAW_DIR, f"{key}.txt")

        if os.path.exists(raw_html_path) and not force_refresh:
            print(f"[CACHE HIT] Loading local raw HTML for {key}")
            with open(raw_html_path, "r", encoding="utf-8") as f:
                html = f.read()
        else:
            print(f"[FETCHING] {url}")
            try:
                resp = requests.get(url, headers=HEADERS, timeout=20)
                resp.raise_for_status()
                html = resp.text
                with open(raw_html_path, "w", encoding="utf-8") as f:
                    f.write(html)
                time.sleep(1.2)
            except Exception as e:
                print(f"[ERROR] Failed fetching {url}: {e}")
                continue

        soup = BeautifulSoup(html, "html.parser")
        for tag in soup(["script", "style", "noscript", "svg", "iframe"]):
            tag.decompose()

        links = []
        for a in soup.find_all("a", href=True):
            href = a["href"]
            if any(domain in href for domain in ["linkedin.com", "github.com", "x.com", "twitter.com", "youtube.com", "/company/team"]):
                links.append(f"{a.get_text(strip=True)} -> {href}")

        visible_text = re.sub(r"\n{3,}", "\n\n", soup.get_text(separator="\n", strip=True))
        combined = f"SOURCE_URL: {url}\n\n--- VISIBLE TEXT ---\n{visible_text[:28000]}\n\n--- EXTRACTED SOCIAL/PROFILE LINKS ---\n" + "\n".join(sorted(set(links))[:80])

        with open(clean_txt_path, "w", encoding="utf-8") as f:
            f.write(combined)

        extracted_texts[key] = combined

    return extracted_texts


# ---------------------------------------------------------
# 4. Step 2: AI Extraction, Deduplication & Validation (Task 3)
# ---------------------------------------------------------
def process_with_ai(raw_corpus: dict[str, str]) -> GitLabIntelligenceSchema:
    client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])

    merged_context = "\n\n========================================\n\n".join(
        [f"DOCUMENT KEY: {k}\n{v}" for k, v in raw_corpus.items()]
    )

    prompt = f"""
You are a strict data extraction and intelligence structuring engine.
Extract GitLab Inc. company intelligence ONLY from the provided raw scraped documents below.

CRITICAL RULES:
1. ZERO HALLUCINATION: Do NOT invent any executive names, dates, titles, LinkedIn URLs, locations, or subsidiaries not explicitly supported by the source text.
2. MISSING DATA FLAGGING: If an expected field (such as a specific LinkedIn URL or start date) is absent in the scraped text, set it to null and list the missing item in `missing_fields_flagged`.
3. ROLE CLASSIFICATION: Classify every person in `people_and_leadership` into `"C-Suite"`, `"Board of Directors"`, or `"VP / Senior Leadership"`.
4. DEDUPLICATION: Merge duplicate person entries, office locations, or subsidiaries across sources so each entity appears once.
5. GROUNDED SUMMARIES: Write concise, factual 2-sentence summaries grounded strictly in the scraped text.

RAW SCRAPED CORPUS:
{merged_context}
"""


    models_to_try = ["gemini-3.5-flash-lite", "gemini-2.5-flash"]
    response = None

    for model_name in models_to_try:
        for attempt in range(3):
            try:
                response = client.models.generate_content(
                    model=model_name,
                    contents=prompt,
                    config=types.GenerateContentConfig(
                        response_mime_type="application/json",
                        response_schema=GitLabIntelligenceSchema,
                        temperature=0.0,
                    ),
                )
                break
            except APIError as e:
                if e.code in (429, 503) and attempt < 2:
                    wait_s = 2 ** attempt
                    print(f"[RETRY] {model_name} returned {e.code}, waiting {wait_s}s...")
                    time.sleep(wait_s)
                else:
                    print(f"[WARN] {model_name} failed ({e.code}), trying next...")
                    break
        if response is not None:
            break

    if response is None:
        raise RuntimeError("All Gemini models temporarily unavailable after retries.")

    parsed_data = GitLabIntelligenceSchema.model_validate_json(response.text)
    return parsed_data


# ---------------------------------------------------------
# 5. Step 3: Post-Processing, Deduplication & Hallucination Spot-Check
# ---------------------------------------------------------
def verify_and_clean(data: GitLabIntelligenceSchema, raw_corpus: dict[str, str]) -> dict:
    full_raw_lower = "\n".join(raw_corpus.values()).lower()

    seen_names = set()
    verified_leaders = []
    hallucination_warnings = []

    for idx, person in enumerate(data.people_and_leadership, start=1):
        norm_name = person.name.strip().lower()
        if norm_name in seen_names:
            continue
        seen_names.add(norm_name)

        if norm_name not in full_raw_lower:
            hallucination_warnings.append(f"Name not matched verbatim in raw text: {person.name}")

        if person.linkedin_url and "linkedin.com" not in person.linkedin_url.lower():
            person.linkedin_url = None
            data.company_overview.missing_fields_flagged.append(f"{person.name}: invalid LinkedIn URL removed")

        person.id = f"exec-{idx:03d}"
        verified_leaders.append(person)

    data.people_and_leadership = verified_leaders
    data.company_overview.missing_fields_flagged = sorted(set(data.company_overview.missing_fields_flagged))

    if hallucination_warnings:
        print("[SPOT-CHECK WARNINGS]:")
        for w in hallucination_warnings:
            print("  -", w)
    else:
        print("[SPOT-CHECK PASSED] 100% of extracted executive names verified against raw scraped HTML.")

    final_payload = {
        "metadata": {
            "company_slug": "gitlab",
            "last_scraped_utc": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "sources_scraped": list(TARGET_URLS.values()),
            "spot_check_warnings": hallucination_warnings,
        },
        **data.model_dump(),
    }
    return final_payload


# ---------------------------------------------------------
# 6. Step 4: Export JSON, Normalized CSVs & SQLite DB (Task 4)
# ---------------------------------------------------------
def export_datasets(payload: dict):
    json_path = os.path.join(OUT_DIR, "gitlab_intelligence.json")
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)

    overview_df = pd.json_normalize(payload["company_overview"])
    leaders_df = pd.DataFrame(payload["people_and_leadership"])
    locations_df = pd.DataFrame(payload["network_and_presence"]["locations"])
    products_df = pd.DataFrame(payload["network_and_presence"]["products_and_services"])
    subsidiaries_df = pd.DataFrame(payload["network_and_presence"]["subsidiaries"])
    acquisitions_df = pd.DataFrame(payload["network_and_presence"]["investors_and_acquisitions"])
    partners_df = pd.DataFrame(payload["network_and_presence"]["partners"])

    overview_df.to_csv(os.path.join(OUT_DIR, "company_overview.csv"), index=False)
    leaders_df.to_csv(os.path.join(OUT_DIR, "people_and_leadership.csv"), index=False)
    locations_df.to_csv(os.path.join(OUT_DIR, "locations.csv"), index=False)
    products_df.to_csv(os.path.join(OUT_DIR, "products_and_services.csv"), index=False)
    subsidiaries_df.to_csv(os.path.join(OUT_DIR, "subsidiaries.csv"), index=False)
    acquisitions_df.to_csv(os.path.join(OUT_DIR, "investors_and_acquisitions.csv"), index=False)
    partners_df.to_csv(os.path.join(OUT_DIR, "partners.csv"), index=False)

    db_path = os.path.join(OUT_DIR, "gitlab_intelligence.db")
    conn = sqlite3.connect(db_path)
    for table_name, df in [
        ("company_overview", overview_df.astype(str)),
        ("people_and_leadership", leaders_df),
        ("locations", locations_df),
        ("products_and_services", products_df.astype(str)),
        ("subsidiaries", subsidiaries_df),
        ("investors_and_acquisitions", acquisitions_df),
        ("partners", partners_df),
    ]:
        if not df.empty:
            df.to_sql(table_name, conn, if_exists="replace", index=False)

    sql_dump_path = os.path.join(OUT_DIR, "gitlab_intelligence_dump.sql")
    with open(sql_dump_path, "w", encoding="utf-8") as f:
        for line in conn.iterdump():
            f.write(f"{line}\n")
    conn.close()

    print(f"[EXPORT COMPLETE] Saved JSON, 7 CSVs, SQLite DB, and SQL dump to '{OUT_DIR}/'")


if __name__ == "__main__":
    raw_docs = fetch_and_cache_pages(TARGET_URLS, force_refresh=False)
    structured_ai = process_with_ai(raw_docs)
    clean_payload = verify_and_clean(structured_ai, raw_docs)
    export_datasets(clean_payload)
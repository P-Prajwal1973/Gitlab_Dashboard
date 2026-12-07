# Gitlab_Dashboard

# GitLab Inc. — Company Intelligence Platform

An end-to-end data collection, AI processing, storage, and interactive visualization project built for the **Stage-X Space Practical Technical Assessment (Data Analyst)**.

## Architecture & Workflow

1. **Automated Extraction (`scrape_and_process.py`)**: Fetches publicly accessible GitLab and reference pages (`about.gitlab.com`, Wikipedia, and SEC filings), strips non-content tags, extracts links, and caches raw HTML/text locally under `data/raw/`.
2. **AI Structuring & Validation**: Uses the Gemini API (`google-genai`) with a strict Pydantic schema (`GitLabIntelligenceSchema`) at `temperature=0.0` to classify leadership roles, write grounded summaries, deduplicate entities, and flag missing fields.
3. **Verification & Storage (`data/processed/`)**: Verifies extracted executive names against raw scraped text (`spot_check_warnings`) and exports:
   - `gitlab_intelligence.json` (unified structured dataset)
   - Normalized `.csv` tables (`company_overview.csv`, `people_and_leadership.csv`, `locations.csv`, `products_and_services.csv`, `subsidiaries.csv`, `investors_and_acquisitions.csv`, `partners.csv`)
   - `gitlab_intelligence.db` (SQLite database) and `gitlab_intelligence_dump.sql`
4. **Interactive Dashboard (`Dashboard/`)**: Built with React, Vite, and `lucide-react`, featuring a company overview, dynamic visualizations, a searchable and filterable leadership directory with profile modals, company network tabs, and a data provenance view.

## Run Locally

### 1. Data Pipeline

Install the Python dependencies:

```bash
pip install requests beautifulsoup4 pandas pydantic google-genai
```

Set your Gemini API key in PowerShell (or configure it in your shell environment):

```powershell
$env:GEMINI_API_KEY = "your_api_key_here"
python scrape_and_process.py
```

On macOS or Linux, set the key with:

```bash
export GEMINI_API_KEY="your_api_key_here"
python scrape_and_process.py
```

The pipeline writes raw source files to `data/raw/` and structured outputs to `data/processed/`. Keep API keys out of source control.

### 2. Dashboard

```bash
cd Dashboard
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build, run `npm run build` from the `Dashboard/` directory.

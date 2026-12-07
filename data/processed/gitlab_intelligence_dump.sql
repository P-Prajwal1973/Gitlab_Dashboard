BEGIN TRANSACTION;
CREATE TABLE "company_overview" (
"company_name" TEXT,
  "ticker_symbol" TEXT,
  "founded_year" TEXT,
  "incorporated_year" TEXT,
  "founders" TEXT,
  "headquarters" TEXT,
  "operating_model" TEXT,
  "employee_count_estimate" TEXT,
  "industry" TEXT,
  "business_domains" TEXT,
  "website" TEXT,
  "ai_executive_summary" TEXT,
  "missing_fields_flagged" TEXT,
  "social_links.linkedin" TEXT,
  "social_links.github" TEXT,
  "social_links.x_twitter" TEXT,
  "social_links.youtube" TEXT
);
INSERT INTO "company_overview" VALUES('GitLab Inc.','GTLB','2011','2014','[''Dmytro Zaporozhets'', ''Sytse Sijbrandij'']','San Francisco, CA, United States','All-remote','2375','Software','[''DevOps'', ''DevSecOps'', ''Source Code Management'', ''CI/CD'', ''Agentic AI'', ''Application Security'']','https://about.gitlab.com/company/','GitLab Inc. operates and develops an intelligent orchestration platform and open-core DevOps software package used by millions to develop, secure, and operate software. Operating as a major all-remote company, it provides comprehensive DevSecOps and agentic AI tools across a unified control plane.','[''github'']','https://www.linkedin.com/company/gitlab-com','None','https://twitter.com/gitlab','https://www.youtube.com/channel/UCnMGQ8QHMAnVIsI3xJrihhg');
CREATE TABLE "investors_and_acquisitions" (
"name" TEXT,
  "relationship_type" TEXT,
  "domain" TEXT
);
INSERT INTO "investors_and_acquisitions" VALUES('Y Combinator','Seed Accelerator','Startup Accelerator');
INSERT INTO "investors_and_acquisitions" VALUES('Khosla Ventures','Series A Investor','Venture Capital');
INSERT INTO "investors_and_acquisitions" VALUES('August Capital','Series B Investor','Venture Capital');
INSERT INTO "investors_and_acquisitions" VALUES('GV','Series C Investor','Venture Capital');
INSERT INTO "investors_and_acquisitions" VALUES('ICONIQ Capital','Series D & E Investor','Venture Capital');
INSERT INTO "investors_and_acquisitions" VALUES('Goldman Sachs','Series E Investor','Investment Banking');
INSERT INTO "investors_and_acquisitions" VALUES('Gitorious','Acquisition','Git Hosting Service');
INSERT INTO "investors_and_acquisitions" VALUES('Gitter','Acquisition','Software Chat Startup');
INSERT INTO "investors_and_acquisitions" VALUES('Gemnasium','Acquisition','Vulnerability Scanning');
INSERT INTO "investors_and_acquisitions" VALUES('Peach Tech','Acquisition','Security Software & Fuzz Testing');
INSERT INTO "investors_and_acquisitions" VALUES('Fuzzit','Acquisition','Fuzz Security Testing');
INSERT INTO "investors_and_acquisitions" VALUES('UnReview','Acquisition','Code Review Automation');
INSERT INTO "investors_and_acquisitions" VALUES('Opstrace, Inc.','Acquisition','Software Monitoring & Observability');
INSERT INTO "investors_and_acquisitions" VALUES('Oxeye','Acquisition','Cloud-Native Application Security');
CREATE TABLE "locations" (
"entity_name" TEXT,
  "city" TEXT,
  "country" TEXT,
  "region" TEXT,
  "type" TEXT
);
INSERT INTO "locations" VALUES('GitLab Inc','San Francisco','United States','North America','Mailing Address');
INSERT INTO "locations" VALUES('GitLab Federal, LLC','Tysons','United States','North America','Mailing Address');
INSERT INTO "locations" VALUES('GitLab BV / GitLab IT BV','Amsterdam','Netherlands','EMEA','Office');
INSERT INTO "locations" VALUES('GitLab UK Ltd','London','United Kingdom','EMEA','Office');
INSERT INTO "locations" VALUES('GitLab France SAS','Paris','France','EMEA','Office');
INSERT INTO "locations" VALUES('GitLab GmbH','München','Germany','EMEA','Office');
INSERT INTO "locations" VALUES('GitLab PTY Ltd','North Sydney','Australia','APAC','Office');
INSERT INTO "locations" VALUES('GitLab Canada Corp.','Vancouver','Canada','North America','Office');
INSERT INTO "locations" VALUES('GitLab GK','Tokyo','Japan','APAC','Office');
INSERT INTO "locations" VALUES('GitLab Korea Limited','Seoul','South Korea','APAC','Office');
INSERT INTO "locations" VALUES('GitLab Singapore Holding PTE. LTD.','Singapore','Singapore','APAC','Office');
INSERT INTO "locations" VALUES('GitLab Singapore PTE LTD.','Singapore','Singapore','APAC','Office');
INSERT INTO "locations" VALUES('GitLab Ireland Limited','Dublin','Ireland','EMEA','Office');
INSERT INTO "locations" VALUES('GitLab Iberia SL','Madrid','Spain','EMEA','Office');
INSERT INTO "locations" VALUES('GitLab Israel Ltd','Tel Aviv','Israel','EMEA','Office');
INSERT INTO "locations" VALUES('GitLab India Private Ltd','Mumbai','India','APAC','Office');
CREATE TABLE "partners" (
"name" TEXT,
  "partner_type" TEXT
);
INSERT INTO "partners" VALUES('Google Cloud Platform','Cloud Provider and Integration Partner');
INSERT INTO "partners" VALUES('AWS','Cloud Provider Partner');
CREATE TABLE "people_and_leadership" (
"id" TEXT,
  "name" TEXT,
  "role_designation" TEXT,
  "category" TEXT,
  "department" TEXT,
  "in_seat_since" TEXT,
  "bio_summary" TEXT,
  "profile_url" TEXT,
  "linkedin_url" TEXT,
  "source_url" TEXT
);
INSERT INTO "people_and_leadership" VALUES('exec-001','Bill Staples','Chief Executive Officer','C-Suite','Executive Management',NULL,'Bill Staples serves as the Chief Executive Officer of GitLab Inc., guiding the company''s executive leadership and overall strategic vision.',NULL,NULL,'https://about.gitlab.com/company/team/e-group/');
INSERT INTO "people_and_leadership" VALUES('exec-002','Jessica Ross','Chief Financial Officer','C-Suite','Finance',NULL,'Jessica Ross acts as the Chief Financial Officer, overseeing the financial operations and fiscal strategies of the company.',NULL,NULL,'https://about.gitlab.com/company/team/e-group/');
INSERT INTO "people_and_leadership" VALUES('exec-003','Ian Steward','Chief Revenue Officer','C-Suite','Revenue',NULL,'Ian Steward is the Chief Revenue Officer responsible for driving global sales growth and revenue expansion across markets.',NULL,NULL,'https://about.gitlab.com/company/team/e-group/');
INSERT INTO "people_and_leadership" VALUES('exec-004','Thomas Lloyd','Chief Business and Legal Officer','C-Suite','Legal and Business',NULL,'Thomas Lloyd leads corporate business strategies and legal affairs as the Chief Business and Legal Officer.',NULL,NULL,'https://about.gitlab.com/company/team/e-group/');
INSERT INTO "people_and_leadership" VALUES('exec-005','Manav Khurana','Chief Product and Marketing Officer','C-Suite','Product and Marketing',NULL,'Manav Khurana manages product development and marketing operations as the Chief Product and Marketing Officer.',NULL,NULL,'https://about.gitlab.com/company/team/e-group/');
INSERT INTO "people_and_leadership" VALUES('exec-006','Siva Padisetty','Chief Technology Officer','C-Suite','Technology',NULL,'Siva Padisetty serves as the Chief Technology Officer, overseeing technical execution and engineering strategies.',NULL,NULL,'https://about.gitlab.com/company/team/e-group/');
INSERT INTO "people_and_leadership" VALUES('exec-007','Manu Narayan','Chief Information Officer','C-Suite','Information Technology',NULL,'Manu Narayan holds the position of Chief Information Officer, managing the company''s internal IT infrastructure and architecture.',NULL,NULL,'https://about.gitlab.com/company/team/e-group/');
INSERT INTO "people_and_leadership" VALUES('exec-008','Chaim Mazal','Chief Information Security Officer','C-Suite','Security',NULL,'Chaim Mazal is the Chief Information Security Officer responsible for enterprise security and data protection guardrails.',NULL,NULL,'https://about.gitlab.com/company/team/e-group/');
INSERT INTO "people_and_leadership" VALUES('exec-009','Rob Allen','Chief People Officer','C-Suite','Human Resources',NULL,'Rob Allen serves as the Chief People Officer, directing human resources, people operations, and all-remote workplace culture.',NULL,NULL,'https://about.gitlab.com/company/team/e-group/');
INSERT INTO "people_and_leadership" VALUES('exec-010','Sherrod Patching','Chief Customer Officer','C-Suite','Customer Success',NULL,'Sherrod Patching is the Chief Customer Officer managing global customer success, engagement, and support relations.',NULL,NULL,'https://about.gitlab.com/company/team/e-group/');
INSERT INTO "people_and_leadership" VALUES('exec-011','Sytse "Sid" Sijbrandij','Chairman','Board of Directors','Board',NULL,'Sytse Sijbrandij is a co-founder of GitLab and serves as the Chairman of the Board of Directors.',NULL,NULL,'https://en.wikipedia.org/wiki/GitLab_Inc.');
CREATE TABLE "products_and_services" (
"name" TEXT,
  "category" TEXT,
  "deployment_models" TEXT,
  "description" TEXT
);
INSERT INTO "products_and_services" VALUES('GitLab Duo Agent Platform','Agentic AI','[''Multi-tenant SaaS'', ''Self-Managed'', ''Single-tenant SaaS'']','Orchestrates AI agents across the software development lifecycle to automate workflows and tasks.');
INSERT INTO "products_and_services" VALUES('CI/CD','Continuous Integration & Delivery','[''Multi-tenant SaaS'', ''Self-Managed'']','Built-in continuous integration and delivery pipelines for automated testing, building, and deployments.');
INSERT INTO "products_and_services" VALUES('Source Code Management','Version Control','[''Multi-tenant SaaS'', ''Self-Managed'']','Distributed version control repositories and code review workflows based on Git.');
INSERT INTO "products_and_services" VALUES('Application Security Testing','Security & Governance','[''Multi-tenant SaaS'', ''Self-Managed'']','Static and dynamic application security testing, vulnerability scanning, and compliance management.');
INSERT INTO "products_and_services" VALUES('Orbit Context Graph','Visibility & Measurement','[''Multi-tenant SaaS'', ''Self-Managed'']','Drives data-driven insights, analytics, and lifecycle context across the software delivery process.');
CREATE TABLE "subsidiaries" (
"name" TEXT,
  "jurisdiction" TEXT,
  "region" TEXT
);
INSERT INTO "subsidiaries" VALUES('GitLab Federal, LLC','United States','North America');
INSERT INTO "subsidiaries" VALUES('GitLab GK','Japan','APAC');
INSERT INTO "subsidiaries" VALUES('GitLab Korea Limited','South Korea','APAC');
INSERT INTO "subsidiaries" VALUES('GitLab B.V.','Netherlands','EMEA');
INSERT INTO "subsidiaries" VALUES('GitLab IT B.V.','Netherlands','EMEA');
INSERT INTO "subsidiaries" VALUES('GitLab UK Limited','United Kingdom','EMEA');
INSERT INTO "subsidiaries" VALUES('GitLab GmbH','Germany','EMEA');
INSERT INTO "subsidiaries" VALUES('GITLAB PTY LTD','Australia','APAC');
INSERT INTO "subsidiaries" VALUES('GITLAB CANADA CORP.','Canada','North America');
INSERT INTO "subsidiaries" VALUES('GitLab France','France','EMEA');
INSERT INTO "subsidiaries" VALUES('GITLAB IRELAND LIMITED','Ireland','EMEA');
INSERT INTO "subsidiaries" VALUES('GitLab Services Inc.','United States','North America');
INSERT INTO "subsidiaries" VALUES('GITLAB SINGAPORE HOLDING PTE. LTD.','Singapore','APAC');
INSERT INTO "subsidiaries" VALUES('GITLAB SINGAPORE PTE. LTD.','Singapore','APAC');
INSERT INTO "subsidiaries" VALUES('GitLab Information Technology (Hubei) Co., Ltd.','China','APAC');
INSERT INTO "subsidiaries" VALUES('JiHu Innovation (Beijing) Information Technology Co., Ltd','China','APAC');
INSERT INTO "subsidiaries" VALUES('JiHu GitLab Technology Limited','Hong Kong','APAC');
INSERT INTO "subsidiaries" VALUES('JiHu Information Technology (Chongqing) Co., Ltd','China','APAC');
INSERT INTO "subsidiaries" VALUES('GitLab Iberia, S.L.','Spain','EMEA');
INSERT INTO "subsidiaries" VALUES('GitLab India Private Limited','India','APAC');
COMMIT;

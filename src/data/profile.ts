export interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  role: string;
  diagram?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
  challenge: string;
  architecture: string[];
  execution: string[];
  impact: string[];
  stack: string[];
  ctaResource?: {
    label: string;
    href: string;
  };
}

export interface ExperienceItem {
  company: string;
  location: string;
  period: string;
  badge: string;
  roles: {
    title: string;
    period?: string;
    highlights: {
      lead: string;
      text: string;
    }[];
  }[];
}

export interface SkillGroup {
  title: string;
  accent: "cyan" | "emerald" | "violet";
  description: string;
  items: string[];
}

export interface AssessmentScore {
  name: string;
  percentile: number;
  issuer: string;
  date: string;
}

export const PROFILE = {
  name: "Maulana Habibie",
  initials: "MH",
  headline: "Quality Assurance & Test Automation Engineer",
  subHeadline: "UI Automation · REST API · Microservices · AI QA Tooling",
  location: "Depok / Greater Jakarta, Indonesia",
  shortLocation: "Jakarta, Indonesia",
  email: "maulanahabibie012@gmail.com",
  phone: "+62 812-2388-6938",
  whatsappUrl: "https://wa.me/6281223886938",
  linkedin: "https://www.linkedin.com/in/maulabib",
  linkedinLabel: "linkedin.com/in/maulabib",
  github: "https://github.com/maulanahabibie012",
  githubLabel: "github.com/maulanahabibie012",
  portfolioUrl: "https://portofolio-maulana-habibie.vercel.app",
  portfolioLabel: "portofolio-maulana-habibie.vercel.app",
  availability: "Open to QA Automation, Senior QA & SDET Roles",
  summary:
    "Results-driven Quality Assurance & Test Automation Engineer with 5+ years of IT and software quality experience across Indonesia's two largest telecommunications ecosystems (XLSMART / XL Axiata and Telkomsel), EdTech, and FinTech platforms. Specialized in UI & REST API test automation (Katalon Studio, Groovy, Postman), enterprise system migration validation, microservices/event-driven testing, and building custom Python & AI-assisted QA validation tools.",
  aboutParagraphs: [
    "Most bugs that break production don't hide in simple UI buttons—they hide in mismatched API contracts, broken event payloads, and edge cases between disconnected systems. Over the past 5+ years, I have focused on catching those high-impact failures before customers ever see them.",
    "Currently supporting the API & Microservices — Enterprise Product Catalog squad at PT XLSMART Telecom Sejahtera Tbk. (via IDStar), I work at the intersection of test automation and systems integration: validating core catalog migrations, engineering modular YAML data-driven UI suites in Katalon Studio (Groovy), and building local Python + LLM-assisted validation tools that keep production releases defect-free.",
    "Previously, I spent 3.5+ years at Telkom Sigma advancing from Business Analyst to Manual QA and QA Automation Engineer across 7+ Telkomsel platforms—backed by earlier product design and usability testing experience at Kelas Pintar and Telkom University. That cross-functional lens lets me verify software across system architecture, SQL/API data integrity, and real user experience simultaneously.",
  ],
  heroMetrics: [
    { value: "5+", label: "Years in IT & QA", sub: "XLSMART & Telkomsel" },
    { value: "39", label: "Automated UI Suites", sub: "+5,500 LOC · 44 Steps" },
    { value: "2.8K+", label: "LOC Python QA Tool", sub: "3-Way Diff + AI Triage" },
    { value: "0", label: "Escaped Prod Incidents", sub: "3 Release Waves Signed Off" },
  ],
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "python-3-way-validator",
    tag: "Internal QA Tooling · Python · Migration QA",
    title: "Custom 3-System Python Validator & Evidence Engine",
    subtitle:
      "Automating cross-system JSON and multi-sheet Excel payload reconciliation during an enterprise telecom catalog migration.",
    role: "Creator & QA Integration Engineer",
    diagram: {
      src: "/diagrams/post1-validator-diagram.png",
      alt: "Sanitized architecture diagram of the Custom 3-System Python Validator showing System A, System B, and System C flowing into the Python 3-Way Reconciliation Engine and generating Pass/Fail Reports, Defect Routing, and Evidence Packs.",
      caption:
        "Sanitized 3-way reconciliation architecture — zero cloud dependency, deterministic rule matching, and one-click evidence packaging.",
      width: 1200,
      height: 1500,
    },
    challenge:
      "During a core catalog migration across three disconnected enterprise layers (source configuration portal JSON, event-driven middleware outbox JSON, and target catalog multi-sheet Excel exports), manually inspecting 40+ nested product attributes per test case against a complex mapping specification was slow, error-prone, and sparked recurring ownership debates between internal middleware and external vendor teams.",
    architecture: [
      "Built a standalone local web application (~2,800+ LOC in Python, HTML, and JavaScript) with zero external cloud dependencies.",
      "Implemented a schema normalizer parsing nested JSON payloads and multi-sheet Excel exports into unified key-value comparison matrices.",
      "Encoded official mapping rules directly into a deterministic diff engine outputting exact PASS, MISSING, UNMATCH, and KNOWN_ISSUE classifications.",
    ],
    execution: [
      "Added automated ownership routing to isolate middleware transformation gaps from target platform ingestion defects prior to escalation.",
      "Built a one-click Evidence Pack generator producing structured Word (DOCX), Excel (XLSX), and raw payload logs synchronized for dual issue trackers.",
      "Documented operational guides so fellow QA engineers on the same migration could run standardized checks independently.",
    ],
    impact: [
      "Reduced per-case multi-system payload reconciliation from manual spreadsheet cross-checking down to seconds.",
      "Eliminated copy-paste drift across dual defect tracking systems (Jira/Zephyr & external vendor tracker).",
      "Delivered 100% traceability and clear ownership routing across every migration test cycle.",
    ],
    stack: [
      "Python",
      "openpyxl",
      "python-docx",
      "ThreadingHTTPServer",
      "Vanilla HTML/JS",
      "REST JSON",
      "Excel Schema Validation",
    ],
  },
  {
    id: "deterministic-llm-triage",
    tag: "AI × QA Engineering · LLM API · Zero Hallucinations",
    title: "Deterministic Code + LLM API Defect Triage Pipeline",
    subtitle:
      "Wiring an enterprise OpenAI-compatible LLM gateway strictly behind deterministic Python diffs to accelerate root-cause reporting without hallucinations.",
    role: "QA Automation & AI Workflow Builder",
    diagram: {
      src: "/diagrams/post3-llm-triage-diagram.png",
      alt: "Sanitized architecture diagram of the Deterministic Code + LLM API Triage Pipeline showing Test Failure flowing through Deterministic Rule Filter (Python), LLM Root-Cause Categorizer, and Actionable QA Summary & Sign-Off.",
      caption:
        "Golden Rule: never ask an LLM to validate raw payloads directly—compute exact facts in Python first, then constrain the LLM to structured reasoning.",
      width: 1200,
      height: 1500,
    },
    challenge:
      "Pasting raw API responses into an LLM and asking it to 'find bugs' causes fabricated field names and false positives—which destroys QA credibility in enterprise engineering. At the same time, writing detailed root-cause explanations and bilingual escalation summaries (English for external vendors, Bahasa Indonesia for internal developers) created heavy reporting overhead during tight sprint cycles.",
    architecture: [
      "Stage 1–2 (Zero AI): Local Python rule filter computes exact factual diffs and redacts bearer tokens, credentials, and raw PII before any model call.",
      "Stage 3 (Constrained LLM): Sends only compact verified diff JSON to an enterprise OpenAI-compatible LLM gateway at low temperature (0.2) with a strict JSON output schema.",
      "Stage 4 (Human-in-the-Loop): QA engineer verifies every categorized finding against the deterministic diff before creating or updating tickets.",
    ],
    execution: [
      "Applied AI API integration engineering patterns (prompt grounding, temperature control, defensive JSON parsing, and schema fallbacks).",
      "Generated tailored escalation drafts automatically routed by ownership (internal middleware team vs. external vendor engineering team).",
      "Maintained strict local `.env` credential isolation—zero API secrets ever exposed to browser bundles or repositories.",
    ],
    impact: [
      "Zero hallucinated bug reports across cross-border vendor and internal developer defect escalations.",
      "Accelerated root-cause documentation and daily testing log reporting while preserving 100% factual accuracy.",
      "Demonstrated practical, NDA-safe enterprise AI adoption directly inside daily QA operations.",
    ],
    stack: [
      "Python",
      "OpenAI-Compatible LLM API",
      "Structured JSON Output",
      "PII Redaction",
      "Human-in-the-Loop QA",
      "Defect Triage",
    ],
  },
  {
    id: "enterprise-katalon-ui-automation",
    tag: "UI Test Automation · Katalon Studio · Groovy · GitLab MR",
    title: "Enterprise UI Automation Suite & 5-Module QA Curriculum",
    subtitle:
      "Scaling a Natural Language Step Engine with 39 YAML data-driven scenarios, 44 reusable Groovy steps, and structured intern onboarding.",
    role: "QA Automation Engineer & Onboarding Buddy",
    challenge:
      "Rapid BAU releases on a complex enterprise product configuration portal—spanning 13 telecom product families, multi-filter search modals, bulk draft deletion, and multi-role RBAC menus—created heavy manual regression overhead. Simultaneously, newly onboarded QA interns struggled to navigate the multi-layered automation architecture.",
    architecture: [
      "Extended an enterprise Katalon Studio Natural Language Step Engine separating YAML data fixtures from reusable Groovy business steps.",
      "Engineered 83 dynamic parameterized Object Repository locators—eliminating fragile absolute XPaths across high-change UI components.",
      "Refactored feature-specific helpers out of shared utility layers (`ElementUtils`, `Validate`, `GlossarySteps`) following strict Senior Lead Merge Request reviews.",
    ],
    execution: [
      "Delivered 39 automated UI scenarios (+5,500 LOC) covering Single Request Multi-Filter (16), Multiple Delete Draft (12), and Multiple Role RBAC Switching (11).",
      "Resolved complex YAML merge conflicts cleanly across 97 shared repository scenarios with zero Groovy parser or static audit errors.",
      "Authored a 5-Module Hands-On Katalon UI Learning Curriculum (automated via Python & Node.js document generators) and 93-term domain Knowledge Base to mentor QA interns.",
    ],
    impact: [
      "Replaced repetitive manual regression on core filter, bulk-action, and RBAC matrix flows with repeatable, self-contained automated suites.",
      "Passed Senior Lead GitLab Merge Request reviews with clean separation of concerns and zero branch regressions.",
      "Accelerated QA intern and peer ramp-up through structured, self-service framework documentation.",
    ],
    stack: [
      "Katalon Studio",
      "Groovy",
      "YAML Data-Driven",
      "Dynamic XPath",
      "GitLab MR Reviews",
      "RBAC Testing",
      "Technical Mentoring",
    ],
    ctaResource: {
      label: "View 7-Slide Automation Cheat Sheet (PDF)",
      href: "/assets/qa-automation-cheatsheet.pdf",
    },
  },
];

export const SECONDARY_FOUNDATIONS = [
  {
    category: "Enterprise API & Release Quality",
    title: "Zero-Defect Core API Audit & Multi-Wave Production Sanity",
    summary:
      "Achieved 100% pass rate across 13 owned migration API test cases (45/45 requests, 0 escaped defects), proactively audited 3 peer query APIs catching critical contract/truncation bugs affecting 100+ catalog offers, and signed off 3 consecutive Production Sanity release waves with 0 escaped production incidents.",
    tags: ["REST API", "Postman", "Swagger/OpenAPI", "Production Sanity", "Drools Rules"],
  },
  {
    category: "Telco Digital QA Portfolio",
    title: "End-to-End QA Automation & Manual Suites (7+ Flagship Products)",
    summary:
      "Over 3+ years at Telkom Sigma, delivered automated & manual UI, REST API, SQL database validation, UAT, and regression testing across major Telkomsel consumer and enterprise digital products (Dunia Games, Telkomsel Portal, Elisa, MyAds, Fancy, Renata, FMC, Game Max, TSurvey).",
    tags: ["Katalon Studio", "Postman", "SQL", "Jira", "Agile & Waterfall"],
  },
  {
    category: "AI Engineering Capstone",
    title: "AI Productivity & AI API Integration Capstone (Hacktiv8)",
    summary:
      "Built an end-to-end AI Chatbot application applying modern LLM API integration, prompt structuring, and production-minded developer workflows—directly informing my enterprise AI-assisted QA tooling work.",
    tags: ["LLM API", "Prompt Engineering", "JavaScript", "Python", "GitHub"],
    href: "https://github.com/maulanahabibie012",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Test Automation & QA Engineering",
    accent: "cyan",
    description:
      "End-to-end quality ownership from test architecture and automated regression suites to zero-impact Production Sanity sign-off.",
    items: [
      "Katalon Studio (Web UI & API)",
      "Groovy & Natural Language Step Engine",
      "YAML Data-Driven Testing",
      "Postman (REST API & JWT Auth)",
      "Swagger / OpenAPI Contract Testing",
      "System Integration Testing (SIT)",
      "UAT & Regression Automation",
      "Production Sanity & Release Sign-Off",
      "RBAC & Negative / Boundary Testing",
      "Characterization Testing Concepts",
    ],
  },
  {
    title: "QA Tooling, Programming & Data",
    accent: "emerald",
    description:
      "Building lightweight engineering utilities, data validators, and SQL verification scripts that eliminate repetitive manual friction.",
    items: [
      "Python (openpyxl, python-docx, HTTP)",
      "Enterprise LLM / OpenAI-Compatible APIs",
      "SQL (PostgreSQL / DBeaver)",
      "Groovy & JavaScript / TypeScript",
      "React, Next.js & Tailwind CSS",
      "Node.js Automation Scripts",
      "Git & GitLab (MR Reviews & Merge)",
      "Power BI, Tableau & Excel",
    ],
  },
  {
    title: "Enterprise Systems & Product Rigor",
    accent: "violet",
    description:
      "Cross-functional fluency bridging backend microservices, business rule engines, defect workflows, and user experience clarity.",
    items: [
      "Microservices & Event-Driven QA",
      "Business Rule Engine Validation (Drools)",
      "Enterprise Product Catalog Migrations",
      "Jira, Zephyr & Multi-Tracker Sync",
      "Agile (Scrum) & Waterfall Delivery",
      "PRD / FSD Gap Analysis",
      "Figma & Usability Testing",
      "IT Core Showcases & Intern Mentoring",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "PT XLSMART Telecom Sejahtera Tbk. (via PT IDStar Cipta Teknologi)",
    location: "Jakarta, Indonesia · Hybrid",
    period: "Sep 2026 – Present",
    badge: "Current Role · Contract",
    roles: [
      {
        title: "QA Automation & API Test Engineer (APIMicro – Tester, Enterprise Product Catalog)",
        highlights: [
          {
            lead: "Enterprise Migration & REST API QA:",
            text: "Executed end-to-end integration and REST API validation for the core Amdocs EPC to Tencent ZSmart CPC catalog migration across COMPASS, n8n/Solace event outbox, and CPC Portal; achieved 100% pass rate across 13 owned API test cases (45/45 requests, 0 escaped API defects) and proactively audited 3 cross-team APIs to uncover critical contract/data defects impacting 100+ telecom offers.",
          },
          {
            lead: "Custom Internal QA Tooling (Python & AI):",
            text: "Architected and built a local 3-Way Data Reconciliation & Evidence Generator web application (~2,800+ LOC in Python, HTML/JS, and enterprise LLM API) automating JSON/Excel payload validation across 3 systems, internal vs. vendor root-cause triage, and audit-ready DOCX/XLSX evidence packaging.",
          },
          {
            lead: "Enterprise UI Test Automation (Katalon Studio / Groovy):",
            text: "Engineered 39 YAML data-driven UI automated scenarios, 44 reusable Groovy steps, and 83 dynamic Object Repository elements (+5,500 LOC) within a Natural Language Step Engine framework across Single Request Multi-Filter, Multiple Delete Draft, and Multiple Role RBAC; passed Senior Lead GitLab MR code reviews with zero merge conflicts.",
          },
          {
            lead: "Full-Cycle SIT, Rule Engine & Production Sanity:",
            text: "Delivered 11 BAU/enhancement initiatives (10 signed off through Production Sanity ACK, 1 SIT ACK complete) covering ~180 SIT and ~80 Production Sanity test cases across 13 telecom product families—validating Drools business rules, atomic 84-column batch upload rollbacks, scheduler workflows, RBAC/JWT auth guards, and DB-driven Maintenance Mode with zero escaped production incidents.",
          },
          {
            lead: "Technical Showcases, Knowledge Architecture & Mentoring:",
            text: "Led live technical SIT showcases for IT Core engineering and Product Owners, authored a 5-module Katalon UI learning curriculum and 93-term EPC Knowledge Base, and served as Onboarding Buddy mentoring QA interns and peers.",
          },
        ],
      },
    ],
  },
  {
    company: "PT. Sigma Cipta Caraka (Telkom Sigma)",
    location: "Jakarta, Indonesia · Hybrid / Remote",
    period: "Mar 2023 – Sep 2026",
    badge: "3 yrs 7 mos",
    roles: [
      {
        title: "ITQA Automation Engineer",
        period: "Nov 2025 – Sep 2026",
        highlights: [
          {
            lead: "UI & API Test Automation:",
            text: "Developed and executed automated and manual test suites using Katalon Studio and Postman, ensuring software compliance and minimizing post-release production defects.",
          },
          {
            lead: "UAT & Regression Automation:",
            text: "Automated User Acceptance Testing (UAT) and Regression Testing for system updates, safeguarding production stability and accelerating release sign-off across 7+ flagship Telkomsel products (Dunia Games, Telkomsel Portal, Elisa, MyAds, Fancy, Renata, and FMC).",
          },
          {
            lead: "Agile QA Delivery:",
            text: "Coordinated test execution, defect triage, and bug resolution via Jira across Agile (Scrum) and Waterfall sprint cycles.",
          },
        ],
      },
      {
        title: "ITQA Manual",
        period: "Sep 2023 – Nov 2025",
        highlights: [
          {
            lead: "End-to-End Functional, API & SQL Validation:",
            text: "Conducted UI functional testing, manual REST API validation with Postman, and backend database verification via SQL queries to guarantee frontend-to-backend data integrity.",
          },
          {
            lead: "Release Quality Assurance:",
            text: "Executed UAT and regression test cycles across every feature release for Telkomsel products (Dunia Games, Game Max, Elisa, and TSurvey), partnering with developers and PMs via Jira to prevent deployment defects.",
          },
        ],
      },
      {
        title: "Business Analyst",
        period: "Mar 2023 – Sep 2023",
        highlights: [
          {
            lead: "SQL Data Analysis & Reporting:",
            text: "Extracted, cleaned, and validated 10,000+ rows of raw sales data using SQL and built interactive Power BI, Tableau, and Excel dashboards for Orbit products across two projects to improve sales forecasting and distribution optimization.",
          },
        ],
      },
    ],
  },
  {
    company: "Kelas Pintar",
    location: "Jakarta, Indonesia",
    period: "Mar 2022 – Feb 2023",
    badge: "Full-time · 1 yr",
    roles: [
      {
        title: "Product Designer (UI/UX) & Usability Testing",
        highlights: [
          {
            lead: "PRD Validation & Usability Testing:",
            text: "Conducted data-driven UX research and usability testing across 8 LMS and Internal Business Support projects (TANYA, SOAL, PTN), refining PRDs and user flows to minimize user drop-off and catch usability defects prior to engineering handoff.",
          },
        ],
      },
    ],
  },
  {
    company: "Telkom University",
    location: "Bandung, Indonesia",
    period: "Feb 2021 – Mar 2022",
    badge: "Full-time · 1 yr 2 mos",
    roles: [
      {
        title: "IT Quality Assurance & UI Designer",
        highlights: [
          {
            lead: "End-to-End QA & Database Verification:",
            text: "Executed manual UI functional testing, Postman API validation, and PostgreSQL database verification in DBeaver alongside Figma UI design for the TOSS student document portal, ensuring reliable release quality.",
          },
        ],
      },
    ],
  },
];

export const FREELANCE_AND_INTERNSHIPS = [
  {
    role: "Freelance UI/UX & Usability Testing",
    orgs: "PT Sagara Asia Teknologi (Jul–Aug 2025) & Finplan.id (Feb 2023–Jan 2024)",
    summary:
      "Led responsive web/mobile interface design and iterative usability testing for the Indonesian Brain and Finplan.id platforms to identify edge cases, resolve UX pain points, and reduce user error rates.",
  },
  {
    role: "Product Design & Programming Internships",
    orgs: "Mamikos (Product Designer Intern, Jan–Mar 2022) & Diskominfo Cirebon City (Junior Programmer Intern, May–Aug 2018)",
    summary:
      "Executed usability testing to streamline user task flows at Mamikos; built a web-based public consultation application with full technical documentation at Diskominfo.",
  },
];

export const EDUCATION = {
  school: "Telkom University",
  location: "Bandung, Indonesia",
  period: "August 2015 – August 2020",
  degree: "Bachelor of Information Systems (S-1 Sistem Informasi)",
  gpa: "GPA: 3.09 / 4.00 (Accredited A)",
  details:
    "Minor in Enterprise Data Management. Thesis: Student GPA Prediction System Using Decision Tree Algorithm. Active in Telkom University Softball Club (2015–2019) leading national tournament operations, sponsor/media partnerships, and 100% logistics readiness.",
};

export const CERTIFICATIONS = [
  {
    title: "AI Productivity & AI API Integration for Developers",
    issuer: "Hacktiv8 Indonesia",
    date: "August 2026",
    highlight: true,
    details:
      "Developer certification covering LLM/AI API integration, structured outputs, and AI-assisted engineering workflows (Capstone: AI Chatbot).",
  },
  {
    title: "Software Quality Assurance Automation Engineer",
    issuer: "After Office Bootcamp",
    date: "Aug – Nov 2025",
    highlight: true,
    details:
      "Applied automated Web, Mobile & API Testing (Katalon Studio), Test Execution & Reporting, SQL Queries, and Git.",
  },
  {
    title: "Front-End Developer & UI/UX Designer Bootcamps",
    issuer: "Dibimbing Bootcamp",
    date: "2021 – 2025",
    highlight: false,
    details:
      "Front-End Developer (Nov 2024–May 2025: HTML, CSS, JavaScript, React, Tailwind CSS, GitHub) & UI/UX Designer (Dec 2021–Jun 2022: Design Thinking, UX Research, Design Systems).",
  },
  {
    title: "Google Data Analytics & Microsoft Technology Associate (MTA)",
    issuer: "Coursera / Google & Certiport",
    date: "2026 & 2018",
    highlight: false,
    details:
      "Data-Driven Decisions, Prepare Data for Exploration, Foundations of Data (Google/Coursera, 2026), and MTA (Certiport, Dec 2018).",
  },
];

export const TESTGORILLA_SCORES: AssessmentScore[] = [
  { name: "Working With Data", percentile: 99, issuer: "TestGorilla", date: "Jul 2026" },
  { name: "Problem Solving", percentile: 91, issuer: "TestGorilla", date: "Jul 2026" },
  { name: "Critical Thinking", percentile: 89, issuer: "TestGorilla", date: "Jul 2026" },
  { name: "QA / Test Engineer", percentile: 79, issuer: "TestGorilla", date: "Jul 2026" },
];

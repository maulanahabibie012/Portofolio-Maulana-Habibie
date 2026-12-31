import type { Locale } from "@/components/LanguageProvider";
import { ID_CONTENT } from "./profile.id";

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

export interface SecondaryFoundation {
  category: string;
  title: string;
  summary: string;
  tags: string[];
  href?: string;
}

export interface ExperienceItem {
  company: string;
  location: string;
  cvLocation: string;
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
  percentileLabel: string;
  issuer: string;
  date: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  highlight: boolean;
  details: string;
}

export interface FreelanceItem {
  role: string;
  orgs: string;
  summary: string;
}

export interface AboutPillar {
  icon: "shield" | "database" | "layers";
  title: string;
  desc: string;
}

export interface SiteContent {
  profile: {
    name: string;
    initials: string;
    headline: string;
    subHeadline: string;
    location: string;
    shortLocation: string;
    workModeLabel: string;
    email: string;
    phone: string;
    whatsappUrl: string;
    linkedin: string;
    linkedinLabel: string;
    github: string;
    githubLabel: string;
    portfolioUrl: string;
    portfolioLabel: string;
    availability: string;
    summary: string;
    aboutParagraphs: string[];
    heroMetrics: { value: string; label: string; sub: string }[];
  };
  ui: {
    nav: {
      caseStudies: string;
      experience: string;
      techStack: string;
      credentials: string;
      contact: string;
      viewCv: string;
      viewPrintCv: string;
      switchToLight: string;
      switchToDark: string;
      toggleMenu: string;
      languageLabel: string;
    };
    hero: {
      headingBefore: string;
      headingAccent: string;
      headingAfter: string;
      introIm: string;
      introConnector: string;
      introWith: string;
      introYears: string;
      introSafeguarding: string;
      introAnd: string;
      introClosing: string;
      ctaCaseStudies: string;
      ctaPrintCv: string;
      ctaContact: string;
      gateStatus: string;
      gateFooterLeft: string;
      telemetryRows: { label: string; value: string; status: string }[];
    };
    projects: {
      eyebrow: string;
      title: string;
      subtitle: string;
      casePrefix: string;
      challengeLabel: string;
      architectureLabel: string;
      executionLabel: string;
      impactLabel: string;
      inspectDiagram: string;
      closePreview: string;
      additionalTitle: string;
      additionalBadge: string;
      viewGithub: string;
    };
    experience: {
      eyebrow: string;
      title: string;
      subtitle: string;
      freelanceTitle: string;
    };
    skills: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    credentials: {
      eyebrow: string;
      title: string;
      subtitle: string;
      educationBadge: string;
      testGorillaBadge: string;
      testGorillaDate: string;
    };
    about: {
      eyebrow: string;
      title: string;
      pillars: AboutPillar[];
    };
    contact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      emailLabel: string;
      copy: string;
      copied: string;
      copyAria: string;
      whatsappLabel: string;
      locationLabel: string;
      atsCardTitle: string;
      atsCardDesc: string;
      composerTitle: string;
      composerDescBefore: string;
      composerDescAfter: string;
      nameLabel: string;
      namePlaceholder: string;
      subjectLabel: string;
      defaultSubject: string;
      messageLabel: string;
      messagePlaceholder: string;
      sendButton: string;
      mailtoGreetingWithName: string;
      mailtoGreetingDefault: string;
    };
    footer: {
      copyrightSuffix: string;
      backToTop: string;
    };
    cv: {
      backToPortfolio: string;
      downloadPdf: string;
      downloadFilename: string;
      downloadHref: string;
      printPdf: string;
      roleTagline: string;
      sections: {
        summary: string;
        experience: string;
        freelance: string;
        education: string;
        skills: string;
      };
      orgLeadershipLabel: string;
      orgLeadershipText: string;
      verifiedAssessmentsLabel: string;
      skillsBullets: { label: string; value: string }[];
    };
  };
  caseStudies: CaseStudy[];
  secondaryFoundations: SecondaryFoundation[];
  skillGroups: SkillGroup[];
  experiences: ExperienceItem[];
  freelanceAndInternships: FreelanceItem[];
  education: {
    school: string;
    location: string;
    period: string;
    degree: string;
    gpa: string;
    details: string;
  };
  certifications: CertificationItem[];
  testGorillaScores: AssessmentScore[];
}

export const EN_CONTENT: SiteContent = {
  profile: {
    name: "Maulana Habibie",
    initials: "MH",
    headline: "Quality Assurance & Test Automation Engineer",
    subHeadline: "UI Automation · REST API · Microservices · AI QA Tooling",
    location: "Depok / Greater Jakarta, Indonesia",
    shortLocation: "Jakarta, Indonesia",
    workModeLabel: "Jakarta, Indonesia (Hybrid / Remote)",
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
  },
  ui: {
    nav: {
      caseStudies: "Case Studies",
      experience: "Experience",
      techStack: "Tech Stack",
      credentials: "Credentials",
      contact: "Contact",
      viewCv: "View CV",
      viewPrintCv: "View Print-Ready CV",
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
      toggleMenu: "Toggle navigation menu",
      languageLabel: "Switch language",
    },
    hero: {
      headingBefore: "Engineering",
      headingAccent: "Confidence",
      headingAfter: "Into Mission-Critical Releases.",
      introIm: "I'm",
      introConnector: "— a",
      introWith: "with",
      introYears: "5+ years",
      introSafeguarding: "safeguarding Indonesia's two largest telecom ecosystems (",
      introAnd: "&",
      introClosing:
        "). I scale UI & REST API automation, validate core platform migrations, and build custom Python + AI-assisted QA tooling.",
      ctaCaseStudies: "Explore Case Studies",
      ctaPrintCv: "Print-Ready CV",
      ctaContact: "Get in Touch",
      gateStatus: "ALL GATES GREEN",
      gateFooterLeft: "Dual-Telco Enterprise QA",
      telemetryRows: [
        { label: "UI Automation Suite", value: "39 YAML Scenarios · 44 Steps", status: "PASS" },
        { label: "3-Way Data Validator", value: "Python + Local Web UI (~2.8K LOC)", status: "ACTIVE" },
        { label: "Core API Audit", value: "45 / 45 Requests Verified", status: "100%" },
        { label: "Production Sanity", value: "3 Release Waves · 0 Escapes", status: "CLEAN" },
      ],
    },
    projects: {
      eyebrow: "Featured Engineering Case Studies",
      title: "Built for Scale, Audited for Zero Defects.",
      subtitle:
        "NDA-safe technical breakdowns of custom QA tooling, deterministic-plus-LLM triage pipelines, and enterprise UI automation frameworks shipped in production environments.",
      casePrefix: "CASE",
      challengeLabel: "01 · Challenge",
      architectureLabel: "02 · Architecture",
      executionLabel: "03 · Execution",
      impactLabel: "04 · Measurable Impact",
      inspectDiagram: "Inspect Diagram",
      closePreview: "Close diagram preview",
      additionalTitle: "Additional QA & Engineering Highlights",
      additionalBadge: "NDA-Safe Summaries",
      viewGithub: "View GitHub Profile",
    },
    experience: {
      eyebrow: "Career Timeline",
      title: "Work Experience.",
      subtitle:
        "5+ years spanning core enterprise telecom systems, high-traffic consumer platforms, EdTech, and academic portals — fully synchronized with my CV and LinkedIn.",
      freelanceTitle: "Selected Freelance & Internship Experience",
    },
    skills: {
      eyebrow: "Technical Stack",
      title: "Tools & Engineering Capabilities.",
      subtitle:
        "Core automation frameworks, scripting languages, enterprise testing practices, and data/UX tools applied in production delivery.",
    },
    credentials: {
      eyebrow: "Education & Verified Credentials",
      title: "Certifications, Assessments & Degree.",
      subtitle:
        "Continuous upskilling across AI API integration, QA test automation, and independently benchmarked analytical assessments.",
      educationBadge: "Education",
      testGorillaBadge: "TestGorilla Verified",
      testGorillaDate: "Jul 2026",
    },
    about: {
      eyebrow: "Quality Engineering Philosophy",
      title: "Three Lenses on Every Release.",
      pillars: [
        {
          icon: "shield",
          title: "System & Contract Architecture",
          desc: "Validating microservices, event outbox flows, business rule engines, and cross-system migrations before defects reach production.",
        },
        {
          icon: "database",
          title: "Backend & Data Integrity",
          desc: "Combining SQL/PostgreSQL verification, REST API schema audits, and custom Python validators to eliminate silent payload drift.",
        },
        {
          icon: "layers",
          title: "Product & UX Sharpness",
          desc: "Backed by earlier hands-on PRD analysis and usability testing—spotting edge cases and role-permission flaws early in the sprint.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact & Collaboration",
      title: "Let's Talk Quality Engineering.",
      subtitle:
        "Open to discussing QA Automation, Senior QA, SDET roles, test architecture reviews, or practical AI-in-QA workflows.",
      emailLabel: "Email",
      copy: "Copy",
      copied: "Copied",
      copyAria: "Copy email address",
      whatsappLabel: "WhatsApp / Phone",
      locationLabel: "Location",
      atsCardTitle: "Need an ATS PDF Copy?",
      atsCardDesc: "Open the print-ready A4 CV page (EN / ID) or download PDF directly.",
      composerTitle: "Quick Email Composer",
      composerDescBefore: "Pre-fills your email client directly to",
      composerDescAfter: "— no third-party form delays.",
      nameLabel: "Your Name",
      namePlaceholder: "Recruiter or Hiring Manager",
      subjectLabel: "Subject",
      defaultSubject: "QA Automation / SDET Opportunity",
      messageLabel: "Message",
      messagePlaceholder: "Share role details, team stack, or QA collaboration ideas...",
      sendButton: "Open in Email Client",
      mailtoGreetingWithName: "Hi Maulana, I'm",
      mailtoGreetingDefault: "Hi Maulana,",
    },
    footer: {
      copyrightSuffix: "All case studies sanitized for NDA compliance.",
      backToTop: "Back to top",
    },
    cv: {
      backToPortfolio: "Back to Portfolio",
      downloadPdf: "Download PDF (EN)",
      downloadFilename: "CV_Maulana_Habibie_QA_Automation_EN.pdf",
      downloadHref: "/CV_Maulana_Habibie.pdf",
      printPdf: "Print / Save A4 PDF",
      roleTagline: "Quality Assurance & Test Automation Engineer • UI, REST API & Enterprise Microservices",
      sections: {
        summary: "Professional Summary",
        experience: "Work Experience",
        freelance: "Selected Freelance & Internship Experience",
        education: "Education & Certifications",
        skills: "Technical Skills & Languages",
      },
      orgLeadershipLabel: "Organizational Leadership:",
      orgLeadershipText:
        "Telkom University Softball Club (2015–2019) — Led national tournament field execution, sponsor/media partnerships, and 100% logistics readiness while reducing venue costs.",
      verifiedAssessmentsLabel: "Verified Assessments (TestGorilla, Jul 2026):",
      skillsBullets: [
        {
          label: "Test Automation & QA:",
          value:
            "Katalon Studio (Web UI & API), Groovy, Natural Language Step Engine, YAML Data-Driven Testing, Postman (REST API & JWT Auth), Swagger/OpenAPI, SIT, UAT, Production Sanity & Release Sign-Off, Regression Testing, RBAC & Boundary/Negative Testing, Characterization Testing Concepts.",
        },
        {
          label: "QA Tooling, Programming & Data:",
          value:
            "Python (openpyxl, python-docx, ThreadingHTTPServer, REST/LLM API Integration), SQL (PostgreSQL / DBeaver), Groovy, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, Power BI, Tableau, Git & GitLab (Branching, MR Code Reviews, Conflict Resolution).",
        },
        {
          label: "Enterprise Systems & Workflow:",
          value:
            "Microservices & Event-Driven QA (n8n, Solace, Drools Rule Engine), Enterprise Product Catalog (Amdocs EPC / Tencent ZSmart CPC), Jira, Zephyr, Agile (Scrum), Waterfall, Figma, PRD/FSD Analysis, Stakeholder Showcases & Mentoring.",
        },
        {
          label: "Languages:",
          value:
            "Indonesian (Native), English (Limited Working Proficiency — Reading, Technical Documentation & Written Communication).",
        },
      ],
    },
  },
  caseStudies: [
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
        "Shifted from tedious manual cross-checking across JSON and spreadsheets to a single repeatable Python run with clear defect ownership routing.",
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
        "Stage 1–2 (Zero AI): Local Python rule filter computes exact factual diffs, filters known environment/timeout noise, and redacts bearer tokens, credentials, and raw PII before any model call.",
        "Stage 3 (Constrained LLM): Sends only compact verified diff JSON for genuine unknown failures to an enterprise OpenAI-compatible LLM gateway at low temperature (0.2) with a strict JSON output schema.",
        "Stage 4 (Human-in-the-Loop): QA engineer verifies every categorized finding against the deterministic diff before creating or updating tickets.",
      ],
      execution: [
        "Applied AI API integration engineering patterns (prompt grounding, temperature control, defensive JSON parsing, and schema fallbacks).",
        "Generated tailored escalation drafts automatically routed by ownership (internal middleware team vs. external vendor engineering team).",
        "Maintained strict local `.env` credential isolation—zero API secrets ever exposed to browser bundles or repositories.",
      ],
      impact: [
        "Zero hallucinated bug reports across cross-border vendor and internal developer defect escalations.",
        "Filtered known environment/timeout noise deterministically in Python so LLM summaries stay focused strictly on genuine unknown failures.",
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
        "Offloaded repetitive regression checks on core filter, bulk-action, and RBAC matrix flows to automation, freeing focus for exploratory testing and high-risk edge cases.",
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
  ],
  secondaryFoundations: [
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
  ],
  skillGroups: [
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
  ],
  experiences: [
    {
      company: "PT XLSMART Telecom Sejahtera Tbk. (via PT IDStar Cipta Teknologi)",
      location: "Jakarta, Indonesia · Hybrid",
      cvLocation: "Jakarta, Indonesia",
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
      cvLocation: "Jakarta, Indonesia",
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
      cvLocation: "Jakarta, Indonesia",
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
      cvLocation: "Bandung, Indonesia",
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
  ],
  freelanceAndInternships: [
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
  ],
  education: {
    school: "Telkom University",
    location: "Bandung, Indonesia",
    period: "August 2015 – August 2020",
    degree: "Bachelor of Information Systems (S-1 Sistem Informasi)",
    gpa: "GPA: 3.09 / 4.00 (Accredited A)",
    details:
      "Minor in Enterprise Data Management. Thesis: Student GPA Prediction System Using Decision Tree Algorithm. Active in Telkom University Softball Club (2015–2019) leading national tournament operations, sponsor/media partnerships, and 100% logistics readiness.",
  },
  certifications: [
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
  ],
  testGorillaScores: [
    { name: "Working With Data", percentile: 99, percentileLabel: "99th percentile", issuer: "TestGorilla", date: "Jul 2026" },
    { name: "Problem Solving", percentile: 91, percentileLabel: "91st percentile", issuer: "TestGorilla", date: "Jul 2026" },
    { name: "Critical Thinking", percentile: 89, percentileLabel: "89th percentile", issuer: "TestGorilla", date: "Jul 2026" },
    { name: "QA / Test Engineer", percentile: 79, percentileLabel: "79th percentile", issuer: "TestGorilla", date: "Jul 2026" },
  ],
};

export function getSiteContent(lang: Locale): SiteContent {
  return lang === "id" ? ID_CONTENT : EN_CONTENT;
}

export const PROFILE = EN_CONTENT.profile;
export const CASE_STUDIES = EN_CONTENT.caseStudies;
export const SECONDARY_FOUNDATIONS = EN_CONTENT.secondaryFoundations;
export const SKILL_GROUPS = EN_CONTENT.skillGroups;
export const EXPERIENCES = EN_CONTENT.experiences;
export const FREELANCE_AND_INTERNSHIPS = EN_CONTENT.freelanceAndInternships;
export const EDUCATION = EN_CONTENT.education;
export const CERTIFICATIONS = EN_CONTENT.certifications;
export const TESTGORILLA_SCORES = EN_CONTENT.testGorillaScores;

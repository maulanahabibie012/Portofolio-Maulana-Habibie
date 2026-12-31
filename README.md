# Maulana Habibie — QA Automation & API Test Engineer Portfolio

Personal engineering portfolio and ATS-ready bilingual CV for **Maulana Habibie** — Quality Assurance & Test Automation Engineer (`UI Automation · REST API · Microservices · AI QA Tooling`).

- **Live Portfolio (EN / ID):** https://portofolio-maulana-habibie.vercel.app
- **Print-Ready A4 CV (`/cv`):** https://portofolio-maulana-habibie.vercel.app/cv
- **LinkedIn:** https://www.linkedin.com/in/maulabib
- **Contact:** maulanahabibie012@gmail.com

---

## Key Features

- **Bilingual Switcher (`EN | ID`):** Instant client-side language toggle persisted in `localStorage` and shareable via `?lang=id` or `?lang=en`, synchronized across both `/` and `/cv`.
- **NDA-Safe Engineering Case Studies:** Structured `Challenge → Architecture → Execution → Impact` breakdowns with interactive full-resolution diagram lightbox inspection:
  1. **Custom 3-System Python Validator & Evidence Engine** (~2,800+ LOC local web UI)
  2. **Deterministic Code + LLM API Defect Triage Pipeline** (zero-hallucination structured triage)
  3. **Enterprise UI Automation Suite & 5-Module QA Curriculum** (39 YAML data-driven scenarios, 44 reusable Groovy steps, 83 dynamic locators)
- **Print-Ready A4 `/cv` Route + Dual PDF Downloads:** Dedicated `@media print` layout exporting cleanly to 2 A4 pages in both English (`/CV_Maulana_Habibie.pdf`) and Bahasa Indonesia (`/CV_Maulana_Habibie_ID.pdf`).
- **Dark & Light Themes:** Calm dark-slate default (`#0B1120`) with high-contrast light mode toggle and anti-FOUC initialization.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router, Static Prerendering), React 19, TypeScript 5 |
| **Styling & Typography** | Tailwind CSS v4, Plus Jakarta Sans, Inter, JetBrains Mono, Lucide React |
| **Deployment & QA** | Vercel (GitHub auto-deploy), Playwright visual/layout/print-PDF verification |

---

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx          # Fonts, metadata, anti-FOUC theme & locale init
│   ├── page.tsx            # Main portfolio landing page
│   ├── globals.css         # Dark/light tokens & @media print A4 stylesheet
│   └── cv/page.tsx         # Dedicated /cv print-ready route
├── components/
│   ├── LanguageProvider.tsx / LanguageToggle.tsx
│   ├── ThemeProvider.tsx
│   ├── Navbar.tsx, Hero.tsx, Projects.tsx, Experience.tsx, Skills.tsx
│   ├── Credentials.tsx, About.tsx, Contact.tsx, Footer.tsx
│   └── CvDocument.tsx
└── data/
    ├── profile.ts          # Strongly-typed English content & SiteContent schema
    └── profile.id.ts       # Complete Bahasa Indonesia translation
public/
├── diagrams/               # Sanitized PNG architecture diagrams
├── assets/                 # 7-slide QA Automation Cheat Sheet PDF
├── CV_Maulana_Habibie.pdf
└── CV_Maulana_Habibie_ID.pdf
```

---

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000 (or http://localhost:3000/cv for the A4 CV view).

### Verification Commands

```bash
npx tsc --noEmit
npm run lint
npm run build
```

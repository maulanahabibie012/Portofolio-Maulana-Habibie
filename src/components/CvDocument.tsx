"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  FREELANCE_AND_INTERNSHIPS,
  PROFILE,
  TESTGORILLA_SCORES,
} from "@/data/profile";

export default function CvDocument() {
  return (
    <div className="min-h-screen bg-background py-8 px-4 sm:px-6 print:bg-white print:p-0">
      {/* Interactive Top Action Bar (Hidden in Print) */}
      <div className="no-print max-w-[820px] mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-surface border border-border px-4 py-3 shadow-sm">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="/CV_Maulana_Habibie.pdf"
            download="CV_Maulana_Habibie_QA_Automation.pdf"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-background border border-border-strong text-foreground hover:border-primary/60 transition-colors"
          >
            <Download className="w-4 h-4 text-primary" />
            <span>Download PDF</span>
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-primary text-[#0B1120] hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save A4 PDF</span>
          </button>
        </div>
      </div>

      {/* A4 Paper Sheet */}
      <article className="cv-sheet max-w-[820px] mx-auto bg-white text-[#202124] rounded-2xl border border-slate-200 shadow-2xl px-7 py-8 sm:px-11 sm:py-10">
        {/* Header */}
        <header className="text-center pb-3.5 border-b border-slate-200">
          <h1 className="font-display text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#1B365D]">
            {PROFILE.name.toUpperCase()}
          </h1>
          <p className="text-xs sm:text-[13px] font-semibold text-[#5F6368] mt-1">
            Quality Assurance &amp; Test Automation Engineer &nbsp;•&nbsp; UI, REST API &amp; Enterprise Microservices
          </p>
          <p className="text-[11px] sm:text-xs text-[#202124] mt-1.5">
            {PROFILE.location} &nbsp;|&nbsp; {PROFILE.phone} &nbsp;|&nbsp;{" "}
            <a href={`mailto:${PROFILE.email}`} className="text-[#1B365D] hover:underline">
              {PROFILE.email}
            </a>
          </p>
          <p className="text-[11px] sm:text-xs text-[#202124] mt-1">
            <strong className="text-[#5F6368]">LinkedIn:</strong>{" "}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1B365D] hover:underline"
            >
              {PROFILE.linkedinLabel}
            </a>{" "}
            &nbsp;|&nbsp; <strong className="text-[#5F6368]">Portfolio:</strong>{" "}
            <a
              href={PROFILE.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1B365D] hover:underline"
            >
              {PROFILE.portfolioLabel}
            </a>{" "}
            &nbsp;|&nbsp; <strong className="text-[#5F6368]">GitHub:</strong>{" "}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1B365D] hover:underline"
            >
              {PROFILE.githubLabel}
            </a>
          </p>
        </header>

        {/* Professional Summary */}
        <section className="mt-4">
          <h2 className="cv-section-heading font-display text-[12px] font-extrabold uppercase tracking-[0.06em] text-[#1B365D] pb-1 border-b border-[#1B365D]">
            Professional Summary
          </h2>
          <p className="text-[12px] leading-[1.48] text-[#202124] mt-2">{PROFILE.summary}</p>
        </section>

        {/* Work Experience */}
        <section className="mt-4">
          <h2 className="cv-section-heading font-display text-[12px] font-extrabold uppercase tracking-[0.06em] text-[#1B365D] pb-1 border-b border-[#1B365D]">
            Work Experience
          </h2>

          <div className="mt-2.5 space-y-3.5">
            {EXPERIENCES.map((exp) => (
              <div key={exp.company} className="cv-keep-together">
                <div className="flex flex-wrap sm:flex-nowrap items-baseline justify-between gap-x-3">
                  <p className="text-[12px] font-bold text-[#202124]">
                    {exp.company}{" "}
                    <span className="font-normal text-[#5F6368]">
                      — {exp.location.split(" · ")[0]}
                    </span>
                  </p>
                  <span className="text-[11.5px] font-bold text-[#1B365D] whitespace-nowrap shrink-0">
                    {exp.period}
                  </span>
                </div>

                <div className="mt-1 space-y-2">
                  {exp.roles.map((role) => (
                    <div key={role.title}>
                      <p className="text-[12px] font-bold italic text-[#1B365D]">
                        {role.title}
                        {role.period ? (
                          <span className="font-normal text-[#5F6368]"> ({role.period})</span>
                        ) : null}
                      </p>
                      <ul className="mt-1 space-y-1 pl-4 list-disc text-[11.5px] leading-[1.44] text-[#202124]">
                        {role.highlights.map((h) => (
                          <li key={h.lead}>
                            <strong className="font-semibold">{h.lead}</strong> {h.text}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Freelance & Internships */}
        <section className="mt-4 cv-keep-together">
          <h2 className="cv-section-heading font-display text-[12px] font-extrabold uppercase tracking-[0.06em] text-[#1B365D] pb-1 border-b border-[#1B365D]">
            Selected Freelance &amp; Internship Experience
          </h2>
          <ul className="mt-2 space-y-1 pl-4 list-disc text-[11.5px] leading-[1.44] text-[#202124]">
            {FREELANCE_AND_INTERNSHIPS.map((item) => (
              <li key={item.role}>
                <strong className="font-semibold">
                  {item.role} — {item.orgs}:
                </strong>{" "}
                {item.summary}
              </li>
            ))}
          </ul>
        </section>

        {/* Education & Certifications */}
        <section className="mt-4 cv-keep-together">
          <h2 className="cv-section-heading font-display text-[12px] font-extrabold uppercase tracking-[0.06em] text-[#1B365D] pb-1 border-b border-[#1B365D]">
            Education &amp; Certifications
          </h2>

          <div className="mt-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-[12.5px] font-bold text-[#202124]">
                {EDUCATION.school}{" "}
                <span className="font-normal text-[#5F6368]">— {EDUCATION.location}</span>
              </p>
              <span className="text-[11.5px] font-bold text-[#1B365D]">{EDUCATION.period}</span>
            </div>
            <p className="text-[12px] font-bold italic text-[#1B365D]">
              {EDUCATION.degree} — {EDUCATION.gpa}
            </p>
          </div>

          <ul className="mt-1.5 space-y-1 pl-4 list-disc text-[11.5px] leading-[1.44] text-[#202124]">
            <li>
              <strong className="font-semibold">Organizational Leadership:</strong>{" "}
              Telkom University Softball Club (2015–2019) — Led national tournament field execution,
              sponsor/media partnerships, and 100% logistics readiness while reducing venue costs.
            </li>
            {CERTIFICATIONS.map((c) => (
              <li key={c.title}>
                <strong className="font-semibold">
                  {c.issuer} — {c.title} ({c.date}):
                </strong>{" "}
                {c.details}
              </li>
            ))}
            <li>
              <strong className="font-semibold">Verified Assessments (TestGorilla, Jul 2026):</strong>{" "}
              {TESTGORILLA_SCORES.map((s) => `${s.name} ${s.percentile}th percentile`).join(" · ")}.
            </li>
          </ul>
        </section>

        {/* Technical Skills & Languages */}
        <section className="mt-4 cv-keep-together">
          <h2 className="cv-section-heading font-display text-[12px] font-extrabold uppercase tracking-[0.06em] text-[#1B365D] pb-1 border-b border-[#1B365D]">
            Technical Skills &amp; Languages
          </h2>
          <ul className="mt-2 space-y-1 pl-4 list-disc text-[11.5px] leading-[1.44] text-[#202124]">
            <li>
              <strong className="font-semibold">Test Automation &amp; QA:</strong>{" "}
              Katalon Studio (Web UI &amp; API), Groovy, Natural Language Step Engine, YAML
              Data-Driven Testing, Postman (REST API &amp; JWT Auth), Swagger/OpenAPI, SIT, UAT,
              Production Sanity &amp; Release Sign-Off, Regression Testing, RBAC &amp;
              Boundary/Negative Testing, Characterization Testing Concepts.
            </li>
            <li>
              <strong className="font-semibold">QA Tooling, Programming &amp; Data:</strong>{" "}
              Python (openpyxl, python-docx, ThreadingHTTPServer, REST/LLM API Integration), SQL
              (PostgreSQL / DBeaver), Groovy, JavaScript, TypeScript, React, Next.js, Tailwind CSS,
              Node.js, Power BI, Tableau, Git &amp; GitLab (Branching, MR Code Reviews, Conflict
              Resolution).
            </li>
            <li>
              <strong className="font-semibold">Enterprise Systems &amp; Workflow:</strong>{" "}
              Microservices &amp; Event-Driven QA (n8n, Solace, Drools Rule Engine), Enterprise
              Product Catalog (Amdocs EPC / Tencent ZSmart CPC), Jira, Zephyr, Agile (Scrum),
              Waterfall, Figma, PRD/FSD Analysis, Stakeholder Showcases &amp; Mentoring.
            </li>
            <li>
              <strong className="font-semibold">Languages:</strong>{" "}
              Indonesian (Native), English (Working Proficiency — Technical Documentation &amp;
              Written Communication).
            </li>
          </ul>
        </section>
      </article>
    </div>
  );
}

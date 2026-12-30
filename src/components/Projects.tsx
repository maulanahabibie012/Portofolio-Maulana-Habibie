"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Cpu,
  ExternalLink,
  FileDown,
  Maximize2,
  ShieldCheck,
  Workflow,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { getSiteContent, type CaseStudy } from "@/data/profile";

export default function Projects() {
  const { lang } = useLanguage();
  const { caseStudies, secondaryFoundations, ui } = getSiteContent(lang);
  const [lightbox, setLightbox] = useState<NonNullable<CaseStudy["diagram"]> | null>(null);

  return (
    <section id="case-studies" className="py-20 sm:py-24 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            {ui.projects.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            {ui.projects.title}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {ui.projects.subtitle}
          </p>
        </div>

        {/* 3 Flagship Case Studies */}
        <div className="space-y-10">
          {caseStudies.map((cs, index) => (
            <article
              key={cs.id}
              className="rounded-3xl bg-surface border border-border overflow-hidden shadow-lg"
            >
              {/* Card Top Bar */}
              <div className="px-6 sm:px-8 py-5 border-b border-border bg-surface-elevated/50 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-primary/12 text-primary border border-primary/25">
                    {ui.projects.casePrefix} 0{index + 1}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{cs.tag}</span>
                </div>
                <span className="font-mono text-xs text-subtle-foreground">{cs.role}</span>
              </div>

              <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Text Breakdown Column */}
                <div className={cs.diagram ? "lg:col-span-7 space-y-6" : "lg:col-span-12 space-y-6"}>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                      {cs.title}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {cs.subtitle}
                    </p>
                  </div>

                  {/* Challenge */}
                  <div className="rounded-2xl bg-background/70 border border-border p-5 space-y-1.5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-amber">
                      {ui.projects.challengeLabel}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{cs.challenge}</p>
                  </div>

                  {/* Architecture & Execution */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-background/70 border border-border p-5 space-y-2.5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-primary flex items-center gap-1.5">
                        <Workflow className="w-3.5 h-3.5" />
                        <span>{ui.projects.architectureLabel}</span>
                      </p>
                      <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {cs.architecture.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-primary font-mono mt-0.5">→</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-background/70 border border-border p-5 space-y-2.5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-violet flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5" />
                        <span>{ui.projects.executionLabel}</span>
                      </p>
                      <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {cs.execution.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-violet font-mono mt-0.5">→</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Impact */}
                  <div className="rounded-2xl bg-emerald/8 border border-emerald/25 p-5 space-y-2.5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-emerald flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{ui.projects.impactLabel}</span>
                    </p>
                    <ul className="space-y-2 text-xs sm:text-sm text-foreground leading-relaxed">
                      {cs.impact.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stack + Optional Resource CTA */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <div className="flex flex-wrap gap-2">
                      {cs.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-xs px-2.5 py-1 rounded-md bg-background border border-border text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {cs.ctaResource ? (
                      <a
                        href={cs.ctaResource.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-primary/12 text-primary border border-primary/30 hover:bg-primary/20 transition-colors"
                      >
                        <FileDown className="w-4 h-4" />
                        <span>{cs.ctaResource.label}</span>
                      </a>
                    ) : null}
                  </div>
                </div>

                {/* Embedded Sanitized Architecture Diagram Column */}
                {cs.diagram ? (
                  <div className="lg:col-span-5 space-y-3">
                    <button
                      type="button"
                      onClick={() => setLightbox(cs.diagram ?? null)}
                      className="group relative block w-full rounded-2xl overflow-hidden border border-border-strong bg-[#0B1120] text-left focus-visible:ring-2 focus-visible:ring-primary cursor-zoom-in"
                      aria-label={`${ui.projects.inspectDiagram}: ${cs.title}`}
                    >
                      <Image
                        src={cs.diagram.src}
                        alt={cs.diagram.alt}
                        width={cs.diagram.width}
                        height={cs.diagram.height}
                        className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        loading="eager"
                      />
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0B1120]/85 border border-slate-700 text-[11px] font-mono text-slate-200 backdrop-blur-sm">
                        <Maximize2 className="w-3 h-3 text-sky-400" />
                        <span>{ui.projects.inspectDiagram}</span>
                      </span>
                    </button>
                    <p className="text-xs text-subtle-foreground leading-relaxed px-1">
                      {cs.diagram.caption}
                    </p>
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        {/* Additional Quality Engineering & AI Foundations */}
        <div className="mt-14 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
              {ui.projects.additionalTitle}
            </h3>
            <span className="font-mono text-xs text-subtle-foreground hidden sm:inline">
              {ui.projects.additionalBadge}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {secondaryFoundations.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-surface border border-border p-6 flex flex-col justify-between gap-5 hover:border-border-strong transition-colors"
              >
                <div className="space-y-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-primary">
                    {item.category}
                  </span>
                  <h4 className="font-display text-lg font-bold text-foreground leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.summary}</p>
                </div>

                <div className="space-y-3 pt-3 border-t border-border">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] px-2 py-0.5 rounded bg-background border border-border text-subtle-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                    >
                      <span>{ui.projects.viewGithub}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Full-Resolution Diagram Inspection */}
      {lightbox ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-[#0B1120] border border-slate-700 rounded-2xl overflow-hidden shadow-2xl my-auto"
          >
            <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-4">
              <p className="text-xs font-mono text-slate-300 truncate">{lightbox.caption}</p>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-200 hover:text-white shrink-0 cursor-pointer"
                aria-label={ui.projects.closePreview}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-y-auto">
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                width={lightbox.width}
                height={lightbox.height}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

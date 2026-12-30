"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, MapPin, Terminal } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { getSiteContent } from "@/data/profile";

export default function Hero() {
  const { lang } = useLanguage();
  const { profile, ui } = getSiteContent(lang);

  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 overflow-hidden bg-tech-grid"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[34rem] h-[34rem] rounded-full bg-primary/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[28rem] h-[28rem] rounded-full bg-emerald/8 blur-[120px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface border border-border text-xs font-mono font-medium text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-emerald shrink-0" />
              <span>{profile.availability}</span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-primary font-semibold">
                {profile.subHeadline}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.08] text-foreground">
                {ui.hero.headingBefore}{" "}
                <span className="gradient-text">{ui.hero.headingAccent}</span>{" "}
                {ui.hero.headingAfter}
              </h1>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              {ui.hero.introIm}{" "}
              <strong className="text-foreground font-semibold">{profile.name}</strong>{" "}
              {ui.hero.introConnector}{" "}
              <strong className="text-foreground font-semibold">{profile.headline}</strong>{" "}
              {ui.hero.introWith}{" "}
              <strong className="text-foreground font-semibold">{ui.hero.introYears}</strong>{" "}
              {ui.hero.introSafeguarding}
              <strong className="text-foreground font-semibold">XLSMART</strong>{" "}
              {ui.hero.introAnd}{" "}
              <strong className="text-foreground font-semibold">Telkomsel</strong>
              {ui.hero.introClosing}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#case-studies"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-primary text-[#0B1120] hover:opacity-90 transition-opacity shadow-sm"
              >
                <span>{ui.hero.ctaCaseStudies}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <Link
                href="/cv"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-surface text-foreground border border-border-strong hover:border-primary/60 transition-colors"
              >
                <FileText className="w-4 h-4 text-primary" />
                <span>{ui.hero.ctaPrintCv}</span>
              </Link>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
              >
                <span>{ui.hero.ctaContact}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-subtle-foreground font-mono">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                {profile.workModeLabel}
              </span>
              <span>·</span>
              <span>Katalon · Groovy · Postman · Python · SQL</span>
            </div>
          </div>

          {/* Right Engineering Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-surface border border-border shadow-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-border bg-surface-elevated/70 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-muted-foreground">
                  <Terminal className="w-4 h-4 text-primary" />
                  <span>qa-quality-gate.summary</span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md bg-emerald/15 text-emerald">
                  <CheckCircle2 className="w-3 h-3" />
                  {ui.hero.gateStatus}
                </span>
              </div>

              <div className="p-5 space-y-3.5">
                {ui.hero.telemetryRows.map((row) => (
                  <div
                    key={row.label}
                    className="rounded-xl bg-background/80 border border-border px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-subtle-foreground">{row.label}</p>
                      <p className="text-sm font-semibold text-foreground truncate mt-0.5">
                        {row.value}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-md bg-emerald/12 text-emerald border border-emerald/25 shrink-0">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="px-5 py-3.5 border-t border-border bg-surface-elevated/40 flex items-center justify-between text-xs font-mono text-subtle-foreground">
                <span>{ui.hero.gateFooterLeft}</span>
                <span className="text-primary">XLSMART · Telkomsel</span>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Metrics Bar */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {profile.heroMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl bg-surface border border-border p-5 sm:p-6 hover:border-border-strong transition-colors"
            >
              <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-foreground mt-1.5">{metric.label}</p>
              <p className="text-xs font-mono text-subtle-foreground mt-1">{metric.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

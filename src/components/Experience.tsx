"use client";

import { Briefcase, Calendar, MapPin } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { getSiteContent } from "@/data/profile";

export default function Experience() {
  const { lang } = useLanguage();
  const { experiences, freelanceAndInternships, ui } = getSiteContent(lang);

  return (
    <section id="experience" className="py-20 sm:py-24 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-3xl mb-14 space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            {ui.experience.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            {ui.experience.title}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {ui.experience.subtitle}
          </p>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div
              key={exp.company}
              className={`rounded-2xl bg-surface border p-6 sm:p-8 transition-colors ${
                idx === 0 ? "border-primary/40 shadow-md" : "border-border hover:border-border-strong"
              }`}
            >
              {/* Company Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 border-b border-border">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-foreground">
                      {exp.company}
                    </h3>
                    {idx === 0 ? (
                      <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald/15 text-emerald border border-emerald/30">
                        {exp.badge}
                      </span>
                    ) : (
                      <span className="font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-background text-subtle-foreground border border-border">
                        {exp.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-subtle-foreground inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    <span>{exp.location}</span>
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary bg-primary/10 border border-primary/25 px-3 py-1.5 rounded-lg self-start shrink-0">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Roles within Company */}
              <div className="pt-5 space-y-6">
                {exp.roles.map((role) => (
                  <div key={role.title} className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-base font-bold text-primary inline-flex items-center gap-2">
                        <Briefcase className="w-4 h-4 shrink-0" />
                        <span>{role.title}</span>
                      </h4>
                      {role.period ? (
                        <span className="font-mono text-xs text-subtle-foreground">
                          {role.period}
                        </span>
                      ) : null}
                    </div>

                    <ul className="space-y-2.5">
                      {role.highlights.map((h) => (
                        <li
                          key={h.lead}
                          className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                        >
                          <span className="text-primary font-mono mt-0.5 shrink-0">▸</span>
                          <span>
                            <strong className="text-foreground font-semibold">{h.lead}</strong>{" "}
                            {h.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Compact Selected Freelance & Internships */}
          <div className="rounded-2xl bg-surface/60 border border-border p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
                {ui.experience.freelanceTitle}
              </h3>
              <span className="font-mono text-xs text-subtle-foreground">2018 – 2025</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {freelanceAndInternships.map((item) => (
                <div
                  key={item.role}
                  className="rounded-xl bg-background/70 border border-border p-4 space-y-1.5"
                >
                  <p className="text-sm font-bold text-foreground">{item.role}</p>
                  <p className="font-mono text-xs text-primary">{item.orgs}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Database, Layers, ShieldCheck } from "lucide-react";
import { PROFILE } from "@/data/profile";

const pillars = [
  {
    icon: ShieldCheck,
    accent: "text-primary bg-primary/12 border-primary/25",
    title: "System & Contract Architecture",
    desc: "Validating microservices, event outbox flows, business rule engines, and cross-system migrations before defects reach production.",
  },
  {
    icon: Database,
    accent: "text-emerald bg-emerald/12 border-emerald/25",
    title: "Backend & Data Integrity",
    desc: "Combining SQL/PostgreSQL verification, REST API schema audits, and custom Python validators to eliminate silent payload drift.",
  },
  {
    icon: Layers,
    accent: "text-violet bg-violet/12 border-violet/25",
    title: "Product & UX Sharpness",
    desc: "Backed by earlier hands-on PRD analysis and usability testing—spotting edge cases and role-permission flaws early in the sprint.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Quality Engineering Philosophy
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
              Three Lenses on Every Release.
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              {PROFILE.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-surface border border-border p-6 flex items-start gap-4 hover:border-border-strong transition-colors"
                >
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${pillar.accent}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

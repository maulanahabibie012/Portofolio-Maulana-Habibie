"use client";

import { Database, Layers, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { getSiteContent, type AboutPillar } from "@/data/profile";

const pillarVisuals: Record<
  AboutPillar["icon"],
  { icon: typeof ShieldCheck; accent: string }
> = {
  shield: { icon: ShieldCheck, accent: "text-primary bg-primary/12 border-primary/25" },
  database: { icon: Database, accent: "text-emerald bg-emerald/12 border-emerald/25" },
  layers: { icon: Layers, accent: "text-violet bg-violet/12 border-violet/25" },
};

export default function About() {
  const { lang } = useLanguage();
  const { profile, ui } = getSiteContent(lang);

  return (
    <section id="about" className="py-20 sm:py-24 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              {ui.about.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
              {ui.about.title}
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              {profile.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            {ui.about.pillars.map((pillar) => {
              const visual = pillarVisuals[pillar.icon];
              const Icon = visual.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-surface border border-border p-6 flex items-start gap-4 hover:border-border-strong transition-colors"
                >
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${visual.accent}`}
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

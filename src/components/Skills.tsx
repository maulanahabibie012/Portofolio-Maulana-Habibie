"use client";

import { Code2, Cpu, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { getSiteContent, type SkillGroup } from "@/data/profile";

const iconMap: Record<SkillGroup["accent"], typeof ShieldCheck> = {
  cyan: ShieldCheck,
  emerald: Code2,
  violet: Cpu,
};

const styleMap: Record<
  SkillGroup["accent"],
  { iconBox: string; dot: string; borderTop: string }
> = {
  cyan: {
    iconBox: "text-primary bg-primary/12 border-primary/25",
    dot: "bg-primary",
    borderTop: "border-t-primary",
  },
  emerald: {
    iconBox: "text-emerald bg-emerald/12 border-emerald/25",
    dot: "bg-emerald",
    borderTop: "border-t-emerald",
  },
  violet: {
    iconBox: "text-violet bg-violet/12 border-violet/25",
    dot: "bg-violet",
    borderTop: "border-t-violet",
  },
};

export default function Skills() {
  const { lang } = useLanguage();
  const { skillGroups, ui } = getSiteContent(lang);

  return (
    <section id="skills" className="py-20 sm:py-24 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-3xl mb-14 space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            {ui.skills.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            {ui.skills.title}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {ui.skills.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => {
            const Icon = iconMap[group.accent];
            const styles = styleMap[group.accent];

            return (
              <div
                key={group.title}
                className={`rounded-2xl bg-surface border border-border border-t-4 ${styles.borderTop} p-6 sm:p-7 flex flex-col gap-5`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${styles.iconBox}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-foreground leading-snug">
                      {group.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {group.description}
                </p>

                <ul className="space-y-2.5 pt-2 border-t border-border">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-foreground font-medium"
                    >
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${styles.dot}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

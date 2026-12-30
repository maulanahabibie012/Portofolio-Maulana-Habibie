import { Award, BadgeCheck, GraduationCap, Sparkles } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, TESTGORILLA_SCORES } from "@/data/profile";

export default function Credentials() {
  return (
    <section id="credentials" className="py-20 sm:py-24 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-3xl mb-14 space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Education &amp; Verified Credentials
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Certifications, Assessments &amp; Degree.
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Continuous upskilling across AI API integration, QA test automation, and independently
            benchmarked analytical assessments.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Education + TestGorilla Benchmarks */}
          <div className="lg:col-span-5 space-y-6">
            {/* Education Card */}
            <div className="rounded-2xl bg-surface border border-border p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-primary">
                  <GraduationCap className="w-4 h-4" />
                  <span>Education</span>
                </div>
                <span className="font-mono text-xs text-subtle-foreground">{EDUCATION.period}</span>
              </div>

              <div>
                <h3 className="font-display text-xl font-extrabold text-foreground">
                  {EDUCATION.school}
                </h3>
                <p className="text-sm font-semibold text-primary mt-1">{EDUCATION.degree}</p>
                <p className="font-mono text-xs text-emerald mt-1">{EDUCATION.gpa}</p>
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {EDUCATION.details}
              </p>
            </div>

            {/* TestGorilla Verified Percentiles */}
            <div className="rounded-2xl bg-surface border border-emerald/30 p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-emerald">
                  <BadgeCheck className="w-4 h-4" />
                  <span>TestGorilla Verified</span>
                </div>
                <span className="font-mono text-xs text-subtle-foreground">Jul 2026</span>
              </div>

              <div className="space-y-4">
                {TESTGORILLA_SCORES.map((item) => (
                  <div key={item.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-semibold text-foreground">{item.name}</span>
                      <span className="font-mono font-bold text-emerald">
                        {item.percentile}th percentile
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-background border border-border overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-emerald"
                        style={{ width: `${item.percentile}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Certifications */}
          <div className="lg:col-span-7 space-y-4">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className={`rounded-2xl bg-surface border p-6 space-y-2.5 transition-colors ${
                  cert.highlight
                    ? "border-primary/40 shadow-sm"
                    : "border-border hover:border-border-strong"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary">
                    {cert.highlight ? (
                      <Sparkles className="w-3.5 h-3.5 text-violet" />
                    ) : (
                      <Award className="w-3.5 h-3.5 text-primary" />
                    )}
                    <span>{cert.issuer}</span>
                  </span>
                  <span className="font-mono text-xs text-subtle-foreground">{cert.date}</span>
                </div>

                <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
                  {cert.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {cert.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

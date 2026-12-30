"use client";

import { useLanguage, type Locale } from "@/components/LanguageProvider";

interface LanguageToggleProps {
  compact?: boolean;
}

export default function LanguageToggle({ compact = false }: LanguageToggleProps) {
  const { lang, setLang } = useLanguage();

  const options: { code: Locale; label: string; aria: string }[] = [
    { code: "en", label: "EN", aria: "Switch language to English" },
    { code: "id", label: "ID", aria: "Ganti bahasa ke Bahasa Indonesia" },
  ];

  return (
    <div
      role="group"
      aria-label={lang === "id" ? "Pilihan bahasa" : "Language selector"}
      className={`inline-flex items-center rounded-lg border border-border bg-surface p-0.5 ${
        compact ? "h-9" : "h-9"
      }`}
    >
      {options.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLang(opt.code)}
            aria-pressed={active}
            aria-label={opt.aria}
            className={`px-2.5 h-full rounded-md font-mono text-xs font-bold transition-colors cursor-pointer ${
              active
                ? "bg-primary text-[#0B1120] shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

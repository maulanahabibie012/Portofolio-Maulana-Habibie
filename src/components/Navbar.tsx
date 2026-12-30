"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FileText, Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import LanguageToggle from "@/components/LanguageToggle";
import { useTheme } from "@/components/ThemeProvider";
import { getSiteContent } from "@/data/profile";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { lang } = useLanguage();
  const { profile, ui } = getSiteContent(lang);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "#case-studies", label: ui.nav.caseStudies },
    { href: "#experience", label: ui.nav.experience },
    { href: "#skills", label: ui.nav.techStack },
    { href: "#credentials", label: ui.nav.credentials },
    { href: "#contact", label: ui.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? "glass-panel border-b border-border/90 py-3.5 shadow-sm"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 flex items-center justify-between gap-4">
        <Link
          href="/#hero"
          className="flex items-center gap-2.5 group focus-visible:rounded-md"
          aria-label={`${profile.name} — Home`}
        >
          <span className="font-mono text-sm font-bold px-2.5 py-1 rounded-lg bg-primary/12 text-primary border border-primary/30 group-hover:bg-primary/20 transition-colors">
            {profile.initials}
          </span>
          <span className="font-display font-bold text-sm sm:text-base tracking-tight text-foreground">
            {profile.name}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <LanguageToggle />

          <button
            type="button"
            onClick={toggleTheme}
            className="w-9 h-9 rounded-lg border border-border bg-surface hover:border-primary/50 text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors cursor-pointer"
            aria-label={theme === "dark" ? ui.nav.switchToLight : ui.nav.switchToDark}
            title={theme === "dark" ? ui.nav.switchToLight : ui.nav.switchToDark}
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <Link
            href="/cv"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-primary text-[#0B1120] hover:opacity-90 transition-opacity shadow-sm"
          >
            <FileText className="w-4 h-4" />
            <span>{ui.nav.viewCv}</span>
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <LanguageToggle compact />

          <button
            type="button"
            onClick={toggleTheme}
            className="w-9 h-9 rounded-lg border border-border bg-surface text-muted-foreground hover:text-foreground flex items-center justify-center"
            aria-label={theme === "dark" ? ui.nav.switchToLight : ui.nav.switchToDark}
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="w-9 h-9 rounded-lg border border-border bg-surface text-muted-foreground hover:text-foreground flex items-center justify-center"
            aria-label={ui.nav.toggleMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="lg:hidden glass-panel border-b border-border px-5 py-5 space-y-4">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground py-1"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-border">
            <Link
              href="/cv"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg text-sm font-semibold bg-primary text-[#0B1120]"
            >
              <FileText className="w-4 h-4" />
              <span>{ui.nav.viewPrintCv}</span>
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}

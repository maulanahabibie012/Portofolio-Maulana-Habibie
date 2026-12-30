"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, FileText, Mail, MapPin, Phone, Send } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { getSiteContent } from "@/data/profile";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Contact() {
  const { lang } = useLanguage();
  const { profile, ui } = getSiteContent(lang);
  const [copied, setCopied] = useState(false);
  const [customSubject, setCustomSubject] = useState<string | null>(null);
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");

  const effectiveSubject = customSubject ?? ui.contact.defaultSubject;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  const handleCompose = (e: React.FormEvent) => {
    e.preventDefault();
    const bodyText = `${
      senderName
        ? `${ui.contact.mailtoGreetingWithName} ${senderName}.\n\n`
        : `${ui.contact.mailtoGreetingDefault}\n\n`
    }${message}`;
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
      effectiveSubject
    )}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailto;
  };

  return (
    <section id="contact" className="py-20 sm:py-24 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-3xl mb-14 space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            {ui.contact.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            {ui.contact.title}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {ui.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-surface border border-border p-6 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-primary/12 border border-primary/25 text-primary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-subtle-foreground">
                      {ui.contact.emailLabel}
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-semibold text-foreground hover:text-primary transition-colors break-all"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono bg-background border border-border hover:border-primary/50 text-muted-foreground hover:text-foreground shrink-0 cursor-pointer"
                  aria-label={ui.contact.copyAria}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald" />
                      <span className="text-emerald">{ui.contact.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{ui.contact.copy}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald/12 border border-emerald/25 text-emerald flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-subtle-foreground">
                    {ui.contact.whatsappLabel}
                  </p>
                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-foreground hover:text-emerald transition-colors"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-violet/12 border border-violet/25 text-violet flex items-center justify-center shrink-0">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-subtle-foreground">
                    LinkedIn
                  </p>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-foreground hover:text-violet transition-colors"
                  >
                    {profile.linkedinLabel}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-background border border-border text-muted-foreground flex items-center justify-center shrink-0">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-subtle-foreground">
                    GitHub
                  </p>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    {profile.githubLabel}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-background border border-border text-muted-foreground flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-subtle-foreground">
                    {ui.contact.locationLabel}
                  </p>
                  <p className="text-sm font-semibold text-foreground">{profile.location}</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-surface border border-border p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-foreground">{ui.contact.atsCardTitle}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{ui.contact.atsCardDesc}</p>
              </div>
              <Link
                href="/cv"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-primary text-[#0B1120] hover:opacity-90 shrink-0"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>/cv</span>
              </Link>
            </div>
          </div>

          {/* Direct Email Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleCompose}
              className="rounded-2xl bg-surface border border-border p-6 sm:p-8 space-y-5"
            >
              <div className="space-y-1">
                <h3 className="font-display text-lg font-bold text-foreground">
                  {ui.contact.composerTitle}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {ui.contact.composerDescBefore}{" "}
                  <span className="font-mono text-primary">{profile.email}</span>{" "}
                  {ui.contact.composerDescAfter}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="senderName" className="text-xs font-semibold text-foreground">
                    {ui.contact.nameLabel}
                  </label>
                  <input
                    id="senderName"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={ui.contact.namePlaceholder}
                    className="w-full rounded-xl bg-background border border-border focus:border-primary px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-subtle-foreground"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-semibold text-foreground">
                    {ui.contact.subjectLabel}
                  </label>
                  <input
                    id="subject"
                    type="text"
                    required
                    value={effectiveSubject}
                    onChange={(e) => setCustomSubject(e.target.value)}
                    className="w-full rounded-xl bg-background border border-border focus:border-primary px-4 py-2.5 text-sm text-foreground outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-foreground">
                  {ui.contact.messageLabel}
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={ui.contact.messagePlaceholder}
                  className="w-full rounded-xl bg-background border border-border focus:border-primary px-4 py-3 text-sm text-foreground outline-none transition-colors resize-none placeholder:text-subtle-foreground"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-primary text-[#0B1120] hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{ui.contact.sendButton}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

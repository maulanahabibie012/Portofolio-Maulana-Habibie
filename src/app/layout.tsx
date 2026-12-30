import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portofolio-maulana-habibie.vercel.app"),
  title: "Maulana Habibie | QA Automation & API Test Engineer",
  description:
    "Quality Assurance & Test Automation Engineer with 5+ years across Indonesia's leading telecom ecosystems (XLSMART & Telkomsel) — Katalon Studio, Groovy, Postman, Python QA Tooling & AI-Assisted Workflows.",
  keywords: [
    "QA Automation Engineer",
    "SDET",
    "API Test Engineer",
    "Katalon Studio",
    "Groovy",
    "Python QA Tooling",
    "Postman",
    "Microservices QA",
    "Maulana Habibie",
  ],
  authors: [{ name: "Maulana Habibie" }],
  openGraph: {
    title: "Maulana Habibie | QA Automation & API Test Engineer",
    description:
      "Safeguarding enterprise telecom core migrations, scaling YAML data-driven UI automation, and building Python + AI-assisted QA tooling.",
    url: "https://portofolio-maulana-habibie.vercel.app",
    siteName: "Maulana Habibie — QA Engineering Portfolio",
    type: "website",
    locale: "en_US",
  },
};

const clientInitScript = `
(function() {
  try {
    var savedTheme = localStorage.getItem('mh-portfolio-theme');
    if (savedTheme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
    var params = new URLSearchParams(window.location.search);
    var urlLang = params.get('lang');
    var savedLang = localStorage.getItem('mh-portfolio-lang');
    var activeLang = (urlLang === 'id' || urlLang === 'en') ? urlLang : (savedLang === 'id' ? 'id' : 'en');
    document.documentElement.dataset.lang = activeLang;
    document.documentElement.lang = activeLang;
    if (urlLang === 'id' || urlLang === 'en') {
      localStorage.setItem('mh-portfolio-lang', urlLang);
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} dark h-full scroll-smooth antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: clientInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

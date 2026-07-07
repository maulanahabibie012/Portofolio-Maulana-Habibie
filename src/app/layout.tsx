import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Maulana Habibie | UI/UX Designer & QA Engineer",
  description:
    "Portofolio profesional Maulana Habibie - UI/UX Designer & Quality Assurance Automation Engineer dengan 3+ tahun pengalaman dalam pengujian perangkat lunak dan desain antarmuka.",
  keywords: [
    "QA Engineer",
    "UI/UX Designer",
    "Portfolio",
    "Maulana Habibie",
    "Quality Assurance",
    "Katalon Studio",
    "Postman",
    "Figma",
  ],
  authors: [{ name: "Maulana Habibie" }],
  openGraph: {
    title: "Maulana Habibie | UI/UX Designer & QA Engineer",
    description:
      "Portofolio profesional UI/UX Designer & Quality Assurance Automation Engineer.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary selection:text-background">
        {children}
      </body>
    </html>
  );
}
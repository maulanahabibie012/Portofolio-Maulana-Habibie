import type { Metadata } from "next";
import CvDocument from "@/components/CvDocument";

export const metadata: Metadata = {
  title: "CV — Maulana Habibie | QA Automation & API Test Engineer",
  description:
    "ATS-friendly, print-ready A4 Curriculum Vitae for Maulana Habibie — Quality Assurance & Test Automation Engineer (UI, REST API, Microservices & Python/AI Tooling).",
};

export default function CvPage() {
  return <CvDocument />;
}

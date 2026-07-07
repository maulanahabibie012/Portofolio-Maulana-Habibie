"use client";

import { useState } from "react";
import {
    ExternalLink,
    ShieldCheck,
    Palette,
    Cpu,
    type LucideIcon,
} from "lucide-react";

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

type ProjectCategory = "Quality Assurance" | "UI/UX Design" | "Data & Analitik";

type Project = {
    title: string;
    category: ProjectCategory;
    description: string;
    metric: string;
    tools: string[];
    icon: LucideIcon;
    links: { github?: string; demo?: string };
    note?: string;
};

const categories: ("Semua" | ProjectCategory)[] = [
    "Semua",
    "Quality Assurance",
    "UI/UX Design",
    "Data & Analitik",
];

const categoryStyles: Record<ProjectCategory, string> = {
    "Quality Assurance": "text-primary bg-primary/10 border-primary/20",
    "UI/UX Design": "text-secondary bg-secondary/10 border-secondary/20",
    "Data & Analitik": "text-accent bg-accent/10 border-accent/20",
};

const projects: Project[] = [
    {
        title: "Automation & Manual Testing — Portofolio Produk Telkomsel",
        category: "Quality Assurance",
        description:
            "Merancang dan menjalankan strategi pengujian end-to-end untuk produk Telkomsel seperti Dunia Games, Telkomsel Portal, Elisa, My Ads, Fancy, Renata, dan FMC, mencakup UAT dan Regression Testing otomatis maupun manual.",
        metric: "Meminimalisir cacat pasca-rilis secara signifikan dan menjaga stabilitas lingkungan produksi di setiap siklus sprint.",
        tools: ["Katalon Studio", "Postman", "SQL", "Jira", "Agile & Waterfall"],
        icon: ShieldCheck,
        links: {},
        note: "Proyek internal Telkom Sigma (rahasia klien)",
    },
    {
        title: "UI Design & QA End-to-End — Portal TOSS Telkom University",
        category: "Quality Assurance",
        description:
            "Mengelola siklus desain antarmuka sekaligus menyusun test case dan pengujian menyeluruh untuk portal layanan dokumen mahasiswa (Surat Keterangan Aktif, Perizinan TA/PA, Surat Kelakuan Baik).",
        metric: "Memastikan stabilitas sistem sebelum rilis dan meningkatkan kepuasan pengguna terhadap antarmuka layanan.",
        tools: ["Figma", "Test Case Design", "Functional Testing"],
        icon: ShieldCheck,
        links: {},
        note: "Proyek internal Telkom University",
    },
    {
        title: "Sales Performance Analytics — Produk Orbit",
        category: "Data & Analitik",
        description:
            "Mengekstrak, membersihkan, dan memproses 10.000+ baris data penjualan mentah menggunakan SQL, lalu membangun visualisasi performa penjualan real-time untuk manajemen.",
        metric: "Meningkatkan akurasi sales forecasting dan memetakan wilayah distribusi berperforma rendah pada dua proyek manufaktur.",
        tools: ["SQL", "Power BI", "Tableau", "Excel"],
        icon: Cpu,
        links: {},
        note: "Proyek internal (data rahasia perusahaan)",
    },
    {
        title: "Redesign LMS & Dasbor Internal — Kelas Pintar",
        category: "UI/UX Design",
        description:
            "Mendesain ulang fitur Learning Management System (seperti TANYA, SOAL, dan PTN) dan memperbarui dokumentasi PRD, serta membangun dasbor Dukungan Bisnis Internal dari awal hingga akhir.",
        metric: "Riset dan pengujian berbasis data pada 8 proyek dalam 12 bulan berhasil menekan tingkat drop-off pengguna.",
        tools: ["Figma", "User Research", "Usability Testing", "PRD"],
        icon: Palette,
        links: {},
        note: "Proyek internal Kelas Pintar",
    },
    {
        title: "Indonesia Brain — Mobile & Web App Design",
        category: "UI/UX Design",
        description:
            "Merancang alur pengguna (user flow) strategis dan antarmuka high-fidelity lintas platform untuk aplikasi mobile dan website Indonesia Brain, mulai dari riset hingga usability testing.",
        metric: "Meningkatkan efisiensi proses onboarding dan retensi pengguna sekaligus menjaga konsistensi identitas merek.",
        tools: ["Figma", "User Flow", "Usability Testing"],
        icon: Palette,
        links: {},
        note: "Freelance — PT Sagara Asia Teknologi",
    },
    {
        title: "Finplan.id — Dashboard Perencanaan Keuangan",
        category: "UI/UX Design",
        description:
            "Memimpin riset pengguna, wawancara, dan analisis kompetitor untuk merancang navigasi yang logis, lalu mengembangkan antarmuka responsif untuk dashboard perencanaan keuangan dan manajemen anggaran.",
        metric: "Mempercepat proses onboarding dan meminimalisir pain points pengguna melalui usability testing.",
        tools: ["Figma", "User Interview", "Wireframing"],
        icon: Palette,
        links: {},
        note: "Freelance — Finplan.id",
    },
    {
        title: "AEON Credit Service — iOS App Design",
        category: "UI/UX Design",
        description:
            "Merancang antarmuka aplikasi iOS untuk AEON Credit Service, mencakup alur transaksi dan pengajuan kredit secara end-to-end, mulai dari riset kebutuhan pengguna, wireframing, hingga prototipe high-fidelity yang siap dikembangkan.",
        metric: "Menghasilkan aplikasi mandiri bagi AEON Credit Service dengan pengalaman transaksi kredit yang lebih intuitif dan efisien.",
        tools: ["Figma", "Miro", "Prototyping"],
        icon: Palette,
        links: {
            demo: "https://www.figma.com/proto/P2paZHyR9KArRpk1YPh9qp/-AEON-Fast--Credit-Service?node-id=183-1992&p=f&t=240jFE5SGTkkJh8P-1&scaling=scale-down&content-scaling=fixed&page-id=36%3A2",
        },
        note: "Freelance — AEON Credit Service",
    },
];

export default function Projects() {
    const [activeCategory, setActiveCategory] = useState<"Semua" | ProjectCategory>("Semua");

    const filteredProjects =
        activeCategory === "Semua"
            ? projects
            : projects.filter((project) => project.category === activeCategory);

    return (
        <section id="projects" className="py-24 border-t border-border/40 relative overflow-hidden">
            <div className="absolute top-[10%] right-[10%] w-[32vw] h-[32vw] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-12 animate-fade-in-up">
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
                        Proyek <span className="gradient-text">Pilihan</span>
                    </h2>
                    <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                        Kumpulan pengalaman kerja nyata saya dalam menjaga kualitas sistem (QA), merancang
                        antarmuka pengguna (UI/UX), dan mengolah data untuk pengambilan keputusan bisnis.
                    </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap items-center justify-center gap-3 mb-14 animate-fade-in-up">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-300 ${activeCategory === cat
                                ? "bg-gradient-to-r from-primary to-secondary text-background border-transparent shadow-lg shadow-primary/10 scale-105"
                                : "bg-muted text-muted-foreground border-border/60 hover:text-foreground hover:bg-muted/80"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Project Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
                    {filteredProjects.map((project) => {
                        const Icon = project.icon;

                        return (
                            <div
                                key={project.title}
                                className="glass rounded-2xl border border-border/40 hover:border-primary/20 transition-all duration-300 hover:-translate-y-1.5 flex flex-col overflow-hidden animate-fade-in-up"
                            >
                                <div className="p-6 pb-4 flex items-center gap-3">
                                    <div
                                        className={`w-11 h-11 rounded-xl flex items-center justify-center border shrink-0 ${categoryStyles[project.category]}`}
                                    >
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <span className="text-xs font-bold text-muted-foreground">{project.category}</span>
                                </div>

                                <div className="px-6 flex-grow flex flex-col">
                                    <h3 className="text-lg font-bold text-foreground mb-2">{project.title}</h3>
                                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                                        {project.description}
                                    </p>

                                    <div className="bg-muted/40 border border-border/30 rounded-xl p-3.5 mb-4">
                                        <span className="text-[10px] font-bold tracking-wider text-primary uppercase block mb-1">
                                            Dampak / Hasil
                                        </span>
                                        <p className="text-xs text-foreground font-medium leading-normal">{project.metric}</p>
                                    </div>

                                    <div className="flex flex-wrap gap-1.5 mb-6">
                                        {project.tools.map((tool) => (
                                            <span
                                                key={tool}
                                                className="text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-md bg-muted text-foreground/80 border border-border/30"
                                            >
                                                {tool}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="px-6 pb-6 pt-4 border-t border-border/20 flex items-center gap-4 mt-auto">
                                    {project.links.github && (
                                        <a
                                            href={project.links.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            <GithubIcon className="w-4 h-4" />
                                            <span>Repositori</span>
                                        </a>
                                    )}
                                    {project.links.demo && (
                                        <a
                                            href={project.links.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-dark transition-colors ml-auto"
                                        >
                                            <ExternalLink className="w-4 h-4" />
                                            <span>Selengkapnya</span>
                                        </a>
                                    )}
                                    {!project.links.github && !project.links.demo && project.note && (
                                        <span className="text-[11px] italic text-muted-foreground/70">
                                            {project.note}
                                        </span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
"use client";

import { CheckCircle2, ShieldCheck, Palette, Cpu } from "lucide-react";

const skillCategories = [
    {
        title: "Testing & Automation",
        icon: ShieldCheck,
        color: "text-primary bg-primary/10 border-primary/20",
        skills: [
            { name: "Katalon Studio", desc: "Membangun skrip automation testing untuk pengujian fungsional dan regresi." },
            { name: "Postman", desc: "Pengujian API manual dan validasi integrasi data front end-ke-backend." },
            { name: "UAT & Regression Testing", desc: "Menjaga stabilitas sistem dan mencegah cacat pasca-rilis fitur baru." },
            { name: "End-to-End Testing", desc: "UI Functional Testing hingga validasi database menggunakan SQL." },
            { name: "Jira", desc: "Manajemen tugas dan pelaporan bug di setiap siklus sprint." },
            { name: "Agile & Waterfall", desc: "Mengelola aktivitas QA lintas metodologi pengembangan." },
        ],
    },
    {
        title: "Data & Pemrograman",
        icon: Cpu,
        color: "text-accent bg-accent/10 border-accent/20",
        skills: [
            { name: "SQL", desc: "Ekstraksi, pembersihan, dan validasi data untuk kebutuhan pengujian & analisis." },
            { name: "Python & Groovy", desc: "Skrip penunjang automasi pengujian dan pengolahan data." },
            { name: "Power BI & Tableau", desc: "Visualisasi data performa penjualan secara interaktif dan real-time." },
            { name: "JavaScript & React", desc: "Pengembangan front-end dan logika antarmuka interaktif." },
            { name: "Tailwind CSS", desc: "Penyusunan tampilan web responsif berbasis desain sistem." },
            { name: "Git & GitHub", desc: "Kontrol versi kode dan kolaborasi dalam repositori tim." },
        ],
    },
    {
        title: "Desain & Metodologi",
        icon: Palette,
        color: "text-secondary bg-secondary/10 border-secondary/20",
        skills: [
            { name: "Figma", desc: "Merancang desain antarmuka (UI) high-fidelity lintas platform." },
            { name: "UI/UX Research", desc: "Riset pengguna, wawancara, dan analisis kompetitor." },
            { name: "Usability Testing", desc: "Mengumpulkan insight praktis untuk perbaikan desain secara iteratif." },
            { name: "Agile (Scrum)", desc: "Berkolaborasi lintas divisi dalam siklus sprint yang dinamis." },
            { name: "Waterfall", desc: "Menerapkan fase pengujian dan desain terstruktur pada proyek konvensional." },
            { name: "Berpikir Analitis", desc: "Memecahkan masalah sistem kompleks dan merumuskan strategi pengujian." },
        ],
    },
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 border-t border-border/40 relative overflow-hidden">
            <div className="absolute bottom-[10%] left-[5%] w-[30vw] h-[30vw] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
                        Keahlian & <span className="gradient-text">Teknologi</span>
                    </h2>
                    <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                        Kombinasi keahlian teknis, alat, dan metodologi yang saya gunakan untuk menguji dan
                        mendesain produk digital berkualitas tinggi.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
                    {skillCategories.map((category) => {
                        const Icon = category.icon;
                        return (
                            <div
                                key={category.title}
                                className="glass p-8 rounded-2xl border border-border/40 hover:border-primary/20 transition-all hover:-translate-y-1.5 duration-300 flex flex-col animate-fade-in-up"
                            >
                                <div className="flex items-center gap-4 mb-6">
                                    <div
                                        className={`w-12 h-12 rounded-xl flex items-center justify-center border ${category.color}`}
                                    >
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-lg sm:text-xl font-bold text-foreground">{category.title}</h3>
                                </div>

                                <ul className="space-y-5 flex-grow">
                                    {category.skills.map((skill) => (
                                        <li key={skill.name} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                            <div>
                                                <h4 className="text-sm font-bold text-foreground">{skill.name}</h4>
                                                <p className="text-xs text-muted-foreground mt-0.5">{skill.desc}</p>
                                            </div>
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
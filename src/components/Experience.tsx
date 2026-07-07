"use client";

import { Calendar, Briefcase, ChevronRight } from "lucide-react";

const experiences = [
    {
        role: "ITQA Automation Engineer",
        company: "Telkom Sigma — Jakarta, Indonesia",
        period: "November 2025 - Sekarang",
        description:
            "Menjamin keunggulan kualitas dan fungsionalitas sistem untuk portofolio produk Telkomsel melalui pengujian otomatis dan manual dalam ekosistem Agile dan Waterfall.",
        highlights: [
            "Menerapkan pengujian otomatis dan manual menggunakan Katalon Studio dan Postman untuk meminimalisir cacat pasca-rilis secara signifikan.",
            "Mengotomatiskan User Acceptance Testing (UAT) dan Regression Testing guna mencegah cacat regresi dan menjaga stabilitas lingkungan produksi.",
            "Mengelola aktivitas QA di berbagai proyek Telkomsel (Dunia Games, Telkomsel Portal, Elisa, My Ads, Fancy, Renata, FMC) menggunakan Jira untuk manajemen tugas dan pelaporan bug.",
        ],
    },
    {
        role: "ITQA Manual",
        company: "Telkom Sigma — Jakarta, Indonesia",
        period: "September 2023 - November 2025",
        description:
            "Melaksanakan pengujian end-to-end untuk menjaga integritas data dan kelancaran integrasi front end-ke-backend pada produk Telkomsel.",
        highlights: [
            "Melaksanakan UI Functional Testing, validasi database menggunakan SQL query, dan pengujian API manual dengan Postman.",
            "Mengeksekusi UAT dan Regression Testing pada setiap perilisan fitur baru guna mencegah kendala saat deployment.",
            "Mengelola aktivitas QA untuk produk Dunia Games, Game Max, Elisa, dan TSurvey menggunakan Jira di setiap siklus sprint.",
        ],
    },
    {
        role: "Business Analyst",
        company: "Telkom Sigma — Jakarta, Indonesia",
        period: "Maret 2023 - September 2023",
        description:
            "Mengolah data penjualan dalam skala besar untuk menghasilkan visualisasi dan rekomendasi strategis bagi manajemen.",
        highlights: [
            "Mengembangkan visualisasi data interaktif menggunakan Power BI, Tableau, dan Excel untuk laporan performa penjualan secara real-time.",
            "Mengekstrak, membersihkan, dan memproses 10.000+ baris data mentah menggunakan SQL untuk meningkatkan akurasi sales forecasting.",
            "Menganalisis tren penjualan produk Orbit selama 6 bulan pada dua proyek manufaktur untuk memetakan wilayah performa rendah.",
        ],
    },
    {
        role: "Desainer Produk (UI/UX)",
        company: "Kelas Pintar — Jakarta, Indonesia",
        period: "Maret 2022 - Februari 2023",
        description:
            "Merancang dan menyempurnakan pengalaman antarmuka untuk ekosistem produk pembelajaran digital Kelas Pintar.",
        highlights: [
            "Mendesain ulang fitur LMS dan memperbarui dokumentasi PRD untuk mengoptimalkan kegunaan aplikasi.",
            "Membangun dasbor Dukungan Bisnis Internal serta mengelola pengembangan produk dari awal hingga akhir.",
            "Melakukan riset dan pengujian berbasis data untuk 8 proyek (termasuk TANYA, SOAL, dan PTN) guna menekan tingkat drop-off pengguna.",
        ],
    },
    {
        role: "UI Designer & IT Quality Assurance",
        company: "Telkom University — Bandung, Indonesia",
        period: "Februari 2021 - Maret 2022",
        description:
            "Mengelola siklus desain dan penjaminan mutu end-to-end untuk portal layanan dokumen mahasiswa TOSS.",
        highlights: [
            "Mengembangkan kasus uji (test case) dan melakukan pengujian menyeluruh untuk memastikan stabilitas sistem sebelum dirilis.",
            "Membuat desain antarmuka halaman web yang intuitif untuk meningkatkan interaksi dan kepuasan pengguna.",
            "Memastikan kelancaran fungsionalitas layanan dokumen mahasiswa seperti Surat Keterangan Aktif, Perizinan TA/PA, dan Surat Kelakuan Baik.",
        ],
    },
    {
        role: "Freelance & Magang — UI/UX dan Programming",
        company: "Sagara Asia · Finplan · Mamikos · Diskominfo",
        period: "2018 - 2025",
        description:
            "Mengasah kemampuan praktis melalui proyek lepas dan magang di bidang desain produk serta pemrograman web.",
        highlights: [
            "Desainer UI/UX Freelance di PT Sagara Asia Teknologi (Juli - Agustus 2025): merancang UI high-fidelity aplikasi Indonesia Brain dan menjalankan usability testing.",
            "Desainer UI/UX Freelance di Finplan.id (Februari 2023 - Januari 2024): memimpin riset pengguna dan desain dashboard perencanaan keuangan.",
            "Magang Desainer Produk di Mamikos (Januari - Maret 2022): menganalisis perilaku pengguna dan merumuskan solusi antarmuka.",
            "Magang Junior Programmer di Diskominfo Kota Cirebon (Mei - Agustus 2018): mengembangkan aplikasi konsultasi berbasis web.",
        ],
    },
];

export default function Experience() {
    return (
        <section id="experience" className="py-24 border-t border-border/40 relative overflow-hidden">
            <div className="absolute top-[30%] left-[10%] w-[25vw] h-[25vw] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

            <div className="max-w-5xl mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
                        Riwayat <span className="gradient-text">Pengalaman</span>
                    </h2>
                    <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                        Perjalanan karir saya dalam menjaga kualitas produk digital sekaligus merancang
                        antarmuka yang berpusat pada pengguna.
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative border-l-2 border-border/60 ml-4 sm:ml-6 space-y-12 animate-fade-in-up">
                    {experiences.map((exp, index) => (
                        <div key={`${exp.company}-${index}`} className="relative pl-8 sm:pl-10 group">
                            {/* Timeline marker */}
                            <div className="absolute -left-[19px] top-1 w-9 h-9 rounded-full bg-background border-2 border-border group-hover:border-primary flex items-center justify-center text-muted-foreground group-hover:text-primary transition-all duration-300 shadow-md">
                                <Briefcase className="w-4 h-4" />
                            </div>

                            {/* Card */}
                            <div className="glass p-6 sm:p-8 rounded-2xl border border-border/40 hover:border-primary/20 transition-all hover:-translate-y-1 duration-300">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                                    <div>
                                        <h3 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                                            {exp.role}
                                        </h3>
                                        <p className="text-sm font-semibold text-muted-foreground mt-0.5">
                                            {exp.company}
                                        </p>
                                    </div>
                                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full self-start sm:self-center">
                                        <Calendar className="w-3.5 h-3.5" />
                                        <span>{exp.period}</span>
                                    </div>
                                </div>

                                <p className="text-sm sm:text-base text-foreground/80 leading-relaxed mb-6 font-medium">
                                    {exp.description}
                                </p>

                                <ul className="space-y-3">
                                    {exp.highlights.map((highlight, idx) => (
                                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                            <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                            <span>{highlight}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
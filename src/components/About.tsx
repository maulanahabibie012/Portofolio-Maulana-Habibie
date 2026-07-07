"use client";

import { Award, Briefcase, GraduationCap, MapPin } from "lucide-react";

export default function About() {
    return (
        <section id="about" className="py-24 border-t border-border/40 relative overflow-hidden">
            <div className="absolute top-[20%] right-[5%] w-[28vw] h-[28vw] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
                        Tentang <span className="gradient-text">Saya</span>
                    </h2>
                    <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                        Menyatukan presisi teknis Quality Assurance dengan estetika desain UI/UX untuk
                        membangun pengalaman digital yang berkualitas tinggi dan bebas kendala.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Bio text */}
                    <div className="lg:col-span-7 space-y-6 text-muted-foreground leading-relaxed text-sm sm:text-base animate-fade-in-left">
                        <p>
                            Saya adalah seorang <strong className="text-foreground">ITQA Automation Engineer</strong> dengan
                            rekam jejak selama 3 tahun dalam menjamin keunggulan kualitas dan fungsionalitas sistem. Latar
                            belakang saya diperkaya dengan pengalaman sebagai <strong className="text-foreground">UI/UX Designer</strong>{" "}
                            dan <strong className="text-foreground">Business Analyst</strong>, yang memberi saya perspektif
                            holistik dalam pengembangan produk: memastikan sistem bekerja tanpa celah, sekaligus intuitif
                            dan bernilai tambah bagi bisnis.
                        </p>
                        <p>
                            Dalam bidang <strong className="text-foreground">Quality Assurance</strong>, saya memiliki
                            kapabilitas analitis untuk merancang strategi pengujian end-to-end, mengeksekusi pengujian
                            otomatis maupun manual menggunakan Katalon Studio dan Postman, serta menjalankan UAT dan
                            Regression Testing untuk meminimalisir cacat pasca-rilis pada proyek berskala enterprise.
                        </p>
                        <p>
                            Dalam bidang <strong className="text-foreground">UI/UX Design</strong>, saya berpengalaman
                            merancang antarmuka berbasis riset pengguna dan usability testing. Saya terbiasa berkolaborasi
                            lintas divisi dalam ekosistem kerja yang dinamis, baik menggunakan metodologi Agile (Scrum)
                            maupun Waterfall, guna menghadirkan produk digital yang berstandar tinggi.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
                            <div className="flex items-center gap-3 text-sm text-foreground font-semibold">
                                <MapPin className="text-primary w-5 h-5 shrink-0" />
                                <span>Jakarta, Indonesia</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-foreground font-semibold">
                                <GraduationCap className="text-primary w-5 h-5 shrink-0" />
                                <span>S1 Sistem Informasi, Telkom University</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick info cards */}
                    <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 animate-fade-in-right">
                        <div className="glass p-6 rounded-2xl border border-border/40 hover:border-primary/30 transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center text-primary mb-4">
                                <Award className="w-6 h-6" />
                            </div>
                            <h4 className="text-base font-bold text-foreground mb-2">Pengalaman QA & Desain</h4>
                            <p className="text-xs sm:text-sm text-muted-foreground">
                                3+ tahun menguji portofolio produk Telkomsel di Telkom Sigma dan merancang UI/UX untuk LMS di Kelas Pintar.
                            </p>
                        </div>

                        <div className="glass p-6 rounded-2xl border border-border/40 hover:border-secondary/30 transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 bg-secondary/10 border border-secondary/20 rounded-xl flex items-center justify-center text-secondary mb-4">
                                <Briefcase className="w-6 h-6" />
                            </div>
                            <h4 className="text-base font-bold text-foreground mb-2">Pendekatan Kerja</h4>
                            <p className="text-xs sm:text-sm text-muted-foreground">
                                Kolaboratif, berbasis data, dan iteratif dalam setiap pengujian maupun keputusan desain.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
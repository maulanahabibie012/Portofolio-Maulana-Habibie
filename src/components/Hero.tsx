"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Send, ShieldCheck, Palette, User } from "lucide-react";

const roles = ["ITQA Automation Engineer", "UI/UX Product Designer", "Quality Assurance Specialist"];

const stats = [
    { target: 3, suffix: "+", label: "Tahun Pengalaman" },
    { target: 15, suffix: "+", label: "Proyek Selesai" },
    { target: 2, suffix: "", label: "Bidang Keahlian" },
];

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [counts, setCounts] = useState(stats.map(() => 0));

    // Typewriter effect
    useEffect(() => {
        const currentRole = roles[roleIndex];
        let timeout: ReturnType<typeof setTimeout>;

        if (!isDeleting) {
            if (displayText.length < currentRole.length) {
                timeout = setTimeout(() => {
                    setDisplayText(currentRole.slice(0, displayText.length + 1));
                }, 90);
            } else {
                timeout = setTimeout(() => setIsDeleting(true), 1800);
            }
        } else {
            if (displayText.length > 0) {
                timeout = setTimeout(() => {
                    setDisplayText(currentRole.slice(0, displayText.length - 1));
                }, 45);
            } else {
                setIsDeleting(false);
                setRoleIndex((prev) => (prev + 1) % roles.length);
            }
        }

        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, roleIndex]);

    // Animated stat counters (runs once)
    useEffect(() => {
        const duration = 1400;
        const steps = 40;
        const interval = duration / steps;
        let step = 0;

        const timer = setInterval(() => {
            step++;
            setCounts(stats.map((s) => Math.min(Math.round((s.target / steps) * step), s.target)));
            if (step >= steps) clearInterval(timer);
        }, interval);

        return () => clearInterval(timer);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        }
    };

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center pt-24 pb-20 overflow-hidden"
        >
            {/* Background decorative elements */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-[15%] left-[8%] w-[32vw] h-[32vw] rounded-full bg-primary/10 blur-[120px] animate-pulse-glow" />
                <div className="absolute bottom-[15%] right-[8%] w-[36vw] h-[36vw] rounded-full bg-secondary/10 blur-[140px] animate-pulse-glow" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_65%,transparent_100%)]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Left content */}
                <div className="lg:col-span-7 flex flex-col items-start text-left animate-fade-in-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-primary/20 text-xs font-semibold text-primary mb-6">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Tersedia untuk proyek baru</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4">
                        <span className="block text-xl sm:text-2xl font-medium text-muted-foreground mb-2">
                            Halo, Saya
                        </span>
                        <span className="gradient-text">Maulana Habibie</span>
                    </h1>

                    <div className="h-8 mb-6 flex items-center text-lg md:text-xl font-mono text-muted-foreground">
                        <span className="font-sans font-normal mr-2">Seorang</span>
                        <span className="text-primary font-semibold">{displayText}</span>
                        <span className="w-[2px] h-5 bg-primary ml-1 animate-pulse" />
                    </div>

                    <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
                        Profesional Quality Assurance yang berorientasi pada hasil dengan rekam jejak
                        selama <strong className="text-foreground">3 tahun</strong> dalam menjamin
                        keunggulan kualitas dan fungsionalitas sistem. Ahli dalam merancang strategi
                        pengujian end-to-end menggunakan Katalon Studio dan Postman, serta terampil
                        membangun antarmuka produk digital yang berorientasi pada pengalaman pengguna.
                    </p>

                    <div className="flex flex-wrap gap-4 mb-12">
                        <button
                            onClick={() => scrollToSection("projects")}
                            className="flex items-center gap-2 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-background px-6 py-3.5 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-105"
                        >
                            <span>Lihat Proyek Saya</span>
                            <ArrowRight className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => scrollToSection("contact")}
                            className="flex items-center gap-2 bg-muted hover:bg-muted/80 text-foreground border border-border px-6 py-3.5 rounded-xl font-bold hover:scale-105"
                        >
                            <span>Hubungi Saya</span>
                            <Send className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-6 sm:gap-12 pt-8 border-t border-border w-full max-w-lg">
                        {stats.map((stat, idx) => (
                            <div key={stat.label} className={idx > 0 ? "border-l border-border pl-6 sm:pl-12" : ""}>
                                <div className="flex items-baseline">
                                    <span className="text-2xl sm:text-3xl font-extrabold text-foreground">
                                        {counts[idx]}
                                    </span>
                                    <span className="text-primary font-bold text-lg sm:text-xl ml-0.5">
                                        {stat.suffix}
                                    </span>
                                </div>
                                <p className="text-xs text-muted-foreground mt-1 font-medium">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right visual */}
                <div className="lg:col-span-5 flex justify-center items-center animate-fade-in-right">
                    <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96">
                        <div className="absolute inset-0 rounded-full border border-dashed border-primary/40 animate-[spin_40s_linear_infinite]" />
                        <div className="absolute inset-4 rounded-full border border-dashed border-secondary/20 [animation-duration:30s] animate-[spin_30s_linear_infinite]" />

                        <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-primary/20 to-secondary/20 blur-xl" />

                        <div className="absolute inset-8 rounded-full glass border border-border flex items-center justify-center overflow-hidden shadow-2xl group">
                            <div className="flex flex-col items-center justify-center gap-3 text-center">
                                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <User className="w-10 h-10 sm:w-12 sm:h-12 text-primary" />
                                </div>
                                <div>
                                    <h3 className="text-sm sm:text-base font-bold text-foreground">Maulana Habibie</h3>
                                    <p className="text-xs text-muted-foreground mt-1">ITQA Engineer & UI/UX Designer</p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute -top-2 -right-2 sm:-right-6 glass px-4 py-2.5 rounded-2xl flex items-center gap-2 border border-border shadow-lg animate-float">
                            <div className="bg-primary/20 p-1.5 rounded-lg text-primary">
                                <ShieldCheck className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-bold text-foreground">ITQA Engineer</span>
                        </div>

                        <div className="absolute -bottom-2 -left-2 sm:-left-6 glass px-4 py-2.5 rounded-2xl flex items-center gap-2 border border-border shadow-lg animate-float [animation-delay:1.5s]">
                            <div className="bg-secondary/20 p-1.5 rounded-lg text-secondary">
                                <Palette className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-bold text-foreground">UI/UX Designer</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <button
                onClick={() => scrollToSection("about")}
                className="absolute bottom-6 left-0 right-0 flex flex-col items-center gap-2 text-muted-foreground text-xs font-medium group"
                aria-label="Scroll ke bawah"
            >
                <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/40 p-1 flex justify-center items-start group-hover:border-primary transition-colors">
                    <span className="w-1.5 h-3 rounded-full bg-primary animate-bounce" />
                </div>
                <span className="group-hover:text-primary transition-colors">Scroll ke bawah</span>
            </button>
        </section>
    );
}
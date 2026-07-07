"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send, MessageSquare, Check, AlertCircle } from "lucide-react";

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
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("submitting");

        // Simulasi pengiriman - akan dihubungkan ke API/database nantinya
        try {
            await new Promise((resolve) => setTimeout(resolve, 1500));
            setStatus("success");
            setFormState({ name: "", email: "", subject: "", message: "" });

            setTimeout(() => setStatus("idle"), 5000);
        } catch {
            setStatus("error");
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormState((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    return (
        <section id="contact" className="py-24 border-t border-border/40 relative overflow-hidden">
            <div className="absolute bottom-[20%] right-[10%] w-[25vw] h-[25vw] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
                        Hubungi <span className="gradient-text">Saya</span>
                    </h2>
                    <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                        Punya proyek menarik, peluang kerja, atau sekadar ingin berdiskusi tentang Quality
                        Assurance dan UI/UX? Silakan hubungi saya.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
                    {/* Info Column */}
                    <div className="lg:col-span-5 space-y-6 animate-fade-in-left">
                        <div className="glass p-6 sm:p-8 rounded-2xl border border-border/40 space-y-6">
                            <h3 className="text-xl font-bold text-foreground mb-4">Informasi Kontak</h3>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Email</h4>
                                    <a
                                        href="mailto:maulanahabibie012@gmail.com"
                                        className="text-sm sm:text-base font-semibold text-foreground hover:text-primary transition-colors break-all"
                                    >
                                        maulanahabibie012@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shrink-0">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Telepon / WhatsApp</h4>
                                    <a
                                        href="https://wa.me/6281223886938"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm sm:text-base font-semibold text-foreground hover:text-emerald-500 transition-colors"
                                    >
                                        +62 812-2388-6938
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary shrink-0">
                                    <LinkedinIcon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">LinkedIn</h4>
                                    <a
                                        href="https://linkedin.com/in/maulabib"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm sm:text-base font-semibold text-foreground hover:text-secondary transition-colors"
                                    >
                                        linkedin.com/in/maulabib
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Lokasi</h4>
                                    <p className="text-sm sm:text-base font-semibold text-foreground">Jakarta, Indonesia</p>
                                </div>
                            </div>
                        </div>

                        <div className="glass p-6 sm:p-8 rounded-2xl border border-border/40">
                            <h4 className="text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                                <MessageSquare className="w-4 h-4 text-primary" />
                                <span>Ketersediaan Kerja</span>
                            </h4>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                Saat ini saya terbuka untuk posisi penuh waktu (Full-time) di bidang Quality Assurance,
                                Business Analyst, maupun proyek kolaboratif untuk desain antarmuka (UI/UX).
                            </p>
                        </div>
                    </div>

                    {/* Form Column */}
                    <div className="lg:col-span-7 animate-fade-in-right">
                        <form onSubmit={handleSubmit} className="glass p-6 sm:p-8 rounded-2xl border border-border/40 space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-xs sm:text-sm font-bold text-foreground">
                                        Nama Lengkap
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        value={formState.name}
                                        onChange={handleChange}
                                        placeholder="Nama Anda"
                                        className="w-full bg-muted/50 border border-border/60 focus:border-primary/80 focus:ring-1 focus:ring-primary/40 rounded-xl px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground/60"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-xs sm:text-sm font-bold text-foreground">
                                        Alamat Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        value={formState.email}
                                        onChange={handleChange}
                                        placeholder="nama@email.com"
                                        className="w-full bg-muted/50 border border-border/60 focus:border-primary/80 focus:ring-1 focus:ring-primary/40 rounded-xl px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground/60"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-xs sm:text-sm font-bold text-foreground">
                                    Subjek
                                </label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    required
                                    value={formState.subject}
                                    onChange={handleChange}
                                    placeholder="Subjek Pesan"
                                    className="w-full bg-muted/50 border border-border/60 focus:border-primary/80 focus:ring-1 focus:ring-primary/40 rounded-xl px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground/60"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-xs sm:text-sm font-bold text-foreground">
                                    Pesan
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={5}
                                    value={formState.message}
                                    onChange={handleChange}
                                    placeholder="Tuliskan pesan Anda di sini..."
                                    className="w-full bg-muted/50 border border-border/60 focus:border-primary/80 focus:ring-1 focus:ring-primary/40 rounded-xl px-4 py-3 text-sm text-foreground outline-none transition-all resize-none placeholder:text-muted-foreground/60"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={status === "submitting"}
                                className="w-full bg-gradient-to-r from-primary to-secondary text-background hover:scale-[1.02] active:scale-[0.98] disabled:scale-100 disabled:opacity-70 transition-all font-bold text-sm sm:text-base py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/10"
                            >
                                {status === "submitting" ? (
                                    <>
                                        <span className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                                        <span>Mengirim...</span>
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-4 h-4" />
                                        <span>Kirim Pesan</span>
                                    </>
                                )}
                            </button>

                            {status === "success" && (
                                <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 p-4 rounded-xl text-xs sm:text-sm animate-fade-in">
                                    <Check className="w-5 h-5 shrink-0" />
                                    <span>Pesan berhasil terkirim! Saya akan segera menghubungi Anda.</span>
                                </div>
                            )}

                            {status === "error" && (
                                <div className="flex items-center gap-3 bg-destructive/10 border border-destructive/20 text-destructive p-4 rounded-xl text-xs sm:text-sm animate-fade-in">
                                    <AlertCircle className="w-5 h-5 shrink-0" />
                                    <span>Gagal mengirim pesan. Silakan coba lagi beberapa saat lagi.</span>
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
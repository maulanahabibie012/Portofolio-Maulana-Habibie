"use client";

import { useState, useEffect } from "react";
import { Download, Menu, X } from "lucide-react";

const navLinks = [
    { id: "hero", label: "Beranda" },
    { id: "about", label: "Tentang" },
    { id: "skills", label: "Keahlian" },
    { id: "experience", label: "Pengalaman" },
    { id: "projects", label: "Proyek" },
    { id: "contact", label: "Kontak" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("hero");

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            const sections = navLinks.map((link) => document.getElementById(link.id));
            const scrollPosition = window.scrollY + 200;

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i];
                if (section && section.offsetTop <= scrollPosition) {
                    setActiveSection(navLinks[i].id);
                    break;
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        setIsOpen(false);
        const element = document.getElementById(id);
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        }
    };

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "glass py-4 shadow-lg" : "bg-transparent py-6"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <button
                    onClick={() => scrollToSection("hero")}
                    className="flex items-center gap-1 font-mono text-xl font-bold tracking-wider group"
                    aria-label="Ke Beranda"
                >
                    <span className="text-primary transition-transform group-hover:-translate-x-1 inline-block">
                        {"<"}
                    </span>
                    <span className="text-foreground">MH</span>
                    <span className="text-primary transition-transform group-hover:translate-x-1 inline-block">
                        {"/>"}
                    </span>
                </button>

                {/* Desktop Menu */}
                <ul className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <li key={link.id}>
                            <button
                                onClick={() => scrollToSection(link.id)}
                                className={`relative py-1 text-sm font-medium transition-colors hover:text-primary ${activeSection === link.id ? "text-primary" : "text-muted-foreground"
                                    }`}
                            >
                                {link.label}
                                {activeSection === link.id && (
                                    <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-primary rounded-full" />
                                )}
                            </button>
                        </li>
                    ))}
                </ul>

                {/* CTA */}
                <div className="hidden md:flex items-center gap-4">
                    <a
                        href="/CV_Maulana_Habibie.pdf"
                        download
                        className="flex items-center gap-2 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-background px-4 py-2 rounded-lg text-sm font-semibold shadow-md shadow-primary/20 transition-all hover:scale-105"
                    >
                        <Download className="w-4 h-4" />
                        <span>Unduh CV</span>
                    </a>
                </div>

                {/* Mobile menu button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    aria-label="Toggle Menu"
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full glass border-b border-border shadow-xl animate-fade-in-down">
                    <ul className="flex flex-col py-6 px-6 gap-4">
                        {navLinks.map((link) => (
                            <li key={link.id}>
                                <button
                                    onClick={() => scrollToSection(link.id)}
                                    className={`block w-full text-left py-2 text-base font-medium transition-colors hover:text-primary ${activeSection === link.id ? "text-primary" : "text-muted-foreground"
                                        }`}
                                >
                                    {link.label}
                                </button>
                            </li>
                        ))}
                        <li className="pt-4 border-t border-border">
                            <a
                                href="/CV_Maulana_Habibie.pdf"
                                download
                                onClick={() => setIsOpen(false)}
                                className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-primary to-secondary text-background py-3 rounded-lg text-sm font-semibold"
                            >
                                <Download className="w-4 h-4" />
                                <span>Unduh CV</span>
                            </a>
                        </li>
                    </ul>
                </div>
            )}
        </nav>
    );
}
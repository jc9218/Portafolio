"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Logo from "@/components/Logo";

export default function Navbar() {
  const { language, setLanguage } = useLanguage();
  const { personal } = PORTFOLIO_DATA;
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 20);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (scrollY / docHeight) * 100)));
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["experience", "projects", "skills", "tech-stack", "education", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: "#experience", label: language === "es" ? "Experiencia" : "Experience" },
    { href: "#projects", label: language === "es" ? "Proyectos" : "Projects" },
    { href: "#skills", label: language === "es" ? "Competencias" : "Skills" },
    { href: "#tech-stack", label: language === "es" ? "Stack Web" : "Site Stack" },
    { href: "#education", label: language === "es" ? "Educación" : "Education" },
    { href: "#contact", label: language === "es" ? "Contacto" : "Contact" },
  ];

  return (
    <header
      className={`no-print fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#090a0f]/90 backdrop-blur-xl border-b border-zinc-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      {/* Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-emerald-500/80 via-emerald-400 to-emerald-300 transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%`, opacity: scrolled ? 1 : 0 }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
          <Logo className="w-8 h-8 shrink-0 group-hover:scale-105 transition-transform" />
          <div className="flex flex-col min-w-0">
            <span className="font-medium text-zinc-100 tracking-tight text-xs sm:text-sm group-hover:text-white transition-colors truncate">
              Juan Camilo López
            </span>
            <span className="text-[10px] sm:text-[11px] text-zinc-400 truncate hidden sm:block">
              {personal.title[language]}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label={language === "es" ? "Navegación principal" : "Primary navigation"}
          className="hidden md:flex items-center gap-6"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-1 text-xs tracking-wide font-medium transition-colors ${
                  isActive
                    ? "text-emerald-400"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-0 right-0 h-px bg-emerald-400/80 rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          {/* Segmented Language Switcher (ES / EN) */}
          <div className="flex items-center p-0.5 rounded-lg bg-zinc-900/90 border border-zinc-800">
            <button
              onClick={() => setLanguage("es")}
              aria-label="Cambiar idioma a Español"
              aria-pressed={language === "es"}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-medium transition-all ${
                language === "es"
                  ? "bg-zinc-800 text-zinc-100 shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              ES
            </button>
            <button
              onClick={() => setLanguage("en")}
              aria-label="Switch language to English"
              aria-pressed={language === "en"}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-medium transition-all ${
                language === "en"
                  ? "bg-zinc-800 text-zinc-100 shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              EN
            </button>
          </div>

          {/* Contact CTA Button */}
          <a
            href="#contact"
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-xs transition-colors shadow-sm"
          >
            <span>{language === "es" ? "Contacto" : "Contact"}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Nav Header */}
        <div className="flex md:hidden items-center gap-2 sm:gap-3 shrink-0">
          {/* Mobile Language Switcher */}
          <div className="flex items-center p-0.5 rounded-lg bg-zinc-900 border border-zinc-800">
            <button
              onClick={() => setLanguage("es")}
              aria-label="Cambiar idioma a Español"
              aria-pressed={language === "es"}
              className={`px-2 py-1 rounded text-xs font-mono font-medium ${
                language === "es"
                  ? "bg-zinc-800 text-zinc-100"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              ES
            </button>
            <button
              onClick={() => setLanguage("en")}
              aria-label="Switch language to English"
              aria-pressed={language === "en"}
              className={`px-2 py-1 rounded text-xs font-mono font-medium ${
                language === "en"
                  ? "bg-zinc-800 text-zinc-100"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              EN
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white"
            aria-label={
              language === "es"
                ? mobileMenuOpen
                  ? "Cerrar menú de navegación"
                  : "Abrir menú de navegación"
                : mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label={language === "es" ? "Navegación móvil" : "Mobile navigation"}
          className="md:hidden bg-[#090a0f]/98 backdrop-blur-2xl border-b border-zinc-800 px-5 py-4 space-y-1"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-sm text-zinc-300 hover:text-white font-medium py-2.5 px-3 rounded-lg hover:bg-zinc-900/60 transition-colors"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
            </a>
          ))}
          <div className="pt-3 mt-2 border-t border-zinc-800/80">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-lg bg-zinc-100 text-zinc-950 font-medium text-sm hover:bg-white transition-colors"
            >
              <span>{language === "es" ? "Contacto" : "Contact Me"}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

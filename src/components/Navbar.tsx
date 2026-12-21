"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Logo from "@/components/Logo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

export default function Navbar() {
  const { language } = useLanguage();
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
  ];

  return (
    <>
      <header
        className={`no-print fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "bg-[var(--background)]/92 backdrop-blur-xl border-b border-[var(--border-subtle)] shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        {/* Reading Progress Bar */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] bg-[var(--accent)] transition-[width,opacity] duration-150 ease-out"
          style={{ width: `${scrollProgress}%`, opacity: scrolled ? 1 : 0 }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-6">
          {/* Brand */}
          <a href="#" className="flex items-center gap-2 sm:gap-3 group min-w-0">
            <Logo className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 group-hover:scale-105 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]" />
            <span className="font-semibold text-white tracking-tight text-[15px] sm:text-lg group-hover:text-[var(--accent-soft)] transition-colors duration-200 truncate">
              Juan Camilo López
            </span>
          </a>

          {/* Desktop Nav */}
          <nav
            aria-label={language === "es" ? "Navegación principal" : "Primary navigation"}
            className="hidden md:flex items-center gap-7"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? "text-[var(--accent-soft)]"
                      : "text-zinc-300 hover:text-[var(--accent-soft)]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 left-0 right-0 h-px bg-[var(--accent-soft)] rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <LanguageSwitcher />

            {/* Contact CTA Button */}
            <a
              href="#contact"
              aria-current={activeSection === "#contact" ? "location" : undefined}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-soft)] text-[var(--accent-contrast)] font-semibold text-sm transition-colors duration-150 shadow-sm"
            >
              <span>{language === "es" ? "Contacto" : "Contact"}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Nav Header */}
          <div className="flex md:hidden items-center gap-2 sm:gap-3 shrink-0">
            <LanguageSwitcher compactMobile />

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-h-[44px] min-w-[44px] p-2 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-zinc-200 hover:text-[var(--accent-soft)] flex items-center justify-center cursor-pointer transition-colors duration-150"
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
            className="md:hidden bg-[var(--background)]/98 backdrop-blur-2xl border-b border-[var(--border-subtle)] px-5 py-4 space-y-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-sm text-zinc-200 hover:text-[var(--accent-soft)] font-medium min-h-[44px] py-2.5 px-3 rounded-lg hover:bg-[var(--surface-elevated)] transition-colors"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-soft)]" aria-hidden="true" />
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[var(--border-subtle)]">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 w-full min-h-[44px] py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-soft)] text-[var(--accent-contrast)] font-semibold text-sm transition-colors"
              >
                <span>{language === "es" ? "Contacto" : "Contact"}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Click-outside backdrop for mobile menu */}
      {mobileMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
          className="no-print fixed inset-0 top-16 sm:top-18 z-40 bg-black/50 backdrop-blur-[1px] md:hidden"
        />
      )}
    </>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Logo from "@/components/Logo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";
import { M3Button } from "@/components/ui/M3Button";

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
        className={`no-print fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-250 ease-[var(--md-ease-emphasized)] ${
          scrolled
            ? "hig-glass"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        {/* Reading Progress Bar */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] bg-[var(--md-primary)] transition-[width,opacity] duration-150 ease-out"
          style={{ width: `${scrollProgress}%`, opacity: scrolled ? 1 : 0 }}
        />

        <div className="hig-container h-16 sm:h-[72px] flex items-center justify-between gap-4 sm:gap-6">
          {/* Brand */}
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <Logo className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 group-hover:scale-105 transition-transform duration-200 ease-[var(--md-ease-emphasized)]" />
            <span className="font-semibold text-[var(--md-on-surface)] tracking-tight text-[15px] sm:text-base lg:text-lg group-hover:text-[var(--md-primary)] transition-colors duration-200 truncate">
              Juan Camilo López
            </span>
          </a>

          {/* Desktop Nav (M3 Active Pill Indicators) */}
          <nav
            aria-label={language === "es" ? "Navegación principal" : "Primary navigation"}
            className="hidden md:flex items-center gap-1"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-[background-color,color] duration-200 ease-[var(--md-ease-emphasized)] ${
                    isActive
                      ? "bg-[var(--md-secondary-container)] text-[var(--md-on-secondary-container)] font-semibold"
                      : "text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)] hover:bg-[var(--md-surface-container-high)]/60"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <ThemeSwitcher />
            <LanguageSwitcher />

            <M3Button
              variant="filled"
              href="#contact"
              ariaCurrent={activeSection === "#contact" ? "location" : undefined}
              className="min-h-[40px] px-4"
            >
              <span>{language === "es" ? "Contacto" : "Contact"}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </M3Button>
          </div>

          {/* Mobile Nav Header */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <ThemeSwitcher compactMobile />
            <LanguageSwitcher compactMobile />

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-h-[44px] min-w-[44px] p-2 rounded-full bg-[var(--md-surface-container-high)] border border-[var(--md-outline-variant)] text-[var(--md-on-surface)] hover:text-[var(--md-primary)] flex items-center justify-center cursor-pointer transition-colors duration-200 ease-[var(--md-ease-emphasized)]"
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

        {/* Mobile dropdown (concentric M3 sheet) */}
        {mobileMenuOpen && (
          <nav
            id="mobile-menu"
            aria-label={language === "es" ? "Navegación móvil" : "Mobile navigation"}
            className="md:hidden bg-[var(--md-surface-container-high)]/98 backdrop-blur-2xl border-b border-[var(--md-outline-variant)] rounded-b-[var(--md-shape-xl)] px-5 py-4 space-y-1 shadow-2xl"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between text-sm font-medium min-h-[48px] py-2.5 px-4 rounded-full transition-colors ${
                    isActive
                      ? "bg-[var(--md-secondary-container)] text-[var(--md-on-secondary-container)] font-semibold"
                      : "text-[var(--md-on-surface)] hover:bg-[var(--md-surface-container-highest)]"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--md-primary)]" aria-hidden="true" />
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[var(--md-outline-variant)]">
              <M3Button
                variant="filled"
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full min-h-[48px]"
              >
                <span>{language === "es" ? "Contacto" : "Contact"}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </M3Button>
            </div>
          </nav>
        )}
      </header>

      {/* Click-outside backdrop for mobile menu */}
      {mobileMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
          className="no-print fixed inset-0 top-16 sm:top-[72px] z-40 bg-black/55 backdrop-blur-[2px] md:hidden"
        />
      )}
    </>
  );
}

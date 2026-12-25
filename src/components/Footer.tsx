"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { APP_VERSION, COPYRIGHT_YEAR } from "@/config/site";
import { ArrowUp } from "lucide-react";
import Logo from "@/components/Logo";
import { M3Button } from "@/components/ui/M3Button";

export default function Footer() {
  const { language } = useLanguage();
  const { personal } = PORTFOLIO_DATA;

  const scrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="relative z-10 no-print border-t border-[var(--md-outline-variant)] bg-[var(--md-surface-container-lowest)] py-10 sm:py-12 mt-6">
      <div className="hig-container">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[var(--md-outline-variant)]">
          <div className="flex items-center gap-3">
            <Logo className="w-8 h-8 shrink-0" />
            <div>
              <span className="font-semibold text-[var(--md-on-surface)] text-[length:var(--text-body)] block">
                Juan Camilo López Espitia
              </span>
              <p className="text-[length:var(--text-sm)] text-[var(--md-on-surface-variant)]">
                {personal.title[language]}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[length:var(--text-sm)] text-[var(--md-on-surface-variant)]">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
              className="py-2 hover:text-[var(--md-on-surface)] transition-colors duration-150"
            >
              LinkedIn
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="me noopener noreferrer"
              className="py-2 hover:text-[var(--md-on-surface)] transition-colors duration-150"
            >
              GitHub
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="py-2 hover:text-[var(--md-on-surface)] transition-colors duration-150"
            >
              Email
            </a>
            <M3Button
              variant="tonal"
              onClick={scrollToTop}
              ariaLabel={language === "es" ? "Subir al inicio" : "Back to top"}
              className="min-h-[40px] px-4 text-xs"
            >
              <span>{language === "es" ? "Subir" : "Top"}</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </M3Button>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-[length:var(--text-sm)] text-[var(--md-on-surface-variant)] tabular-nums">
          <p>
            © {COPYRIGHT_YEAR} Juan Camilo López Espitia · {personal.location}
          </p>
          <p>
            Next.js 16 · React 19 · Tailwind CSS v4 · TypeScript · Antigravity ·{" "}
            <a
              href={`https://github.com/jc9218/Portafolio/releases/tag/v${APP_VERSION}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--md-primary)] transition-colors duration-150"
            >
              v{APP_VERSION}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

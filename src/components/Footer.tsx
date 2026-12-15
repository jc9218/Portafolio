"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { APP_VERSION, COPYRIGHT_YEAR } from "@/config/site";
import { ArrowUp } from "lucide-react";
import Logo from "@/components/Logo";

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
    <footer className="relative z-10 no-print border-t border-[var(--border-subtle)] bg-[var(--background)] py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-3">
            <Logo className="w-8 h-8 shrink-0" />
            <div>
              <span className="font-semibold text-white text-[length:var(--text-body)] block">
                Juan Camilo López Espitia
              </span>
              <p className="text-[length:var(--text-sm)] text-zinc-400">
                {personal.title[language]}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[length:var(--text-sm)] text-zinc-400">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
              className="py-2 hover:text-white transition-colors duration-150"
            >
              LinkedIn
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="me noopener noreferrer"
              className="py-2 hover:text-white transition-colors duration-150"
            >
              GitHub
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="py-2 hover:text-white transition-colors duration-150"
            >
              Email
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 py-2 text-zinc-300 hover:text-[var(--accent-soft)] transition-colors duration-150 cursor-pointer"
              aria-label={language === "es" ? "Subir al inicio" : "Back to top"}
            >
              <span>{language === "es" ? "Subir" : "Top"}</span>
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-[length:var(--text-sm)] text-zinc-400 tabular-nums">
          <p>
            © {COPYRIGHT_YEAR} Juan Camilo López Espitia · {personal.location}
          </p>
          <p>
            Next.js 16 · React 19 · Tailwind CSS v4 · TypeScript · Antigravity ·{" "}
            <a
              href={`https://github.com/jc9218/Portafolio/releases/tag/v${APP_VERSION}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent-soft)] transition-colors duration-150"
            >
              v{APP_VERSION}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

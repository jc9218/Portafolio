"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSeasonalPalette } from "@/hooks/useSeasonalPalette";
import { Copy, Check, Mail, ArrowUpRight, Printer, Snowflake, Sparkles, Moon, Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { useClipboard } from "@/hooks/useClipboard";

export default function Hero() {
  const { language } = useLanguage();
  const { personal } = PORTFOLIO_DATA;
  const { copied, error: copyError, copy } = useClipboard();
  const palette = useSeasonalPalette();
  const seasonPalette = palette.id === "default" ? null : palette;

  const handleCopyEmail = () => {
    void copy(personal.email);
  };

  const handlePrintCv = () => {
    window.print();
  };

  const heroCopy =
    language === "es"
      ? "Arquitecturas web desacopladas, comercio headless y sistemas cloud de alta disponibilidad con más de 10 años de experiencia."
      : "Decoupled web architectures, headless commerce, and high-availability cloud systems backed by 10+ years of experience.";

  const SeasonIcon =
    seasonPalette?.id === "christmas"
      ? Snowflake
      : seasonPalette?.id === "new-year"
        ? Sparkles
        : seasonPalette?.id === "halloween"
          ? Moon
          : seasonPalette?.id === "valentine"
            ? Heart
            : null;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20 border-b border-[var(--border-subtle)]"
    >
      {/* Subtle architectural grid & radial spotlight bleeding to y=0 */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute inset-0 bg-grid-subtle [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[380px] rounded-full blur-[110px]"
        style={{ background: "var(--hero-glow)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl">
          {seasonPalette?.greeting && SeasonIcon && (
            <p className="no-print inline-flex items-center gap-2 text-[length:var(--text-sm)] font-medium text-[var(--accent-soft)] mb-4">
              <SeasonIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{seasonPalette.greeting[language]}</span>
            </p>
          )}

          {/* Full-width monumental display H1 */}
          <h1
            id="hero-heading"
            className="text-[clamp(2.65rem,6.4vw,5.25rem)] font-bold tracking-[-0.035em] text-white leading-[0.98] mb-4 sm:mb-5"
          >
            {personal.name}
          </h1>

          {/* Role subtitle */}
          <p className="text-[length:var(--text-heading)] font-medium text-[var(--accent-soft)] tracking-[-0.02em] leading-[1.2] mb-5">
            {personal.title[language]}
          </p>

          {/* Concise value proposition (<= 25 words, <= 65ch) */}
          <p className="text-[length:var(--text-body)] text-zinc-300 leading-relaxed max-w-[65ch] mb-7 sm:mb-8">
            {heroCopy}
          </p>

          {/* Single Primary CTA + understated inline utility actions */}
          <div className="no-print flex flex-wrap items-center gap-x-6 gap-y-3 mb-8 sm:mb-10">
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-soft)] text-[var(--accent-contrast)] font-semibold text-sm transition-colors duration-150 shadow-sm min-h-[44px]"
            >
              <Mail className="w-4 h-4 text-zinc-950" aria-hidden="true" />
              <span>{language === "es" ? "Contactar por correo" : "Contact via email"}</span>
              <ArrowUpRight className="w-4 h-4 opacity-80" aria-hidden="true" />
            </a>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[length:var(--text-sm)] text-zinc-400">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 py-2 hover:text-white transition-colors duration-150 cursor-pointer min-h-[44px]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[var(--accent-soft)]" aria-hidden="true" />
                    <span className="text-[var(--accent-soft)] font-medium">
                      {language === "es" ? "Correo copiado" : "Email copied"}
                    </span>
                  </>
                ) : copyError ? (
                  <span className="text-amber-300 font-medium">
                    {language === "es" ? "No se pudo copiar" : "Copy failed"}
                  </span>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-zinc-400 shrink-0" aria-hidden="true" />
                    <span>{personal.email}</span>
                  </>
                )}
              </button>
              <span role="status" aria-live="polite" className="sr-only">
                {copied
                  ? language === "es"
                    ? "Correo copiado al portapapeles"
                    : "Email copied to clipboard"
                  : copyError
                    ? language === "es"
                      ? "No se pudo copiar el correo"
                      : "Failed to copy email"
                    : ""}
              </span>

              <button
                type="button"
                onClick={handlePrintCv}
                className="inline-flex items-center gap-1.5 py-2 hover:text-white transition-colors duration-150 cursor-pointer min-h-[44px]"
                title={language === "es" ? "Imprimir o guardar perfil como PDF" : "Print or save profile as PDF"}
              >
                <Printer className="w-4 h-4 text-[var(--accent-soft)]" aria-hidden="true" />
                <span>{language === "es" ? "Guardar CV" : "Save CV"}</span>
              </button>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-2 hover:text-white transition-colors duration-150 min-h-[44px]"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-2 hover:text-white transition-colors duration-150 min-h-[44px]"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Plain typographic availability & focus line */}
          <p className="text-[length:var(--text-sm)] text-zinc-400 leading-relaxed">
            {language === "es"
              ? `${personal.location} · Remoto global (UTC-5) · Español nativo, Inglés B1 · Next.js, Headless Commerce, IA y AWS`
              : `${personal.location} · Remote global (UTC-5) · Native Spanish, English B1 · Next.js, Headless Commerce, AI & AWS`}
          </p>
        </div>
      </div>
    </section>
  );
}

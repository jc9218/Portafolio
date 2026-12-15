"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Mail, Copy, Check, ArrowUpRight, Printer } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { useClipboard } from "@/hooks/useClipboard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function ContactSection() {
  const { language } = useLanguage();
  const { personal } = PORTFOLIO_DATA;
  const { copied: copiedEmail, error: copyError, copy: copyEmail } = useClipboard();

  const handleCopyEmail = () => {
    void copyEmail(personal.email);
  };

  const handlePrintCv = () => {
    window.print();
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="no-print scroll-mt-20 py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <SectionHeader
              headingId="contact-heading"
              title={language === "es" ? "Contacto" : "Get in touch"}
              description={
                language === "es"
                  ? "Si estás evaluando mi perfil para roles de Fullstack Developer o Technical Lead, puedes escribirme directamente por correo electrónico o conectar en mis perfiles profesionales."
                  : "If you are evaluating my profile for Fullstack Developer or Technical Lead positions, reach out directly via email or connect through my professional profiles."
              }
              className="max-w-2xl mb-6"
            />

            <p className="text-[length:var(--text-sm)] text-zinc-400 mb-7 tabular-nums">
              {language === "es"
                ? `${personal.email} · Respuesta en menos de 24h (UTC-5)`
                : `${personal.email} · Reply within 24h (UTC-5)`}
            </p>

            {/* Single Primary CTA + compact copy button */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-soft)] text-[var(--accent-contrast)] text-sm font-semibold transition-colors duration-150 shadow-sm min-h-[44px]"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{language === "es" ? "Escribir por correo" : "Send email"}</span>
                <ArrowUpRight className="w-4 h-4 opacity-80" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--surface-elevated)] hover:bg-[var(--surface)] border border-[var(--border-subtle)] text-[length:var(--text-sm)] text-zinc-300 hover:text-[var(--accent-soft)] transition-colors duration-150 cursor-pointer min-h-[44px]"
                aria-label={
                  language === "es"
                    ? "Copiar correo electrónico al portapapeles"
                    : "Copy email address to clipboard"
                }
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-[var(--accent-soft)]" aria-hidden="true" />
                    <span className="text-[var(--accent-soft)] font-medium">
                      {language === "es" ? "Copiado" : "Copied"}
                    </span>
                  </>
                ) : copyError ? (
                  <span className="text-amber-300">
                    {language === "es" ? "No se pudo copiar" : "Copy failed"}
                  </span>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                    <span>{language === "es" ? "Copiar correo" : "Copy email"}</span>
                  </>
                )}
              </button>

              <span role="status" aria-live="polite" className="sr-only">
                {copiedEmail
                  ? language === "es"
                    ? "Correo copiado al portapapeles"
                    : "Email copied to clipboard"
                  : copyError
                    ? language === "es"
                      ? "No se pudo copiar el correo"
                      : "Failed to copy email"
                    : ""}
              </span>
            </div>
          </div>

          {/* Direct Links Ledger */}
          <div className="lg:col-span-5 divide-y divide-zinc-800/80 border-t border-b border-zinc-800/80">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
              className="flex items-center justify-between gap-4 py-4 group text-[length:var(--text-body)] text-zinc-200 hover:text-white transition-colors duration-150"
            >
              <span className="flex items-center gap-3 font-medium">
                <LinkedinIcon className="w-4 h-4 text-zinc-400 group-hover:text-[var(--accent-soft)] transition-colors duration-150" />
                <span>LinkedIn</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors duration-150" aria-hidden="true" />
            </a>

            <a
              href={personal.github}
              target="_blank"
              rel="me noopener noreferrer"
              className="flex items-center justify-between gap-4 py-4 group text-[length:var(--text-body)] text-zinc-200 hover:text-white transition-colors duration-150"
            >
              <span className="flex items-center gap-3 font-medium">
                <GithubIcon className="w-4 h-4 text-zinc-400 group-hover:text-[var(--accent-soft)] transition-colors duration-150" />
                <span>GitHub</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors duration-150" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handlePrintCv}
              className="w-full flex items-center justify-between gap-4 py-4 group text-[length:var(--text-body)] text-zinc-200 hover:text-white transition-colors duration-150 cursor-pointer text-left"
            >
              <span className="flex items-center gap-3 font-medium">
                <Printer className="w-4 h-4 text-[var(--accent-soft)]" aria-hidden="true" />
                <span>{language === "es" ? "Guardar o imprimir CV" : "Save or print CV"}</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors duration-150" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Mail, Copy, Check, ArrowUpRight, Printer } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { useClipboard } from "@/hooks/useClipboard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { M3Button } from "@/components/ui/M3Button";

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
      className="no-print scroll-mt-20 py-14 sm:py-20"
    >
      <div className="hig-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <SectionHeader
              headingId="contact-heading"
              eyebrow={language === "es" ? "Contacto" : "Contact"}
              title={language === "es" ? "Hablemos sobre tu próximo proyecto" : "Get in touch"}
              description={
                language === "es"
                  ? "Si estás evaluando mi perfil para roles de Fullstack Developer o Technical Lead, puedes escribirme directamente por correo electrónico o conectar en mis perfiles profesionales."
                  : "If you are evaluating my profile for Fullstack Developer or Technical Lead positions, reach out directly via email or connect through my professional profiles."
              }
              className="max-w-2xl mb-5"
            />

            <p className="text-[length:var(--text-sm)] text-[var(--md-on-surface-variant)] mb-7 tabular-nums">
              {language === "es"
                ? `${personal.email} · Respuesta en menos de 24h (UTC-5)`
                : `${personal.email} · Reply within 24h (UTC-5)`}
            </p>

            {/* M3 Action Hierarchy: Filled + Tonal */}
            <div className="flex flex-wrap items-center gap-3">
              <M3Button variant="filled" href={`mailto:${personal.email}`}>
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{language === "es" ? "Escribir por correo" : "Send email"}</span>
                <ArrowUpRight className="w-4 h-4 opacity-80" aria-hidden="true" />
              </M3Button>

              <M3Button
                variant="tonal"
                onClick={handleCopyEmail}
                ariaLabel={
                  language === "es"
                    ? "Copiar correo electrónico al portapapeles"
                    : "Copy email address to clipboard"
                }
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>{language === "es" ? "Copiado" : "Copied"}</span>
                  </>
                ) : copyError ? (
                  <span className="text-[var(--md-error)]">
                    {language === "es" ? "No se pudo copiar" : "Copy failed"}
                  </span>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>{language === "es" ? "Copiar correo" : "Copy email"}</span>
                  </>
                )}
              </M3Button>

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

          {/* Apple Inset Grouped Action List inside M3 Tonal Card */}
          <div className="lg:col-span-5 m3-card-tonal overflow-hidden divide-y divide-[var(--md-outline-variant)]">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
              className="m3-state-layer flex items-center justify-between gap-4 px-6 min-h-[60px] group text-[length:var(--text-body)] text-[var(--md-on-surface)]"
            >
              <span className="flex items-center gap-3 font-medium">
                <LinkedinIcon className="w-4 h-4 text-[var(--md-on-surface-variant)] group-hover:text-[var(--md-primary)] transition-colors duration-150" />
                <span>LinkedIn</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-[var(--md-on-surface-variant)] group-hover:text-[var(--md-on-surface)] transition-colors duration-150" aria-hidden="true" />
            </a>

            <a
              href={personal.github}
              target="_blank"
              rel="me noopener noreferrer"
              className="m3-state-layer flex items-center justify-between gap-4 px-6 min-h-[60px] group text-[length:var(--text-body)] text-[var(--md-on-surface)]"
            >
              <span className="flex items-center gap-3 font-medium">
                <GithubIcon className="w-4 h-4 text-[var(--md-on-surface-variant)] group-hover:text-[var(--md-primary)] transition-colors duration-150" />
                <span>GitHub</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-[var(--md-on-surface-variant)] group-hover:text-[var(--md-on-surface)] transition-colors duration-150" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handlePrintCv}
              className="m3-state-layer w-full flex items-center justify-between gap-4 px-6 min-h-[60px] group text-[length:var(--text-body)] text-[var(--md-on-surface)] cursor-pointer text-left"
            >
              <span className="flex items-center gap-3 font-medium">
                <Printer className="w-4 h-4 text-[var(--md-primary)]" aria-hidden="true" />
                <span>{language === "es" ? "Guardar o imprimir CV" : "Save or print CV"}</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-[var(--md-on-surface-variant)] group-hover:text-[var(--md-on-surface)] transition-colors duration-150" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

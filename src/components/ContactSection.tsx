"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Printer,
  Clock,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { useClipboard } from "@/hooks/useClipboard";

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
      className="no-print scroll-mt-20 py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono text-emerald-500 uppercase tracking-wider mb-2">
              06 // {language === "es" ? "Contacto & Redes" : "Contact & Links"}
            </div>
            <h2
              id="contact-heading"
              className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-3"
            >
              {language === "es" ? "Contacto" : "Get in Touch"}
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              {language === "es"
                ? "Si estás evaluando mi perfil para roles de Fullstack Developer o Technical Lead, puedes escribirme directamente por correo electrónico o conectar a través de mis redes profesionales."
                : "If you are evaluating my profile for Fullstack Developer or Technical Lead positions, feel free to reach out directly via email or connect through my professional profiles."}
            </p>
          </div>

          {/* Quick Recruiter Bar */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-900/80 border border-zinc-800 text-xs font-mono text-zinc-300">
              <Clock className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span>{language === "es" ? "Respuesta < 24h • UTC-5" : "Reply < 24h • UTC-5"}</span>
            </span>
            <button
              type="button"
              onClick={handlePrintCv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-medium text-zinc-200 hover:text-white transition-colors cursor-pointer min-h-[44px]"
            >
              <Printer className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span>{language === "es" ? "Guardar / Imprimir CV" : "Save / Print CV"}</span>
            </button>
          </div>
        </div>

        {/* 3 Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {/* Email Card (Primary Contact Method) */}
          <div className="card-elevated p-5 sm:p-6 rounded-2xl border border-emerald-500/30 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-emerald-400">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25 text-emerald-300">
                  {language === "es" ? "Principal" : "Primary"}
                </span>
              </div>
              <h3 className="text-base font-semibold text-white mb-1">
                {language === "es" ? "Correo Electrónico" : "Direct Email"}
              </h3>
              <p className="text-xs text-zinc-400 font-mono mb-4 break-all">
                {personal.email}
              </p>
            </div>

            <div className="flex items-center gap-2 pt-4 border-t border-zinc-800/80">
              <a
                href={`mailto:${personal.email}`}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-semibold transition-colors min-h-[44px]"
              >
                <span>{language === "es" ? "Escribir" : "Send Email"}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700/60 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer min-h-[44px] min-w-[44px]"
                title={language === "es" ? "Copiar correo" : "Copy email"}
                aria-label={language === "es" ? "Copiar correo electrónico al portapapeles" : "Copy email address to clipboard"}
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-400">{language === "es" ? "Copiado" : "Copied"}</span>
                  </>
                ) : copyError ? (
                  <span className="text-amber-300">{language === "es" ? "Error" : "Failed"}</span>
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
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

          {/* LinkedIn Card */}
          <div className="card-elevated p-5 sm:p-6 rounded-2xl border border-zinc-800/90 hover:border-zinc-700/90 transition-colors flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-400">
                  {language === "es" ? "Red Profesional" : "Network"}
                </span>
              </div>
              <h3 className="text-base font-semibold text-white mb-1">
                LinkedIn
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                {language === "es"
                  ? "Trayectoria profesional completa, experiencia corporativa y red de contactos."
                  : "Comprehensive professional trajectory, corporate track, and career background."}
              </p>
            </div>

            <div className="pt-4 border-t border-zinc-800/80">
              <a
                href={personal.linkedin}
                target="_blank"
                rel="me noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700/80 text-zinc-200 hover:text-white text-xs font-medium transition-colors"
              >
                <span>{language === "es" ? "Ver Perfil en LinkedIn" : "View LinkedIn Profile"}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* GitHub Card */}
          <div className="card-elevated p-5 sm:p-6 rounded-2xl border border-zinc-800/90 hover:border-zinc-700/90 transition-colors flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-400">
                  {language === "es" ? "Código" : "Code"}
                </span>
              </div>
              <h3 className="text-base font-semibold text-white mb-1">
                GitHub
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                {language === "es"
                  ? "Repositorios de código, proyectos personales, experimentación y contribuciones técnicas."
                  : "Source code repositories, personal projects, experiments, and technical contributions."}
              </p>
            </div>

            <div className="pt-4 border-t border-zinc-800/80">
              <a
                href={personal.github}
                target="_blank"
                rel="me noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700/80 text-zinc-200 hover:text-white text-xs font-medium transition-colors"
              >
                <span>{language === "es" ? "Ver Perfil en GitHub" : "View GitHub Profile"}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

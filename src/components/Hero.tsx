"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  Copy,
  Check,
  Mail,
  MapPin,
  ArrowUpRight,
  Printer,
  Briefcase,
  Globe,
  Languages,
  Layers,
  Clock,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { TechIcon } from "@/components/TechIcon";
import { useClipboard } from "@/hooks/useClipboard";

export default function Hero() {
  const { language } = useLanguage();
  const { personal } = PORTFOLIO_DATA;
  const { copied, error: copyError, copy } = useClipboard();

  const handleCopyEmail = () => {
    void copy(personal.email);
  };

  const handlePrintCv = () => {
    window.print();
  };

  const quickBriefItems = [
    {
      icon: Briefcase,
      label: language === "es" ? "Experiencia" : "Seniority",
      value: language === "es" ? "10+ años (Senior / Lead)" : "10+ years (Senior / Lead)",
    },
    {
      icon: Globe,
      label: language === "es" ? "Modalidad" : "Work Mode",
      value: language === "es" ? "Remoto • Global" : "Remote • Global",
    },
    {
      icon: Clock,
      label: language === "es" ? "Zona Horaria" : "Timezone",
      value: "UTC-5 (EST / COT)",
    },
    {
      icon: Languages,
      label: language === "es" ? "Idiomas" : "Languages",
      value: language === "es" ? "ES Nativo • EN B1" : "ES Native • EN B1",
    },
    {
      icon: Layers,
      label: language === "es" ? "Especialidad" : "Core Focus",
      value: language === "es" ? "Next.js, Headless, IA & AWS" : "Next.js, Headless, AI & AWS",
    },
  ];

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-26 pb-14 md:pt-36 md:pb-20 border-b border-zinc-800/80"
    >
      {/* Subtle architectural grid & radial spotlight */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute inset-0 bg-grid-subtle [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[380px] rounded-full bg-emerald-500/[0.07] blur-[110px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Value Proposition & Primary Actions */}
          <div className="lg:col-span-7">
            {/* Neutral Status Badge & Location */}
            <div className="flex flex-wrap items-center gap-2.5 mb-5 sm:mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>
                  {language === "es"
                    ? "Fullstack & Tech Lead • Remoto / Global"
                    : "Fullstack & Tech Lead • Remote / Global"}
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400 font-mono">
                <MapPin className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                <span>{personal.location}</span>
              </span>
            </div>

            {/* Name */}
            <h1
              id="hero-heading"
              className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.08] mb-3 sm:mb-4"
            >
              {personal.name}
            </h1>

            {/* Role headline */}
            <h2 className="text-lg sm:text-2xl font-medium text-zinc-300 mb-5 sm:mb-6 tracking-tight">
              {language === "es" ? (
                <>
                  Desarrollador Full Stack <span className="text-emerald-500/70 font-normal">/</span> Líder Técnico
                </>
              ) : (
                <>
                  Fullstack Developer <span className="text-emerald-500/70 font-normal">/</span> Technical Lead
                </>
              )}
            </h2>

            {/* Bio Summary */}
            <p className="text-sm sm:text-base lg:text-[17px] text-zinc-400 leading-relaxed mb-6 sm:mb-7 max-w-2xl">
              {personal.summary[language]}
            </p>

            {/* Key tags */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-8">
              {[
                language === "es" ? "Arquitecturas Desacopladas" : "Decoupled Architectures",
                "Next.js App Router",
                "Ibexa DXP",
                "Commerce Layer",
                language === "es" ? "Arquitectura de Software & IA" : "Software Architecture & AI",
                "AWS & Vercel",
              ].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-900/90 border border-zinc-800 text-[11px] sm:text-xs font-mono text-zinc-300"
                >
                  <TechIcon name={tag} className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <span>{tag}</span>
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="no-print flex flex-wrap items-center gap-2.5 sm:gap-3">
              {/* Primary Action: Email */}
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm transition-colors shadow-sm w-full sm:w-auto min-h-[44px]"
              >
                <Mail className="w-4 h-4 text-zinc-950" aria-hidden="true" />
                <span>{language === "es" ? "Contactar por Correo" : "Contact via Email"}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
              </a>

              {/* Copy Email Button */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-mono transition-colors w-full sm:w-auto min-w-0 min-h-[44px] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-400 font-medium">
                      {language === "es" ? "Copiado" : "Copied"}
                    </span>
                  </>
                ) : copyError ? (
                  <span className="text-amber-300 font-medium">
                    {language === "es" ? "No se pudo copiar" : "Copy failed"}
                  </span>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
                    <span className="truncate">{personal.email}</span>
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

              {/* Save / Print CV Button */}
              <button
                type="button"
                onClick={handlePrintCv}
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-medium transition-colors w-full sm:w-auto min-h-[44px] cursor-pointer"
                title={language === "es" ? "Imprimir o guardar perfil como PDF" : "Print or save profile as PDF"}
              >
                <Printer className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                <span>{language === "es" ? "Guardar / Imprimir CV" : "Save / Print CV"}</span>
              </button>

              {/* Social Links */}
              <div className="flex items-center justify-center gap-2 w-full sm:w-auto pt-1 sm:pt-0">
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex-1 sm:flex-initial p-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-colors flex items-center justify-center"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={personal.github}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label="GitHub"
                  className="flex-1 sm:flex-initial p-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-colors flex items-center justify-center"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Recruiter Quick-Brief Card */}
          <aside
            aria-label={language === "es" ? "Resumen ejecutivo del perfil" : "Executive profile brief"}
            className="lg:col-span-5"
          >
            <div className="card-elevated rounded-2xl border border-zinc-800/90 p-5 sm:p-6">
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-zinc-800/80">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                  {language === "es" ? "Resumen Ejecutivo" : "Executive Brief"}
                </span>
                <span className="text-[11px] font-mono text-zinc-400 px-2 py-0.5 rounded bg-zinc-950/90 border border-zinc-800">
                  {language === "es" ? "Perfil Verificado" : "At a Glance"}
                </span>
              </div>

              <dl className="space-y-3">
                {quickBriefItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-3 py-1.5 border-b border-zinc-800/50 last:border-b-0"
                    >
                      <dt className="flex items-center gap-2 text-xs text-zinc-400 shrink-0">
                        <Icon className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
                        <span>{item.label}</span>
                      </dt>
                      <dd className="text-xs sm:text-[13px] font-medium text-zinc-100 text-right font-mono">
                        {item.value}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              <div className="no-print mt-5 pt-4 border-t border-zinc-800/80 grid grid-cols-2 gap-2.5">
                <a
                  href="#experience"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-medium text-zinc-200 hover:text-white transition-colors"
                >
                  <span>{language === "es" ? "Ver Trayectoria" : "View Experience"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-medium text-zinc-200 hover:text-white transition-colors"
                >
                  <span>{language === "es" ? "Proyectos" : "Projects"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}


"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { TechIcon, getTechIconKey } from "@/components/TechIcon";
import {
  Shapes,
  Type,
  Search,
  Cpu,
} from "lucide-react";

const FALLBACK_SITE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "Lucide React & Custom SVG": Shapes,
  "Geist Sans & Mono": Type,
  "Schema.org JSON-LD & SEO": Search,
};

export default function PortfolioTechStack() {
  const { language } = useLanguage();
  const { thisSiteTechStack } = PORTFOLIO_DATA;

  if (!thisSiteTechStack || thisSiteTechStack.length === 0) return null;

  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="scroll-mt-20 py-16 sm:py-20 border-b border-zinc-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <div className="text-xs font-mono text-emerald-500 uppercase tracking-wider mb-2">
            04 // {language === "es" ? "Arquitectura de este Sitio" : "Site Architecture"}
          </div>
          <h2
            id="tech-stack-heading"
            className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-3"
          >
            {language === "es" ? "Stack & Especificaciones del Sitio" : "Site Stack & Specifications"}
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            {language === "es"
              ? "Especificación técnica de las herramientas y servicios utilizados para construir y servir este portafolio."
              : "Technical specifications of the tooling and runtime infrastructure powering this portfolio website."}
          </p>
        </div>

        {/* Compact Tech Stack Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {thisSiteTechStack.map((tech) => {
            const techName = typeof tech.name === "string" ? tech.name : tech.name[language];
            const techKey = typeof tech.name === "string" ? tech.name : tech.name.en;
            const ExplicitLucideIcon = FALLBACK_SITE_ICONS[techKey];
            const hasTechIcon = !ExplicitLucideIcon && Boolean(getTechIconKey(techName));
            const IconComponent = ExplicitLucideIcon || Cpu;

            return (
              <div
                key={techKey}
                className="card-elevated p-3.5 sm:p-4 rounded-xl border border-zinc-800/90 hover:border-zinc-700/90 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 flex items-center justify-center">
                    {hasTechIcon ? (
                      <TechIcon name={techName} className="w-4 h-4 text-zinc-200" />
                    ) : (
                      <IconComponent className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                    )}
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-400">
                    {tech.badge}
                  </span>
                </div>

                <div className="mb-1">
                  <span className="text-[10px] uppercase tracking-wider font-mono text-zinc-500">
                    {tech.category[language]}
                  </span>
                  <h3 className="text-sm font-semibold text-white">
                    {techName}
                  </h3>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">
                  {tech.description[language]}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

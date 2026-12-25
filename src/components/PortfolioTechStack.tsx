"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { TechIcon, getTechIconKey } from "@/components/TechIcon";
import { Shapes, Type, Search, Cpu } from "lucide-react";
import { SectionHeader } from "./ui/SectionHeader";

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
      className="scroll-mt-20 py-14 sm:py-20"
    >
      <div className="hig-container">
        <SectionHeader
          headingId="tech-stack-heading"
          eyebrow={language === "es" ? "Arquitectura Web" : "Site Architecture"}
          title={language === "es" ? "Stack y especificaciones del sitio" : "Site stack & specifications"}
          description={
            language === "es"
              ? "Especificación técnica de las herramientas y servicios utilizados para construir y servir este portafolio."
              : "Technical specifications of the tooling and runtime infrastructure powering this portfolio website."
          }
          className="max-w-3xl mb-8"
        />

        {/* Grouped 2-column ledger inside M3 tonal card */}
        <dl className="m3-card-tonal overflow-hidden grid grid-cols-1 md:grid-cols-2">
          {thisSiteTechStack.map((tech, index) => {
            const techName = typeof tech.name === "string" ? tech.name : tech.name[language];
            const techKey = typeof tech.name === "string" ? tech.name : tech.name.en;
            const ExplicitLucideIcon = FALLBACK_SITE_ICONS[techKey];
            const hasTechIcon = !ExplicitLucideIcon && Boolean(getTechIconKey(techName));
            const IconComponent = ExplicitLucideIcon || Cpu;
            const isRightCol = index % 2 === 1;

            return (
              <div
                key={techKey}
                className={`p-5 sm:p-6 border-b border-[var(--md-outline-variant)] ${
                  isRightCol ? "md:border-l md:border-[var(--md-outline-variant)]" : ""
                }`}
              >
                <dt className="flex items-center justify-between gap-3 mb-2">
                  <span className="flex items-center gap-2.5 text-[length:var(--text-body)] font-semibold text-[var(--md-on-surface)]">
                    {hasTechIcon ? (
                      <TechIcon name={techName} className="w-4 h-4 text-[var(--md-on-surface-variant)] shrink-0" />
                    ) : (
                      <IconComponent className="w-4 h-4 text-[var(--md-primary)] shrink-0" aria-hidden="true" />
                    )}
                    <span>{techName}</span>
                  </span>
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[var(--md-surface-container-high)] text-[var(--md-on-surface-variant)] shrink-0">
                    {tech.category[language]}
                  </span>
                </dt>
                <dd className="text-[length:var(--text-sm)] text-[var(--md-on-surface-variant)] leading-relaxed max-w-[65ch]">
                  {tech.description[language]}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}

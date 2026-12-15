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
      className="scroll-mt-20 py-16 sm:py-24 border-b border-zinc-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="tech-stack-heading"
          title={language === "es" ? "Stack y especificaciones del sitio" : "Site stack & specifications"}
          description={
            language === "es"
              ? "Especificación técnica de las herramientas y servicios utilizados para construir y servir este portafolio."
              : "Technical specifications of the tooling and runtime infrastructure powering this portfolio website."
          }
          className="max-w-3xl mb-10 sm:mb-12"
        />

        {/* Architectural 2-column ledger separated by 1px borders */}
        <dl className="grid grid-cols-1 md:grid-cols-2 border-t border-zinc-800/80">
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
                className={`py-5 sm:py-6 border-b border-zinc-800/80 ${
                  isRightCol ? "md:pl-8 md:border-l md:border-zinc-800/80" : "md:pr-8"
                }`}
              >
                <dt className="flex items-center justify-between gap-3 mb-1.5">
                  <span className="flex items-center gap-2.5 text-[length:var(--text-body)] font-semibold text-white">
                    {hasTechIcon ? (
                      <TechIcon name={techName} className="w-4 h-4 text-zinc-300 shrink-0" />
                    ) : (
                      <IconComponent className="w-4 h-4 text-[var(--accent-soft)] shrink-0" aria-hidden="true" />
                    )}
                    <span>{techName}</span>
                  </span>
                  <span className="text-[length:var(--text-sm)] text-zinc-400 shrink-0">
                    {tech.category[language]}
                  </span>
                </dt>
                <dd className="text-[length:var(--text-sm)] text-zinc-400 leading-relaxed max-w-[65ch]">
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

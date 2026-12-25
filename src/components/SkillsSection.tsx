"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA, SkillIconName } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechIcon } from "@/components/TechIcon";
import {
  Code2,
  Server,
  ShoppingBag,
  Cloud,
  Database,
  Award,
  Bot,
  Check,
} from "lucide-react";

const SKILL_ICON_MAP: Record<SkillIconName, React.ComponentType<{ className?: string }>> = {
  Layout: Code2,
  Server,
  ShoppingBag,
  Cloud,
  Database,
  Award,
  Bot,
};

export default function SkillsSection() {
  const { language } = useLanguage();
  const { skillCategories } = PORTFOLIO_DATA;
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const getIcon = (iconName: SkillIconName) => {
    const Icon = SKILL_ICON_MAP[iconName];
    return <Icon className="w-4 h-4 text-[var(--md-primary)] shrink-0" aria-hidden="true" />;
  };

  const visibleCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.title.en === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 py-14 sm:py-20"
    >
      <div className="hig-container">
        <SectionHeader
          headingId="skills-heading"
          eyebrow={language === "es" ? "Capacidades" : "Capabilities"}
          title={language === "es" ? "Competencias técnicas" : "Core competencies"}
          description={
            language === "es"
              ? "Dominio integral del ciclo de vida de desarrollo de software empresarial, arquitecturas desacopladas y flujos de ingeniería asistidos por agentes."
              : "Comprehensive mastery across enterprise software lifecycles, decoupled architectures, and agentic engineering workflows."
          }
          className="max-w-3xl mb-8"
        />

        {/* M3 Filter Chips */}
        <div
          role="tablist"
          aria-label={language === "es" ? "Filtrar competencias por área" : "Filter competencies by domain"}
          className="no-print flex flex-wrap items-center gap-2 mb-6"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            aria-controls="skills-tabpanel"
            onClick={() => setSelectedCategory("all")}
            className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-[var(--md-shape-sm)] text-xs font-semibold transition-[background-color,color,border-color] duration-200 ease-[var(--md-ease-emphasized)] cursor-pointer ${
              selectedCategory === "all"
                ? "bg-[var(--md-secondary-container)] text-[var(--md-on-secondary-container)] border border-transparent"
                : "bg-transparent text-[var(--md-on-surface-variant)] border border-[var(--md-outline)] hover:text-[var(--md-on-surface)] hover:bg-[var(--md-surface-container-high)]/60"
            }`}
          >
            {selectedCategory === "all" && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
            <span>{language === "es" ? "Todas" : "All"} ({skillCategories.length})</span>
          </button>

          {skillCategories.map((cat) => {
            const active = selectedCategory === cat.title.en;
            return (
              <button
                key={cat.title.en}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="skills-tabpanel"
                onClick={() => setSelectedCategory(cat.title.en)}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-[var(--md-shape-sm)] text-xs font-semibold transition-[background-color,color,border-color] duration-200 ease-[var(--md-ease-emphasized)] cursor-pointer ${
                  active
                    ? "bg-[var(--md-secondary-container)] text-[var(--md-on-secondary-container)] border border-transparent"
                    : "bg-transparent text-[var(--md-on-surface-variant)] border border-[var(--md-outline)] hover:text-[var(--md-on-surface)] hover:bg-[var(--md-surface-container-high)]/60"
                }`}
              >
                {active && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                <span>{cat.title[language]}</span>
              </button>
            );
          })}
        </div>

        {/* Apple Inset Grouped List inside M3 Surface Container Low */}
        <div
          id="skills-tabpanel"
          role="tabpanel"
          className="m3-card-tonal overflow-hidden divide-y divide-[var(--md-outline-variant)]"
        >
          {visibleCategories.map((category) => (
            <div
              key={category.title.en}
              className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center"
            >
              <div className="lg:col-span-4 flex items-center justify-between gap-3">
                <h3 className="flex items-center gap-2.5 text-[length:var(--text-body)] font-semibold text-[var(--md-on-surface)]">
                  {getIcon(category.iconName)}
                  <span>{category.title[language]}</span>
                </h3>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[var(--md-surface-container-high)] text-[var(--md-on-surface-variant)] tabular-nums">
                  {category.skills.length}
                </span>
              </div>

              <ul className="lg:col-span-8 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[var(--md-shape-sm)] bg-[var(--md-surface-container-lowest)] border border-[var(--md-outline-variant)] text-xs text-[var(--md-on-surface-variant)]"
                  >
                    <TechIcon name={skill} className="w-3.5 h-3.5 text-[var(--md-on-surface-variant)] shrink-0" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

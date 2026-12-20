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
    return <Icon className="w-4 h-4 text-[var(--accent-soft)] shrink-0" aria-hidden="true" />;
  };

  const visibleCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.title.en === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 py-16 sm:py-24 border-b border-zinc-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="skills-heading"
          title={language === "es" ? "Competencias técnicas" : "Core competencies"}
          description={
            language === "es"
              ? "Dominio integral del ciclo de vida de desarrollo de software empresarial, arquitecturas desacopladas y flujos de ingeniería asistidos por agentes."
              : "Comprehensive mastery across enterprise software lifecycles, decoupled architectures, and agentic engineering workflows."
          }
          className="max-w-3xl mb-8 sm:mb-10"
        />

        {/* Connected underline tablist (scrolls cleanly on mobile, fits without clipping on desktop) */}
        <div
          role="tablist"
          aria-label={language === "es" ? "Filtrar competencias por área" : "Filter competencies by domain"}
          className="no-print no-scrollbar flex items-center gap-5 lg:flex-wrap lg:overflow-visible overflow-x-auto border-b border-zinc-800/80 mb-8 pb-px"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            aria-controls="skills-tabpanel"
            onClick={() => setSelectedCategory("all")}
            className={`relative whitespace-nowrap py-3 text-[length:var(--text-sm)] font-medium transition-colors duration-150 cursor-pointer shrink-0 ${
              selectedCategory === "all"
                ? "text-[var(--accent-soft)]"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {language === "es" ? "Todas" : "All"} ({skillCategories.length})
            {selectedCategory === "all" && (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--accent-soft)]"
              />
            )}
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
                className={`relative whitespace-nowrap py-3 text-[length:var(--text-sm)] font-medium transition-colors duration-150 cursor-pointer shrink-0 ${
                  active
                    ? "text-[var(--accent-soft)]"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {cat.title[language]}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--accent-soft)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* 1px-divided editorial directory */}
        <div id="skills-tabpanel" role="tabpanel" className="divide-y divide-zinc-800/80">
          {visibleCategories.map((category) => (
            <div
              key={category.title.en}
              className="py-6 sm:py-7 first:pt-2 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-baseline"
            >
              <div className="lg:col-span-4 flex items-center justify-between gap-3">
                <h3 className="flex items-center gap-2.5 text-[length:var(--text-body)] font-semibold text-white">
                  {getIcon(category.iconName)}
                  <span>{category.title[language]}</span>
                </h3>
                <span className="text-[length:var(--text-sm)] text-zinc-400 tabular-nums">
                  {category.skills.length}
                </span>
              </div>

              <ul className="lg:col-span-8 flex flex-wrap gap-x-5 gap-y-2.5">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex items-center gap-2 text-[length:var(--text-body)] text-zinc-300"
                  >
                    <TechIcon name={skill} className="w-4 h-4 text-zinc-400 shrink-0" />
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

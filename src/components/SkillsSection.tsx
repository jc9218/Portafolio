"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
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

export default function SkillsSection() {
  const { language } = useLanguage();
  const { skillCategories } = PORTFOLIO_DATA;
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const getIcon = (iconName: string) => {
    const iconClass = "w-4 h-4 text-emerald-400";
    switch (iconName) {
      case "Layout":
        return <Code2 className={iconClass} aria-hidden="true" />;
      case "Server":
        return <Server className={iconClass} aria-hidden="true" />;
      case "ShoppingBag":
        return <ShoppingBag className={iconClass} aria-hidden="true" />;
      case "Cloud":
        return <Cloud className={iconClass} aria-hidden="true" />;
      case "Database":
        return <Database className={iconClass} aria-hidden="true" />;
      case "Award":
        return <Award className={iconClass} aria-hidden="true" />;
      case "Bot":
        return <Bot className={iconClass} aria-hidden="true" />;
      default:
        return <Code2 className={iconClass} aria-hidden="true" />;
    }
  };

  const visibleCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.title.en === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 py-16 sm:py-20 border-b border-zinc-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <div className="text-xs font-mono text-emerald-500 uppercase tracking-wider mb-2">
            03 // {language === "es" ? "Stack & Competencias" : "Stack & Competencies"}
          </div>
          <h2
            id="skills-heading"
            className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-3"
          >
            {language === "es" ? "Competencias Técnicas" : "Core Competencies"}
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            {language === "es"
              ? "Dominio integral del ciclo de vida de desarrollo de software empresarial, arquitecturas desacopladas y flujos de ingeniería asistidos por agentes."
              : "Comprehensive mastery across enterprise software lifecycles, decoupled architectures, and agentic engineering workflows."}
          </p>
        </div>

        {/* Interactive Category Filter Pills */}
        <div
          role="group"
          aria-label={language === "es" ? "Filtrar competencias por área" : "Filter competencies by domain"}
          className="no-print flex flex-wrap gap-2 mb-7 sm:mb-9"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            aria-pressed={selectedCategory === "all"}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer border ${
              selectedCategory === "all"
                ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300 font-medium"
                : "bg-zinc-900/70 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
            }`}
          >
            {language === "es" ? "Todas" : "All"} ({skillCategories.length})
          </button>
          {skillCategories.map((cat) => {
            const active = selectedCategory === cat.title.en;
            return (
              <button
                key={cat.title.en}
                type="button"
                onClick={() => setSelectedCategory(cat.title.en)}
                aria-pressed={active}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer border ${
                  active
                    ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300 font-medium"
                    : "bg-zinc-900/70 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
                }`}
              >
                {cat.title[language]}
              </button>
            );
          })}
        </div>

        {/* Categories Grid */}
        <div
          className={`grid gap-4 sm:gap-5 ${
            selectedCategory === "all"
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1 max-w-3xl"
          }`}
        >
          {visibleCategories.map((category, index) => {
            const isOrphanLast =
              selectedCategory === "all" &&
              index === visibleCategories.length - 1 &&
              visibleCategories.length % 3 === 1;
            return (
              <div
                key={category.title.en}
                className={`card-elevated p-4 sm:p-5 rounded-2xl border border-zinc-800/90 hover:border-zinc-700/90 transition-colors${
                  isOrphanLast ? " md:col-span-2 lg:col-span-3" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2.5 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800">
                      {getIcon(category.iconName)}
                    </div>
                    <h3 className="text-sm font-semibold text-white">
                      {category.title[language]}
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500 tabular-nums">
                    {category.skills.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-950/90 border border-zinc-800/90 text-[11px] sm:text-xs font-mono text-zinc-300 hover:border-emerald-500/35 transition-colors"
                    >
                      <TechIcon name={skill} className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


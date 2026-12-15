"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionHeader } from "./ui/SectionHeader";

export default function EducationSection() {
  const { language } = useLanguage();
  const { education, languages } = PORTFOLIO_DATA;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-20 py-16 sm:py-24 border-b border-zinc-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="education-heading"
          title={language === "es" ? "Educación e idiomas" : "Education & languages"}
          className="max-w-3xl mb-10 sm:mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 border-t border-zinc-800/80 pt-8 sm:pt-10 items-start">
          {/* Education Block */}
          <div className="lg:col-span-6">
            <h3 className="text-[length:var(--text-body)] font-bold text-white mb-1">
              {education.degree[language]}
            </h3>
            <p className="text-[length:var(--text-body)] font-medium text-[var(--accent-soft)] mb-2">
              {education.institution}
            </p>
            <p className="text-[length:var(--text-sm)] text-zinc-400 tabular-nums mb-4">
              {education.year} · {education.location}
            </p>
            <p className="text-[length:var(--text-body)] text-zinc-300 leading-relaxed max-w-[65ch]">
              {language === "es"
                ? "Formación rigurosa en fundamentos de ciencias de la computación, arquitectura de software, modelado de sistemas distribuidos y optimización de bases de datos."
                : "Rigorous training in computer science foundations, software architecture, distributed system modeling, and database optimization."}
            </p>
          </div>

          {/* Languages Block */}
          <div className="lg:col-span-6 divide-y divide-zinc-800/80">
            {languages.map((lang) => (
              <div key={lang.name.en} className="py-5 first:pt-0 last:pb-0">
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <h3 className="text-[length:var(--text-body)] font-semibold text-white">
                    {lang.name[language]}
                  </h3>
                  <span className="text-[length:var(--text-sm)] font-medium text-[var(--accent-soft)]">
                    {lang.level[language]}
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="h-1.5 w-full rounded-full bg-zinc-900 overflow-hidden mb-2.5"
                >
                  <div
                    className="h-full rounded-full bg-[var(--accent)]"
                    style={{ width: `${lang.proficiencyPercent}%` }}
                  />
                </div>
                <p className="text-[length:var(--text-body)] text-zinc-400 leading-relaxed max-w-[65ch]">
                  {lang.detail[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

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
      className="scroll-mt-20 py-14 sm:py-20"
    >
      <div className="hig-container">
        <SectionHeader
          headingId="education-heading"
          eyebrow={language === "es" ? "Formación" : "Background"}
          title={language === "es" ? "Educación e idiomas" : "Education & languages"}
          className="max-w-3xl mb-8"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Education Card */}
          <div className="m3-card-tonal p-6 sm:p-8 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--md-primary)]">
                {language === "es" ? "Grado Universitario" : "University Degree"}
              </p>
              <h3 className="text-xl font-bold text-[var(--md-on-surface)] tracking-tight">
                {education.degree[language]}
              </h3>
              <p className="text-[length:var(--text-body)] font-medium text-[var(--md-primary)]">
                {education.institution}
              </p>
              <p className="text-[length:var(--text-sm)] text-[var(--md-on-surface-variant)] tabular-nums">
                {education.year} · {education.location}
              </p>
            </div>
            <p className="text-[length:var(--text-sm)] text-[var(--md-on-surface-variant)] leading-relaxed max-w-[65ch]">
              {language === "es"
                ? "Formación rigurosa en fundamentos de ciencias de la computación, arquitectura de software, modelado de sistemas distribuidos y optimización de bases de datos."
                : "Rigorous training in computer science foundations, software architecture, distributed system modeling, and database optimization."}
            </p>
          </div>

          {/* Languages Card (M3 Linear Progress Indicators) */}
          <div className="m3-card-tonal p-6 sm:p-8 divide-y divide-[var(--md-outline-variant)]">
            {languages.map((lang) => (
              <div key={lang.name.en} className="py-5 first:pt-0 last:pb-0 space-y-2.5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[length:var(--text-body)] font-semibold text-[var(--md-on-surface)]">
                    {lang.name[language]}
                  </h3>
                  <span className="text-xs font-semibold text-[var(--md-primary)]">
                    {lang.level[language]}
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label={lang.name[language]}
                  aria-valuenow={lang.proficiencyPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-2 w-full rounded-full bg-[var(--md-surface-container-highest)] overflow-hidden"
                >
                  <div
                    className="h-full rounded-full bg-[var(--md-primary)] transition-[width] duration-300 ease-[var(--md-ease-emphasized)]"
                    style={{ width: `${lang.proficiencyPercent}%` }}
                  />
                </div>
                <p className="text-[length:var(--text-sm)] text-[var(--md-on-surface-variant)] leading-relaxed max-w-[65ch]">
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

"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { MapPin, GraduationCap, Languages, Globe } from "lucide-react";

export default function EducationSection() {
  const { language } = useLanguage();
  const { education, languages } = PORTFOLIO_DATA;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-20 py-16 sm:py-20 border-b border-zinc-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <div className="text-xs font-mono text-emerald-500 uppercase tracking-wider mb-2">
            05 // {language === "es" ? "Formación & Comunicación" : "Education & Languages"}
          </div>
          <h2
            id="education-heading"
            className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-3"
          >
            {language === "es" ? "Educación & Idiomas" : "Education & Languages"}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 items-start">
          {/* Education Card */}
          <div className="card-elevated p-5 sm:p-6 rounded-2xl border border-zinc-800/90">
            <div className="flex items-center justify-between gap-4 mb-4">
              <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-emerald-400">
                {education.year}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-mono">
                <MapPin className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
                <span>{education.location}</span>
              </div>
            </div>

            <div className="flex items-start gap-3.5 mb-4">
              <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 text-emerald-400 flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
                  {education.degree[language]}
                </h3>
                <p className="text-zinc-300 font-medium text-sm">
                  {education.institution}
                </p>
              </div>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed">
              {language === "es"
                ? "Formación rigurosa en fundamentos de ciencias de la computación, arquitectura de software, modelado de sistemas distribuidos y optimización de bases de datos."
                : "Rigorous training in computer science foundations, software architecture, distributed system modeling, and database optimization."}
            </p>
          </div>

          {/* Languages Card */}
          <div className="space-y-4">
            {languages.map((lang, idx) => {
              return (
                <div
                  key={lang.name.en}
                  className="card-elevated p-5 rounded-2xl border border-zinc-800/90"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2.5 mb-2.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 text-emerald-400 flex items-center justify-center shrink-0">
                        {idx === 0 ? (
                          <Languages className="w-4.5 h-4.5" aria-hidden="true" />
                        ) : (
                          <Globe className="w-4.5 h-4.5" aria-hidden="true" />
                        )}
                      </div>
                      <h3 className="text-base font-semibold text-white">
                        {lang.name[language]}
                      </h3>
                    </div>
                    <span className="text-xs font-mono px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800 text-emerald-300">
                      {lang.level[language]}
                    </span>
                  </div>
                  <div className="pl-0 sm:pl-12">
                    <div
                      aria-hidden="true"
                      className="h-1.5 w-full rounded-full bg-zinc-950 border border-zinc-800/80 overflow-hidden mb-2.5"
                    >
                      <div
                        className="h-full rounded-full bg-emerald-500/80"
                        style={{ width: `${lang.proficiencyPercent}%` }}
                      />
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {lang.detail[language]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

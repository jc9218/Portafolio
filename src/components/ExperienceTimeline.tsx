"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ExperienceCard } from "./experience/ExperienceCard";
import { SectionHeader } from "./ui/SectionHeader";

/**
 * Single Responsibility Principle (SRP):
 * Orchestrates the "Professional Experience" section layout and delegates
 * individual milestone presentation to the modular ExperienceCard component.
 */
export default function ExperienceTimeline() {
  const { language } = useLanguage();
  const { experiences } = PORTFOLIO_DATA;

  if (!experiences || experiences.length === 0) return null;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 py-16 sm:py-24 border-b border-zinc-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="experience-heading"
          title={language === "es" ? "Experiencia profesional" : "Professional experience"}
          description={
            language === "es"
              ? "Más de una década liderando el diseño y desarrollo de arquitecturas de software empresarial y guiando equipos de ingeniería."
              : "Over a decade leading the design and development of enterprise software architectures and engineering teams."
          }
        />

        <div className="divide-y divide-zinc-800/80 border-t border-zinc-800/80">
          {experiences.map((exp, index) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              language={language}
              defaultExpanded={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

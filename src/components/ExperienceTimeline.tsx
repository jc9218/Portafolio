"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ExperienceCard } from "./experience/ExperienceCard";
import { SectionHeader } from "./ui/SectionHeader";

/**
 * Single Responsibility Principle (SRP):
 * Orchestrates the "Professional Track" section layout and renders the timeline rail
 * by delegating individual milestone presentation to the modular ExperienceCard component.
 */
export default function ExperienceTimeline() {
  const { language } = useLanguage();
  const { experiences } = PORTFOLIO_DATA;

  if (!experiences || experiences.length === 0) return null;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 py-16 sm:py-20 border-b border-zinc-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker={`01 // ${language === "es" ? "Trayectoria Profesional" : "Professional Track"}`}
          headingId="experience-heading"
          title={language === "es" ? "Experiencia Profesional" : "Professional Experience"}
          description={
            language === "es"
              ? "Más de una década liderando el diseño y desarrollo de arquitecturas de software empresarial y guiando equipos de ingeniería."
              : "Over a decade leading the design and development of enterprise software architectures and engineering teams."
          }
        />

        {/* Timeline Container */}
        <div className="relative border-l border-zinc-800 ml-2.5 sm:ml-4 space-y-8 sm:space-y-10">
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

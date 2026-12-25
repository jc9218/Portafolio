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
      className="scroll-mt-20 py-14 sm:py-20"
    >
      <div className="hig-container">
        <SectionHeader
          headingId="experience-heading"
          eyebrow={language === "es" ? "Trayectoria" : "Career"}
          title={language === "es" ? "Experiencia profesional" : "Professional experience"}
          description={
            language === "es"
              ? "Más de una década liderando el diseño y desarrollo de arquitecturas de software empresarial y guiando equipos de ingeniería."
              : "Over a decade leading the design and development of enterprise software architectures and engineering teams."
          }
        />

        <div className="space-y-6">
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

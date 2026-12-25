"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ProjectCard } from "./projects/ProjectCard";
import { SectionHeader } from "./ui/SectionHeader";

/**
 * Single Responsibility Principle (SRP):
 * Orchestrates the "Featured Projects" section layout and renders the list of
 * personal projects separated by clean 1px editorial dividers.
 */
export default function FeaturedProjects() {
  const { language } = useLanguage();
  const { personalProjects } = PORTFOLIO_DATA;

  if (!personalProjects || personalProjects.length === 0) return null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 py-14 sm:py-20"
    >
      <div className="hig-container">
        <SectionHeader
          headingId="projects-heading"
          eyebrow={language === "es" ? "Ingeniería Independiente" : "Independent Engineering"}
          title={language === "es" ? "Proyectos personales" : "Personal projects"}
          description={
            language === "es"
              ? "Desarrollo independiente de sistemas complejos integrando modelos matemáticos de rendimiento, procesamiento de telemetría y arquitecturas modernas."
              : "Independent engineering of complex systems integrating physiological performance models, telemetry streaming, and modern web architectures."
          }
        />

        <div className="space-y-6">
          {personalProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              language={language}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

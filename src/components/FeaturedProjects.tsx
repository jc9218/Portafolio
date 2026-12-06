"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ProjectCard } from "./projects/ProjectCard";
import { SectionHeader } from "./ui/SectionHeader";

/**
 * Single Responsibility Principle (SRP):
 * Orchestrates the "Featured Projects" section layout and renders the list of
 * personal projects by delegating presentation to the modular ProjectCard component.
 */
export default function FeaturedProjects() {
  const { language } = useLanguage();
  const { personalProjects } = PORTFOLIO_DATA;

  if (!personalProjects || personalProjects.length === 0) return null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 py-16 sm:py-20 border-b border-zinc-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker={`02 // ${language === "es" ? "Proyectos Destacados" : "Featured Projects"}`}
          headingId="projects-heading"
          title={language === "es" ? "Proyectos Personales" : "Personal Projects"}
          description={
            language === "es"
              ? "Desarrollo independiente de sistemas complejos integrando modelos matemáticos de rendimiento, procesamiento de telemetría y arquitecturas modernas."
              : "Independent engineering of complex systems integrating physiological performance models, telemetry streaming, and modern web architectures."
          }
        />

        {/* Projects Showcase List */}
        <div className="space-y-8 sm:space-y-10">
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

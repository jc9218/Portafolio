import React from "react";
import { ProjectCardProps } from "./types";
import { ProjectActions } from "./ProjectActions";
import { ProjectFeatures } from "./ProjectFeatures";
import { ProjectTechStack } from "./ProjectTechStack";
import { ProjectPreview } from "./previews/registry";

/**
 * Single Responsibility Principle (SRP) & Interface Segregation Principle (ISP):
 * Encapsulates the presentation structure of an individual personal project showcase
 * with alternating asymmetric splits and zero decorative badge clutter.
 */
export function ProjectCard({ project, language, reversed = false }: ProjectCardProps) {
  return (
    <article
      className="py-12 sm:py-16 first:pt-10 last:pb-2"
      aria-labelledby={`project-title-${project.id}`}
    >
      {/* Header row: Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h3
            id={`project-title-${project.id}`}
            className="text-[length:var(--text-heading)] font-bold text-white tracking-[-0.025em] leading-[1.15]"
          >
            {project.name}
          </h3>
          <p className="text-[length:var(--text-body)] text-zinc-300 font-medium max-w-[65ch] mt-2">
            {project.tagline[language]}
          </p>
        </div>

        <ProjectActions
          githubUrl={project.githubUrl}
          liveUrl={project.liveUrl}
          isPrivateRepo={project.isPrivateRepo}
          language={language}
        />
      </div>

      {/* Alternating 12-column split: Narrative & Domain Visual */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-8">
        <div
          className={`lg:col-span-7 space-y-4 text-[length:var(--text-body)] text-zinc-400 leading-relaxed max-w-[65ch] ${
            reversed ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <p className="text-zinc-300">{project.utility[language]}</p>
          <p>{project.description[language]}</p>
        </div>

        <div className={`lg:col-span-5 ${reversed ? "lg:order-1" : "lg:order-2"}`}>
          <ProjectPreview projectId={project.id} language={language} />
        </div>
      </div>

      <ProjectFeatures
        features={project.features[language]}
        language={language}
      />

      <ProjectTechStack technologies={project.technologies} />
    </article>
  );
}

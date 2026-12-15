import React from "react";
import { ProjectCardProps } from "./types";
import { ProjectActions } from "./ProjectActions";
import { ProjectFeatures } from "./ProjectFeatures";
import { ProjectTechStack } from "./ProjectTechStack";

/**
 * Single Responsibility Principle (SRP) & Interface Segregation Principle (ISP):
 * Encapsulates the presentation structure of an individual personal project showcase
 * with a clean editorial layout and zero mocked telemetry clutter.
 */
export function ProjectCard({ project, language }: ProjectCardProps) {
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

      {/* Narrative */}
      <div className="space-y-4 text-[length:var(--text-body)] text-zinc-400 leading-relaxed max-w-[65ch] mb-8">
        <p className="text-zinc-300">{project.utility[language]}</p>
        <p>{project.description[language]}</p>
      </div>

      <ProjectFeatures
        features={project.features[language]}
        language={language}
      />

      <ProjectTechStack technologies={project.technologies} />
    </article>
  );
}

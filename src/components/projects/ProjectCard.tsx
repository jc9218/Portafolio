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
      className="m3-card-tonal p-6 sm:p-8 lg:p-10 space-y-6"
      aria-labelledby={`project-title-${project.id}`}
    >
      {/* Header row: Badge, Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-2.5">
          {project.badge && (
            <span className="inline-flex px-3 py-1 rounded-full text-xs font-medium bg-[var(--md-secondary-container)] text-[var(--md-on-secondary-container)]">
              {project.badge[language]}
            </span>
          )}
          <h3
            id={`project-title-${project.id}`}
            className="text-[length:var(--text-heading)] font-bold text-[var(--md-on-surface)] tracking-[-0.025em] leading-[1.15]"
          >
            {project.name}
          </h3>
          <p className="text-[length:var(--text-body)] text-[var(--md-on-surface-variant)] font-medium max-w-[65ch]">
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
      <div className="space-y-3 text-[length:var(--text-body)] text-[var(--md-on-surface-variant)] leading-relaxed max-w-[65ch]">
        <p className="text-[var(--md-on-surface)]/90">{project.utility[language]}</p>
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

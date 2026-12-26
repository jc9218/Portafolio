import React from "react";
import { TechBadge } from "@/components/ui/TechBadge";
import { ProjectExperienceItemProps } from "./types";

/**
 * Single Responsibility Principle (SRP):
 * Renders an enterprise client project or architectural deliverable within a career role
 * using clean whitespace, 1px dividers, and consistent body typography.
 */
export function ProjectExperienceItem({ project, language }: ProjectExperienceItemProps) {
  return (
    <div className="m3-subcard-tonal p-5 space-y-3.5">
      <div>
        <h4 className="text-[length:var(--text-body)] font-semibold text-[var(--md-on-surface)]">
          {project.title[language]}
        </h4>
        <p className="text-[length:var(--text-sm)] text-[var(--md-on-surface-variant)] mt-0.5">
          {project.subtitle[language]}
        </p>
      </div>

      <p className="text-[length:var(--text-sm)] text-[var(--md-on-surface-variant)] leading-relaxed max-w-[65ch]">
        {project.description[language]}
      </p>

      {/* Bullet highlights */}
      <ul className="space-y-2 max-w-[65ch]">
        {project.highlights[language].map((highlight, hIdx) => (
          <li
            key={hIdx}
            className="flex items-start gap-2.5 text-[length:var(--text-sm)] text-[var(--md-on-surface)]/90 leading-relaxed"
          >
            <span
              aria-hidden="true"
              className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--md-primary)] shrink-0"
            />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      {/* M3 compact assist chips */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        {project.technologies.map((tech) => (
          <TechBadge key={tech} name={tech} />
        ))}
      </div>
    </div>
  );
}

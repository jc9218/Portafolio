import React from "react";
import { TechIcon } from "@/components/TechIcon";
import { ProjectExperienceItemProps } from "./types";

/**
 * Single Responsibility Principle (SRP):
 * Renders an enterprise client project or architectural deliverable within a career role
 * using clean whitespace, 1px dividers, and consistent body typography.
 */
export function ProjectExperienceItem({ project, language }: ProjectExperienceItemProps) {
  return (
    <div className="py-6 first:pt-2 last:pb-0">
      <div className="mb-3">
        <h4 className="text-[length:var(--text-body)] font-semibold text-zinc-100">
          {project.title[language]}
        </h4>
        <p className="text-[length:var(--text-sm)] text-zinc-400 mt-0.5">
          {project.subtitle[language]}
        </p>
      </div>

      <p className="text-[length:var(--text-body)] text-zinc-300 leading-relaxed max-w-[65ch] mb-4">
        {project.description[language]}
      </p>

      {/* Bullet highlights at consistent body scale */}
      <ul className="space-y-2 mb-4 max-w-[65ch]">
        {project.highlights[language].map((highlight, hIdx) => (
          <li
            key={hIdx}
            className="flex items-start gap-2.5 text-[length:var(--text-body)] text-zinc-300 leading-relaxed"
          >
            <span
              aria-hidden="true"
              className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--accent-soft)] shrink-0"
            />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      {/* Plain typographic technology list with monochrome brand icons */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[length:var(--text-sm)] text-zinc-400">
        {project.technologies.map((tech) => (
          <span key={tech} className="inline-flex items-center gap-1.5">
            <TechIcon name={tech} className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
            <span>{tech}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

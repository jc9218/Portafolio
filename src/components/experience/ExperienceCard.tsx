"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { ExperienceCardProps } from "./types";
import { ProjectExperienceItem } from "./ProjectExperienceItem";

/**
 * Single Responsibility Principle (SRP) & Interface Segregation Principle (ISP):
 * Renders an individual career milestone in an asymmetric 2-column editorial split,
 * eliminating nested card cages and duplicate stack pill rows.
 */
export function ExperienceCard({
  experience,
  language,
  defaultExpanded = false,
}: ExperienceCardProps) {
  const [projectsExpanded, setProjectsExpanded] = useState(defaultExpanded);

  const locationText =
    typeof experience.location === "string"
      ? experience.location
      : experience.location[language];

  const projectCount = experience.projects.length;

  return (
    <article className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
      {/* Left Column: Organization, Role, Period & Location */}
      <div className="lg:col-span-4 lg:sticky lg:top-24">
        <h3 className="text-[length:var(--text-body)] font-bold text-white mb-1">
          {experience.company}
        </h3>
        <p className="text-[length:var(--text-body)] font-medium text-[var(--accent-soft)] mb-2">
          {experience.role[language]}
        </p>
        <p className="text-[length:var(--text-sm)] text-zinc-400 tabular-nums">
          {experience.period[language]} · {locationText}
        </p>
      </div>

      {/* Right Column: Summary & Deliverables */}
      <div className="lg:col-span-8">
        <p className="text-[length:var(--text-body)] text-zinc-300 leading-relaxed max-w-[65ch] mb-6">
          {experience.summary[language]}
        </p>

        {projectCount > 0 && (
          <div>
            {!defaultExpanded && (
              <button
                type="button"
                onClick={() => setProjectsExpanded((prev) => !prev)}
                aria-expanded={projectsExpanded}
                className="no-print inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--surface-elevated)] hover:bg-[var(--surface)] border border-[var(--border-subtle)] text-[length:var(--text-sm)] font-medium text-zinc-200 hover:text-[var(--accent-soft)] transition-colors duration-150 cursor-pointer min-h-[44px]"
              >
                <span>
                  {language === "es"
                    ? `${projectsExpanded ? "Ocultar" : "Ver"} ${projectCount} ${projectCount === 1 ? "proyecto clave" : "proyectos clave"}`
                    : `${projectsExpanded ? "Hide" : "View"} ${projectCount} key ${projectCount === 1 ? "project" : "projects"}`}
                </span>
                {projectsExpanded ? (
                  <ChevronUp className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                )}
              </button>
            )}

            <div
              className={`divide-y divide-zinc-800/70 ${!defaultExpanded ? "mt-6" : ""} ${
                projectsExpanded ? "block" : "hidden print:block"
              }`}
            >
              {experience.projects.map((project) => (
                <ProjectExperienceItem
                  key={project.id}
                  project={project}
                  language={language}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

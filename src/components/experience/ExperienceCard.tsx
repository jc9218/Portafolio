"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { ExperienceCardProps } from "./types";
import { ProjectExperienceItem } from "./ProjectExperienceItem";
import { M3Button } from "@/components/ui/M3Button";

/**
 * Single Responsibility Principle (SRP) & Interface Segregation Principle (ISP):
 * Renders an individual career milestone in an Apple Sticky Split-View inside an
 * M3 tonal card with concentric nested deliverables.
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
  const projectsPanelId = `experience-projects-${experience.id}`;

  return (
    <article className="m3-card-tonal p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
      {/* Left Column: Organization, Role, Period & Location */}
      <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-1.5">
        {experience.isCurrent && (
          <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] mb-1">
            {language === "es" ? "Actual" : "Current"}
          </span>
        )}
        <h3 className="text-lg font-bold text-[var(--md-on-surface)] tracking-tight">
          {experience.company}
        </h3>
        <p className="text-[length:var(--text-sm)] font-semibold text-[var(--md-primary)]">
          {experience.role[language]}
        </p>
        <p className="text-[length:var(--text-sm)] text-[var(--md-on-surface-variant)] tabular-nums">
          {experience.period[language]} · {locationText}
        </p>
      </div>

      {/* Right Column: Summary & Deliverables */}
      <div className="lg:col-span-8 space-y-5">
        <p className="text-[length:var(--text-body)] text-[var(--md-on-surface-variant)] leading-relaxed max-w-[65ch]">
          {experience.summary[language]}
        </p>

        {projectCount > 0 && (
          <div>
            {!defaultExpanded && (
              <M3Button
                variant="tonal"
                onClick={() => setProjectsExpanded((prev) => !prev)}
                ariaExpanded={projectsExpanded}
                ariaControls={projectsPanelId}
                className="no-print px-4 text-[length:var(--text-sm)]"
              >
                <span>
                  {language === "es"
                    ? `${projectsExpanded ? "Ocultar" : "Ver"} ${projectCount} ${projectCount === 1 ? "proyecto clave" : "proyectos clave"}`
                    : `${projectsExpanded ? "Hide" : "View"} ${projectCount} key ${projectCount === 1 ? "project" : "projects"}`}
                </span>
                {projectsExpanded ? (
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                )}
              </M3Button>
            )}

            <div
              id={projectsPanelId}
              className={`space-y-4 ${!defaultExpanded ? "mt-5" : ""} ${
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

"use client";

import React, { useState } from "react";
import { Calendar, ChevronDown, ChevronUp, Layers } from "lucide-react";
import { TechIcon } from "@/components/TechIcon";
import { ExperienceCardProps } from "./types";
import { ProjectExperienceItem } from "./ProjectExperienceItem";

/**
 * Single Responsibility Principle (SRP) & Interface Segregation Principle (ISP):
 * Renders an individual career trajectory milestone, including organizational details,
 * narrative summary, enterprise project deliverables, and technology stack.
 */
export function ExperienceCard({
  experience,
  language,
  isCurrent = false,
}: ExperienceCardProps) {
  const [projectsExpanded, setProjectsExpanded] = useState(isCurrent);

  const locationText =
    typeof experience.location === "string"
      ? experience.location
      : experience.location[language];

  const projectCount = experience.projects.length;

  return (
    <div className="relative pl-5 sm:pl-8 group">
      {/* Timeline node marker */}
      <div
        className={`absolute -left-[5px] top-2.5 w-2.5 h-2.5 rounded-full transition-colors ${
          isCurrent
            ? "bg-emerald-400 ring-4 ring-emerald-500/20"
            : "bg-zinc-600 group-hover:bg-emerald-400"
        }`}
      />

      {/* Career Role Card */}
      <article
        className={`card-elevated p-4 sm:p-7 rounded-2xl border transition-colors ${
          isCurrent
            ? "border-emerald-500/30 hover:border-emerald-500/45"
            : "border-zinc-800/90 hover:border-zinc-700/90"
        }`}
      >
        {/* Top Bar: Company, Location, Role, Period */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-0.5">
              <h3 className="text-lg sm:text-xl font-bold text-white">
                {experience.company}
              </h3>
              <span className="text-xs text-zinc-400 font-mono">
                ({locationText})
              </span>
              {isCurrent && (
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-mono font-medium text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  {language === "es" ? "Actual" : "Current"}
                </span>
              )}
            </div>
            <p className="text-sm font-medium text-emerald-400">
              {experience.role[language]}
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 shrink-0">
            <Calendar className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
            <span>{experience.period[language]}</span>
          </div>
        </div>

        {/* Executive Summary */}
        <p className="text-sm text-zinc-300 leading-relaxed mb-5">
          {experience.summary[language]}
        </p>

        {/* Enterprise Client Projects & Case Studies */}
        {projectCount > 0 && (
          <div className="pt-4 border-t border-zinc-800/90">
            {!isCurrent && (
              <button
                type="button"
                onClick={() => setProjectsExpanded((prev) => !prev)}
                aria-expanded={projectsExpanded}
                className="no-print w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-zinc-950/70 hover:bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  <span>
                    {language === "es"
                      ? `${projectsExpanded ? "Ocultar" : "Ver"} ${projectCount} ${projectCount === 1 ? "proyecto clave" : "proyectos clave"}`
                      : `${projectsExpanded ? "Hide" : "View"} ${projectCount} key ${projectCount === 1 ? "project" : "projects"}`}
                  </span>
                </span>
                {projectsExpanded ? (
                  <ChevronUp className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                )}
              </button>
            )}

            <div
              className={`space-y-4 ${!isCurrent ? "mt-4" : ""} ${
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

        {/* Overall Company Tech Stack */}
        <div className="mt-5 pt-3.5 border-t border-zinc-800/90 flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-zinc-400 font-mono mr-1">
            Stack:
          </span>
          {experience.technologies.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 font-mono"
            >
              <TechIcon name={tech} className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              <span>{tech}</span>
            </span>
          ))}
        </div>
      </article>
    </div>
  );
}


import React from "react";
import { TechIcon } from "@/components/TechIcon";
import { ProjectTechStackProps } from "./types";

/**
 * Single Responsibility Principle (SRP):
 * Renders technology stack as a clean typographic inline list with monochrome brand icons.
 */
export function ProjectTechStack({ technologies }: ProjectTechStackProps) {
  if (!technologies || technologies.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      {technologies.map((tech) => (
        <span
          key={tech}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--md-shape-sm)] bg-[var(--md-surface-container-lowest)] border border-[var(--md-outline-variant)] text-xs text-[var(--md-on-surface-variant)]"
        >
          <TechIcon name={tech} className="w-3.5 h-3.5 text-[var(--md-on-surface-variant)] shrink-0" />
          <span>{tech}</span>
        </span>
      ))}
    </div>
  );
}

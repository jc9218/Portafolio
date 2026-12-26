import React from "react";
import { TechBadge } from "@/components/ui/TechBadge";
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
        <TechBadge key={tech} name={tech} />
      ))}
    </div>
  );
}

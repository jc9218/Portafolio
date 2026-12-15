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
    <div className="pt-4 border-t border-zinc-800/70 flex flex-wrap items-center gap-x-4 gap-y-2 text-[length:var(--text-sm)] text-zinc-400">
      {technologies.map((tech) => (
        <span key={tech} className="inline-flex items-center gap-1.5">
          <TechIcon name={tech} className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
          <span>{tech}</span>
        </span>
      ))}
    </div>
  );
}

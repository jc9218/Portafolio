import React from "react";
import { TechBadge } from "@/components/ui/TechBadge";
import { ProjectTechStackProps } from "./types";

/**
 * Single Responsibility Principle (SRP):
 * Renders technology badges with monochrome brand icons.
 */
export function ProjectTechStack({ technologies }: ProjectTechStackProps) {
  if (!technologies || technologies.length === 0) return null;

  return (
    <div className="pt-4 border-t border-zinc-800 flex flex-wrap items-center gap-1.5">
      <span className="text-xs text-zinc-400 font-mono mr-1">
        Stack:
      </span>
      {technologies.map((tech) => (
        <TechBadge
          key={tech}
          name={tech}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-800 border border-zinc-700/60 text-xs text-zinc-300 font-mono"
        />
      ))}
    </div>
  );
}

import React from "react";
import { ProjectFeaturesProps } from "./types";

/**
 * Single Responsibility Principle (SRP):
 * Renders the key capabilities list at consistent body typography scale.
 */
export function ProjectFeatures({ features, language }: ProjectFeaturesProps) {
  if (!features || features.length === 0) return null;

  return (
    <div className="pt-6 border-t border-zinc-800/70 mb-6">
      <h4 className="text-[length:var(--text-body)] font-semibold text-zinc-200 mb-3">
        {language === "es" ? "Capacidades clave" : "Key capabilities"}
      </h4>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5">
        {features.map((feature, fIdx) => (
          <li
            key={fIdx}
            className="flex items-start gap-2.5 text-[length:var(--text-body)] text-zinc-300 leading-relaxed"
          >
            <span
              aria-hidden="true"
              className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--accent-soft)] shrink-0"
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

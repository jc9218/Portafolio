import React from "react";
import { ProjectFeaturesProps } from "./types";

/**
 * Single Responsibility Principle (SRP):
 * Renders the key capabilities list at consistent body typography scale.
 */
export function ProjectFeatures({ features, language }: ProjectFeaturesProps) {
  if (!features || features.length === 0) return null;

  return (
    <div className="m3-subcard-tonal p-5 sm:p-6 space-y-3.5">
      <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--md-primary)]">
        {language === "es" ? "Capacidades clave" : "Key capabilities"}
      </h4>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5">
        {features.map((feature, fIdx) => (
          <li
            key={fIdx}
            className="flex items-start gap-2.5 text-[length:var(--text-sm)] text-[var(--md-on-surface)]/90 leading-relaxed"
          >
            <span
              aria-hidden="true"
              className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--md-primary)] shrink-0"
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

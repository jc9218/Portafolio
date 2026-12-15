import React from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { ProjectActionsProps } from "./types";

/**
 * Single Responsibility Principle (SRP):
 * Renders call-to-action controls for a project showcase.
 *
 * Mandatory Placement Rule:
 * Repository CTA (or private repo indicator) is ALWAYS on the left,
 * and the live application CTA is ALWAYS on the right.
 */
export function ProjectActions({
  githubUrl,
  liveUrl,
  isPrivateRepo,
  language,
}: ProjectActionsProps) {
  const hasLiveUrl = Boolean(liveUrl);

  return (
    <div className="no-print flex flex-wrap items-center gap-4 shrink-0">
      {/* 1. Left: GitHub Repository (primary button only when there is no liveUrl) */}
      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={
            hasLiveUrl
              ? "inline-flex items-center gap-1.5 text-[length:var(--text-sm)] font-medium text-zinc-300 hover:text-white transition-colors duration-150 min-h-[44px]"
              : "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-soft)] text-[var(--accent-contrast)] font-semibold text-sm transition-colors duration-150 shadow-sm min-h-[44px]"
          }
        >
          <GithubIcon className="w-4 h-4" />
          <span>{language === "es" ? "Ver en GitHub" : "View on GitHub"}</span>
          <ArrowUpRight className="w-4 h-4 opacity-80" aria-hidden="true" />
        </a>
      )}

      {/* Alternative Left Indicator: Plain typographic Private Repository note */}
      {isPrivateRepo && (
        <span className="inline-flex items-center gap-1.5 text-[length:var(--text-sm)] text-zinc-400">
          <Lock className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
          <span>{language === "es" ? "Repositorio privado" : "Private repository"}</span>
        </span>
      )}

      {/* 2. Right: Primary Live Application CTA */}
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-soft)] text-[var(--accent-contrast)] font-semibold text-sm transition-colors duration-150 shadow-sm min-h-[44px]"
        >
          <span>{language === "es" ? "Visitar aplicación" : "Visit application"}</span>
          <ArrowUpRight className="w-4 h-4 opacity-80" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

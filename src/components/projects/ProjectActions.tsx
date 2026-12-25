import React from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { M3Button } from "@/components/ui/M3Button";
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
    <div className="no-print flex flex-wrap items-center gap-3 shrink-0">
      {/* 1. Left: GitHub Repository (filled button only when there is no liveUrl) */}
      {githubUrl && (
        <M3Button
          variant={hasLiveUrl ? "outlined" : "filled"}
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4"
        >
          <GithubIcon className="w-4 h-4" />
          <span>{language === "es" ? "Ver en GitHub" : "View on GitHub"}</span>
          <ArrowUpRight className="w-4 h-4 opacity-80" aria-hidden="true" />
        </M3Button>
      )}

      {/* Alternative Left Indicator: M3 Outlined Private Repository pill */}
      {isPrivateRepo && (
        <span className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-full border border-[var(--md-outline-variant)] text-xs font-medium text-[var(--md-on-surface-variant)]">
          <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{language === "es" ? "Repositorio privado" : "Private repository"}</span>
        </span>
      )}

      {/* 2. Right: Primary Live Application CTA */}
      {liveUrl && (
        <M3Button
          variant="filled"
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-5"
        >
          <span>{language === "es" ? "Visitar aplicación" : "Visit application"}</span>
          <ArrowUpRight className="w-4 h-4 opacity-80" aria-hidden="true" />
        </M3Button>
      )}
    </div>
  );
}

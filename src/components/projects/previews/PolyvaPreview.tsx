import React from "react";
import { Sparkles } from "lucide-react";
import { ProjectPreviewProps } from "../types";
import { ProjectPreviewWidget } from "./ProjectPreviewWidget";

/**
 * Liskov Substitution Principle (LSP):
 * Conforms to ProjectPreviewProps and renders the Polyva AI conversational tutor,
 * mutating roadmap, and FSRS memory engine preview.
 */
export function PolyvaPreview({ language }: ProjectPreviewProps) {
  return (
    <ProjectPreviewWidget
      icon={<Sparkles className="w-4 h-4 text-[var(--accent-soft)]" aria-hidden="true" />}
      title={language === "es" ? "Tutor conversacional IA" : "AI conversational tutor"}
      status="FSRS"
      visual={
        <svg
          viewBox="0 0 320 72"
          className="w-full h-18"
          role="img"
          aria-label={
            language === "es"
              ? "Curva de retención de memoria espaciada FSRS"
              : "FSRS spaced repetition retention curve"
          }
        >
          <line x1="0" y1="58" x2="320" y2="58" stroke="#27272a" strokeWidth="1" />
          {/* Spaced repetition recall intervals */}
          <path
            d="M 6 16 Q 42 22 68 44 L 68 14 Q 112 18 148 34 L 148 12 Q 204 15 244 26 L 244 10 Q 282 12 314 16"
            fill="none"
            stroke="var(--accent-soft)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="68" cy="14" r="3" fill="var(--accent-soft)" />
          <circle cx="148" cy="12" r="3" fill="var(--accent-soft)" />
          <circle cx="244" cy="10" r="3" fill="var(--accent-soft)" />
        </svg>
      }
      metrics={[
        {
          label: language === "es" ? "Estándar" : "Standard",
          value: "CEFR",
          sublabel: "A1-C2",
        },
        {
          label: "Roadmap",
          value: language === "es" ? "Óptimo" : "Optimal",
          sublabel: language === "es" ? "Muta en vivo" : "Live mutating",
          highlight: true,
        },
        {
          label: language === "es" ? "Memoria" : "Memory",
          value: "FSRS",
          sublabel: language === "es" ? "Por errores" : "Error-rooted",
        },
      ]}
      details={[
        {
          label: language === "es" ? "Tutor interactivo" : "Conversational AI",
          value: language === "es" ? "Corrección contextual invisible" : "Non-intrusive feedback",
        },
        {
          label: language === "es" ? "Persistencia y ORM" : "Database & ORM",
          value: "Neon PostgreSQL + Drizzle",
        },
        {
          label: language === "es" ? "Seguridad y Auth" : "Auth flow",
          value: "NextAuth v5 (Google OAuth)",
          bold: true,
        },
      ]}
    />
  );
}

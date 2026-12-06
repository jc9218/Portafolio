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
      icon={<Sparkles className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />}
      title={language === "es" ? "TUTOR CONVERSACIONAL IA" : "AI CONVERSATIONAL TUTOR"}
      status={language === "es" ? "MOTOR FSRS ACTIVO" : "FSRS ENGINE READY"}
      metrics={[
        {
          label: language === "es" ? "ESTÁNDAR" : "STANDARD",
          value: "CEFR",
          sublabel: "A1 – C2",
        },
        {
          label: "ROADMAP",
          value: language === "es" ? "Óptimo" : "Optimal",
          sublabel: language === "es" ? "Muta en Vivo" : "Live Mutating",
          highlight: true,
        },
        {
          label: language === "es" ? "MEMORIA" : "MEMORY",
          value: "FSRS",
          sublabel: language === "es" ? "Anclada a Errores" : "Error-Rooted",
        },
      ]}
      details={[
        {
          label: language === "es" ? "Tutor Interactivo:" : "Conversational AI:",
          value: language === "es" ? "Corrección Contextual Invisible" : "Non-Intrusive Feedback",
        },
        {
          label: language === "es" ? "Persistencia & ORM:" : "Database & ORM:",
          value: "Neon PostgreSQL + Drizzle",
        },
        {
          label: language === "es" ? "Seguridad & Auth:" : "Auth Flow:",
          value: "NextAuth v5 (Google OAuth)",
          bold: true,
        },
      ]}
    />
  );
}

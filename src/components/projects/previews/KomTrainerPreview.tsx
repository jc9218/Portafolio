import React from "react";
import { Activity } from "lucide-react";
import { ProjectPreviewProps } from "../types";
import { ProjectPreviewWidget } from "./ProjectPreviewWidget";

/**
 * Liskov Substitution Principle (LSP):
 * Conforms to ProjectPreviewProps and renders the Banister impulse-response
 * telemetry curve and Coggan power distribution preview.
 */
export function KomTrainerPreview({ language }: ProjectPreviewProps) {
  return (
    <ProjectPreviewWidget
      icon={<Activity className="w-4 h-4 text-[var(--accent-soft)]" aria-hidden="true" />}
      title={language === "es" ? "Modelo Banister" : "Banister model"}
      status="v1.21.0"
      visual={
        <svg
          viewBox="0 0 320 72"
          className="w-full h-18"
          role="img"
          aria-label={
            language === "es"
              ? "Curvas de condición física CTL y fatiga ATL"
              : "Fitness CTL and fatigue ATL curves"
          }
        >
          <line x1="0" y1="56" x2="320" y2="56" stroke="#27272a" strokeWidth="1" />
          <line x1="0" y1="32" x2="320" y2="32" stroke="#27272a" strokeDasharray="3 3" strokeWidth="1" />
          {/* ATL Fatigue dashed curve */}
          <path
            d="M 4 50 C 44 48, 72 18, 118 24 C 164 30, 198 14, 240 28 C 272 38, 294 26, 316 22"
            fill="none"
            stroke="#71717a"
            strokeWidth="1.75"
            strokeDasharray="4 3"
          />
          {/* CTL Fitness solid seasonal curve */}
          <path
            d="M 4 54 C 52 50, 96 42, 148 36 C 200 30, 256 22, 316 14"
            fill="none"
            stroke="var(--accent-soft)"
            strokeWidth="2.25"
            strokeLinecap="round"
          />
          <circle cx="316" cy="14" r="3.5" fill="var(--accent-soft)" />
        </svg>
      }
      metrics={[
        {
          shortLabel: "CTL",
          label: language === "es" ? "CTL (Condición)" : "CTL (Fitness)",
          value: "84",
          sublabel: language === "es" ? "42 días" : "42 days",
        },
        {
          shortLabel: "ATL",
          label: language === "es" ? "ATL (Fatiga)" : "ATL (Fatigue)",
          value: "72",
          sublabel: language === "es" ? "7 días" : "7 days",
        },
        {
          shortLabel: "TSB",
          label: language === "es" ? "TSB (Forma)" : "TSB (Form)",
          value: "+12",
          sublabel: language === "es" ? "Óptimo" : "Optimal",
          highlight: true,
        },
      ]}
      details={[
        {
          label: language === "es" ? "Modos y zonas" : "Modes & zones",
          value: language === "es" ? "Potencia (Z1-Z7) · Pulso (FC)" : "Power (Z1-Z7) · Heart rate",
        },
        {
          label: language === "es" ? "Biometría e IA" : "Readiness & AI",
          value: language === "es" ? "Sueño / HRV · Coach Chat" : "Sleep / HRV · AI Coach Chat",
        },
        {
          label: language === "es" ? "Cumplimiento y GPS" : "Compliance & push",
          value: language === "es" ? "% por bloque · Garmin/Wahoo" : "Block-by-block % · Garmin/Wahoo",
          bold: true,
        },
      ]}
    />
  );
}

import React from "react";
import { Activity } from "lucide-react";
import { ProjectPreviewProps } from "../types";
import { ProjectPreviewWidget } from "./ProjectPreviewWidget";

/**
 * Liskov Substitution Principle (LSP):
 * Conforms to ProjectPreviewProps and renders the Banister impulse-response
 * telemetry dashboard and Coggan power distribution preview.
 */
export function KomTrainerPreview({ language }: ProjectPreviewProps) {
  return (
    <ProjectPreviewWidget
      icon={<Activity className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />}
      title={language === "es" ? "TELEMETRÍA / MODELO BANISTER" : "TELEMETRY / BANISTER MODEL"}
      status={language === "es" ? "v1.21.0 • ACTIVO" : "v1.21.0 • LIVE"}
      metrics={[
        {
          shortLabel: "CTL",
          label: language === "es" ? "CTL (CONDICIÓN)" : "CTL (FITNESS)",
          value: "84",
          sublabel: language === "es" ? "42 Días" : "42 Days",
        },
        {
          shortLabel: "ATL",
          label: language === "es" ? "ATL (FATIGA)" : "ATL (FATIGUE)",
          value: "72",
          sublabel: language === "es" ? "7 Días" : "7 Days",
        },
        {
          shortLabel: "TSB",
          label: language === "es" ? "TSB (FORMA)" : "TSB (FORM)",
          value: "+12",
          sublabel: language === "es" ? "Óptimo" : "Optimal",
          highlight: true,
        },
      ]}
      details={[
        {
          label: language === "es" ? "Modos & Zonas:" : "Modes & Zones:",
          value: language === "es" ? "Potencia (Z1-Z7) • Pulso (FC)" : "Power (Z1-Z7) • Heart Rate",
        },
        {
          label: language === "es" ? "Biometría & IA:" : "Readiness & AI:",
          value: language === "es" ? "Sueño / HRV • Coach Chat" : "Sleep / HRV • AI Coach Chat",
        },
        {
          label: language === "es" ? "Cumplimiento & GPS:" : "Compliance & Push:",
          value: language === "es" ? "% Bloque a Bloque • Garmin/Wahoo" : "Block-by-Block % • Garmin/Wahoo",
          bold: true,
        },
      ]}
    />
  );
}

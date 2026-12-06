import React from "react";
import { Cpu } from "lucide-react";
import { ProjectPreviewProps } from "../types";
import { ProjectPreviewWidget } from "./ProjectPreviewWidget";

/**
 * Liskov Substitution Principle (LSP):
 * Conforms to ProjectPreviewProps and renders the Multimodal RAG pipeline,
 * spatial bounding-box extraction, and Qdrant/RRF architecture preview.
 */
export function MultimodalRagPreview({ language }: ProjectPreviewProps) {
  return (
    <ProjectPreviewWidget
      icon={<Cpu className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />}
      title={language === "es" ? "PIPELINE RAG MULTIMODAL" : "MULTIMODAL RAG PIPELINE"}
      status={language === "es" ? "TESTS 47/47 OK" : "47/47 TESTS PASS"}
      metrics={[
        {
          label: language === "es" ? "DIMENSIÓN" : "DIMENSION",
          value: "768",
          sublabel: "Gemini 001",
        },
        {
          label: language === "es" ? "FUSIÓN RRF" : "RRF FUSION",
          value: "k=60",
          sublabel: "Dense + BM25",
        },
        {
          label: "TIMEOUT",
          value: "120s",
          sublabel: "Cold-Start Safe",
          highlight: true,
        },
      ]}
      details={[
        {
          label: language === "es" ? "Extracción Espacial:" : "Spatial Extraction:",
          value: "PyMuPDF BBoxes [x0, y0, x1, y1]",
        },
        {
          label: language === "es" ? "Recuperación Vectorial:" : "Vector Engine:",
          value: "Qdrant Cloud + BM25Okapi",
        },
        {
          label: language === "es" ? "Arquitectura Backend:" : "Backend Architecture:",
          value: "Clean Architecture (Hexagonal)",
          bold: true,
        },
      ]}
    />
  );
}

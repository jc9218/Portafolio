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
      icon={<Cpu className="w-4 h-4 text-[var(--accent-soft)]" aria-hidden="true" />}
      title={language === "es" ? "Pipeline RAG multimodal" : "Multimodal RAG pipeline"}
      status={language === "es" ? "47/47 tests" : "47/47 tests"}
      visual={
        <svg
          viewBox="0 0 320 72"
          className="w-full h-18"
          role="img"
          aria-label={
            language === "es"
              ? "Esquema de extracción espacial y fusión híbrida RRF"
              : "Spatial extraction and hybrid RRF fusion schematic"
          }
        >
          {/* PDF spatial bounding box */}
          <rect x="8" y="10" width="64" height="52" rx="4" fill="none" stroke="#3f3f46" strokeWidth="1.5" />
          <rect x="15" y="18" width="28" height="16" rx="2" fill="none" stroke="var(--accent-soft)" strokeWidth="1.5" />
          <line x1="15" y1="42" x2="64" y2="42" stroke="#71717a" strokeWidth="1.5" />
          <line x1="15" y1="50" x2="54" y2="50" stroke="#71717a" strokeWidth="1.5" />

          {/* Connectors to Dense + Sparse */}
          <path d="M 72 26 L 122 20 M 72 46 L 122 52" stroke="#52525b" strokeWidth="1.25" />

          {/* Dense + BM25 nodes */}
          <rect x="122" y="10" width="76" height="22" rx="4" fill="#18181b" stroke="#3f3f46" strokeWidth="1.25" />
          <text x="160" y="25" textAnchor="middle" fill="#e4e4e7" fontSize="10" fontFamily="sans-serif">
            Qdrant 768d
          </text>
          <rect x="122" y="40" width="76" height="22" rx="4" fill="#18181b" stroke="#3f3f46" strokeWidth="1.25" />
          <text x="160" y="55" textAnchor="middle" fill="#e4e4e7" fontSize="10" fontFamily="sans-serif">
            BM25Okapi
          </text>

          {/* Fusion connector to RRF */}
          <path d="M 198 20 L 240 36 M 198 52 L 240 36" stroke="var(--accent-soft)" strokeWidth="1.5" />
          <rect x="240" y="22" width="72" height="28" rx="4" fill="var(--accent-tint)" stroke="var(--accent-soft)" strokeWidth="1.5" />
          <text x="276" y="40" textAnchor="middle" fill="var(--accent-soft)" fontSize="11" fontWeight="600" fontFamily="sans-serif">
            RRF k=60
          </text>
        </svg>
      }
      metrics={[
        {
          label: language === "es" ? "Dimensión" : "Dimension",
          value: "768",
          sublabel: "Gemini 001",
        },
        {
          label: language === "es" ? "Fusión RRF" : "RRF fusion",
          value: "k=60",
          sublabel: "Dense + BM25",
        },
        {
          label: "Timeout",
          value: "120s",
          sublabel: "Cold-start safe",
          highlight: true,
        },
      ]}
      details={[
        {
          label: language === "es" ? "Extracción espacial" : "Spatial extraction",
          value: "PyMuPDF BBoxes [x0, y0, x1, y1]",
        },
        {
          label: language === "es" ? "Recuperación vectorial" : "Vector engine",
          value: "Qdrant Cloud + BM25Okapi",
        },
        {
          label: language === "es" ? "Arquitectura backend" : "Backend architecture",
          value: "Clean Architecture (Hexagonal)",
          bold: true,
        },
      ]}
    />
  );
}

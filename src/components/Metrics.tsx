"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Metrics() {
  const { language } = useLanguage();
  const { metrics } = PORTFOLIO_DATA;

  return (
    <section aria-labelledby="metrics-heading" className="pb-12 sm:pb-16">
      <div className="hig-container">
        <h2 id="metrics-heading" className="sr-only">
          {language === "es" ? "Métricas de impacto" : "Impact metrics"}
        </h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="m3-card-tonal p-6 flex flex-col justify-between gap-2"
            >
              <dt className="text-[length:var(--text-sm)] font-medium text-[var(--md-on-surface-variant)]">
                {metric.label[language]}
              </dt>
              <dd className="text-[length:var(--text-heading)] font-bold text-[var(--md-primary)] tracking-[-0.025em] tabular-nums leading-none my-1">
                {typeof metric.value === "string" ? metric.value : metric.value[language]}
              </dd>
              <dd className="text-[length:var(--text-sm)] text-[var(--md-on-surface-variant)] leading-relaxed">
                {metric.detail[language]}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

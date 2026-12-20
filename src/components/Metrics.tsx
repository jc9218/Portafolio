"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function Metrics() {
  const { language } = useLanguage();
  const { metrics } = PORTFOLIO_DATA;

  return (
    <section
      aria-labelledby="metrics-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--surface)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="metrics-heading" className="sr-only">
          {language === "es" ? "Métricas de impacto" : "Impact metrics"}
        </h2>
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7 py-8 lg:py-0 lg:gap-0 lg:divide-x divide-[var(--border-subtle)]">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="lg:py-9 lg:px-6 lg:first:pl-0 lg:last:pr-0"
            >
              <dt className="text-[length:var(--text-body)] font-semibold text-zinc-100 mb-1">
                {metric.label[language]}
              </dt>
              <dd className="text-[length:var(--text-heading)] font-bold text-[var(--accent-soft)] tracking-[-0.025em] tabular-nums mb-1.5">
                {typeof metric.value === "string" ? metric.value : metric.value[language]}
              </dd>
              <dd className="text-[length:var(--text-sm)] text-zinc-400 leading-relaxed">
                {metric.detail[language]}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

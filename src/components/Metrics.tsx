"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { Briefcase, Users, ShieldCheck, Zap } from "lucide-react";

const metricIcons = [Briefcase, Users, ShieldCheck, Zap];

export default function Metrics() {
  const { language } = useLanguage();
  const { metrics } = PORTFOLIO_DATA;

  return (
    <section
      aria-labelledby="metrics-heading"
      className="py-10 sm:py-12 border-b border-zinc-800/80 bg-zinc-950/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="metrics-heading" className="sr-only">
          {language === "es" ? "Métricas de impacto" : "Impact metrics"}
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {metrics.map((metric, index) => {
            const Icon = metricIcons[index % metricIcons.length];
            return (
              <div
                key={index}
                className="card-elevated group p-4 sm:p-5 rounded-xl border border-zinc-800/90 hover:border-emerald-500/35 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-2 min-w-0">
                  <div className="text-base sm:text-3xl lg:text-4xl font-semibold text-white font-mono tracking-tight tabular-nums group-hover:text-emerald-300 transition-colors min-w-0 truncate">
                    {typeof metric.value === "string" ? metric.value : metric.value[language]}
                  </div>
                  <div className="p-1.5 sm:p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-emerald-400/90 shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="text-xs sm:text-sm font-semibold text-zinc-200 mb-1">
                  {metric.label[language]}
                </h3>
                <p className="text-[11px] sm:text-xs text-zinc-400 leading-relaxed">
                  {metric.detail[language]}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


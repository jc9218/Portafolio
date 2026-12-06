import React from "react";

export interface PreviewMetricBox {
  label: string;
  shortLabel?: string;
  value: string;
  sublabel: string;
  highlight?: boolean;
}

export interface PreviewDetailRow {
  label: string;
  value: string;
  bold?: boolean;
}

interface ProjectPreviewWidgetProps {
  icon: React.ReactNode;
  title: string;
  status: string;
  metrics: PreviewMetricBox[];
  details: PreviewDetailRow[];
}

export function ProjectPreviewWidget({
  icon,
  title,
  status,
  metrics,
  details,
}: ProjectPreviewWidgetProps) {
  return (
    <div className="lg:col-span-5 p-3.5 sm:p-5 rounded-lg bg-zinc-950/80 border border-zinc-800 font-mono">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400 border-b border-zinc-800/80 pb-2.5 mb-3">
        <span className="flex items-center gap-1.5 text-zinc-200 font-medium">
          {icon}
          <span>{title}</span>
        </span>
        <span className="text-[11px] text-emerald-400 font-semibold">
          {status}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1.5 sm:gap-2 mb-3 text-center">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="p-2 sm:p-2.5 rounded-md bg-zinc-900 border border-zinc-800 min-w-0"
          >
            <div className="text-[9px] sm:text-[10px] text-zinc-400">
              {m.shortLabel ? (
                <>
                  <span className="sm:hidden">{m.shortLabel}</span>
                  <span className="hidden sm:inline">{m.label}</span>
                </>
              ) : (
                m.label
              )}
            </div>
            <div
              className={`text-base sm:text-lg font-semibold mt-0.5 ${
                m.highlight ? "text-emerald-400" : "text-zinc-100"
              }`}
            >
              {m.value}
            </div>
            <div className="text-[10px] text-zinc-400">{m.sublabel}</div>
          </div>
        ))}
      </div>

      <div className="space-y-1 text-[11px] sm:text-xs text-zinc-300">
        {details.map((row) => (
          <div
            key={row.label}
            className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-1 border-t border-zinc-900 gap-0.5"
          >
            <span className="text-zinc-400">{row.label}</span>
            <span className={`text-zinc-200 ${row.bold ? "font-medium" : ""}`}>
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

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
  visual?: React.ReactNode;
  metrics: PreviewMetricBox[];
  details: PreviewDetailRow[];
}

export function ProjectPreviewWidget({
  icon,
  title,
  status,
  visual,
  metrics,
  details,
}: ProjectPreviewWidgetProps) {
  return (
    <div className="p-5 sm:p-6 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-zinc-800/80">
        <span className="flex items-center gap-2 text-[length:var(--text-body)] text-zinc-100 font-semibold">
          {icon}
          <span>{title}</span>
        </span>
        <span className="text-[length:var(--text-sm)] text-[var(--accent-soft)] font-medium tabular-nums">
          {status}
        </span>
      </div>

      {visual && <div className="mb-4">{visual}</div>}

      <div className="grid grid-cols-3 divide-x divide-zinc-800/80 border-y border-zinc-800/80 py-3 mb-4 text-center">
        {metrics.map((m) => (
          <div key={m.label} className="px-2 min-w-0">
            <div className="text-[length:var(--text-sm)] text-zinc-400 truncate">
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
              className={`text-[length:var(--text-body)] font-bold tabular-nums mt-0.5 ${
                m.highlight ? "text-[var(--accent-soft)]" : "text-white"
              }`}
            >
              {m.value}
            </div>
            <div className="text-[length:var(--text-sm)] text-zinc-400 truncate">
              {m.sublabel}
            </div>
          </div>
        ))}
      </div>

      <dl className="divide-y divide-zinc-800/60 text-[length:var(--text-sm)]">
        {details.map((row) => (
          <div
            key={row.label}
            className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 first:pt-0 last:pb-0 gap-0.5"
          >
            <dt className="text-zinc-400">{row.label}</dt>
            <dd className={`text-zinc-200 ${row.bold ? "font-semibold" : ""}`}>
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

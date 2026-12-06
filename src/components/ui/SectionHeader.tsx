import React from "react";

interface SectionHeaderProps {
  kicker: string;
  headingId: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  kicker,
  headingId,
  title,
  description,
  className = "max-w-3xl mb-10 sm:mb-14",
}: SectionHeaderProps) {
  return (
    <div className={className}>
      <div className="text-xs font-mono text-emerald-500 uppercase tracking-wider mb-2">
        {kicker}
      </div>
      <h2
        id={headingId}
        className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-3"
      >
        {title}
      </h2>
      {description && (
        <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

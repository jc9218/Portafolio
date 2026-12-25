import React from "react";

export interface SectionHeaderProps {
  headingId: string;
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  headingId,
  eyebrow,
  title,
  description,
  className = "max-w-3xl mb-10 sm:mb-12",
}: SectionHeaderProps): React.ReactElement {
  return (
    <div className={className}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--md-primary)] mb-2">
          {eyebrow}
        </p>
      )}
      <h2
        id={headingId}
        className="text-[length:var(--text-heading)] font-bold text-[var(--md-on-surface)] tracking-[-0.025em] leading-[1.15] mb-3"
      >
        {title}
      </h2>
      {description && (
        <p className="text-[var(--md-on-surface-variant)] text-[length:var(--text-body)] leading-relaxed max-w-[65ch]">
          {description}
        </p>
      )}
    </div>
  );
}

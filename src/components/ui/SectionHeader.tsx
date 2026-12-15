import React from "react";

interface SectionHeaderProps {
  headingId: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  headingId,
  title,
  description,
  className = "max-w-3xl mb-10 sm:mb-14",
}: SectionHeaderProps) {
  return (
    <div className={className}>
      <h2
        id={headingId}
        className="text-[length:var(--text-heading)] font-bold text-white tracking-[-0.025em] leading-[1.15] mb-3"
      >
        {title}
      </h2>
      {description && (
        <p className="text-zinc-400 text-[length:var(--text-body)] leading-relaxed max-w-[65ch]">
          {description}
        </p>
      )}
    </div>
  );
}

import React from "react";
import { TechIcon } from "@/components/TechIcon";

interface TechBadgeProps {
  name: string;
  className?: string;
  iconClassName?: string;
}

export function TechBadge({
  name,
  className = "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--md-shape-sm)] bg-[var(--md-surface-container-lowest)] border border-[var(--md-outline-variant)] text-xs text-[var(--md-on-surface-variant)] font-medium",
  iconClassName = "w-3.5 h-3.5 text-[var(--md-on-surface-variant)] shrink-0",
}: TechBadgeProps) {
  return (
    <span className={className}>
      <TechIcon name={name} className={iconClassName} />
      <span>{name}</span>
    </span>
  );
}

import React from "react";
import { TechIcon } from "@/components/TechIcon";

interface TechBadgeProps {
  name: string;
  className?: string;
  iconClassName?: string;
}

export function TechBadge({
  name,
  className = "inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 font-mono",
  iconClassName = "w-3.5 h-3.5 text-zinc-400 shrink-0",
}: TechBadgeProps) {
  return (
    <span className={className}>
      <TechIcon name={name} className={iconClassName} />
      <span>{name}</span>
    </span>
  );
}

import React from "react";
import { TECH_ICONS, ICON_MATCHER_RULES } from "./icons/tech-icons.data";

export { TECH_ICONS };
export type { IconDefinition } from "./icons/tech-icons.data";

export function getTechIconKey(techName: string): string | null {
  const normalized = techName.toLowerCase().trim();
  const matchedRule = ICON_MATCHER_RULES.find((rule) => rule.match(normalized));
  return matchedRule ? matchedRule.key : null;
}

interface TechIconProps {
  name: string;
  iconKey?: string;
  className?: string;
  title?: string;
}

export function TechIcon({
  name,
  iconKey,
  className = "w-3.5 h-3.5",
  title,
}: TechIconProps) {
  const key = iconKey ?? getTechIconKey(name);
  if (!key) return null;

  const icon = TECH_ICONS[key];
  if (!icon) return null;

  const viewBox = icon.viewBox || "0 0 24 24";
  const isStroke = Boolean(icon.stroke);

  return (
    <svg
      viewBox={viewBox}
      fill={isStroke ? "none" : "currentColor"}
      stroke={isStroke ? "currentColor" : undefined}
      strokeWidth={isStroke ? 2 : undefined}
      strokeLinecap={isStroke ? "round" : undefined}
      strokeLinejoin={isStroke ? "round" : undefined}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      {icon.transform ? (
        <g transform={icon.transform}>
          {icon.paths.map((p, i) => (
            <path key={i} d={p} />
          ))}
        </g>
      ) : (
        icon.paths.map((p, i) => (
          <path key={i} d={p} />
        ))
      )}
    </svg>
  );
}

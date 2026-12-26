import React from "react";

export type M3ButtonVariant = "filled" | "tonal" | "outlined" | "text";

export interface M3ButtonProps {
  variant?: M3ButtonVariant;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  ariaLabel?: string;
  ariaCurrent?: React.AriaAttributes["aria-current"];
  ariaExpanded?: boolean;
  ariaControls?: string;
  title?: string;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<M3ButtonVariant, string> = {
  filled:
    "bg-[var(--md-primary)] text-[var(--md-on-primary)] hover:brightness-110 active:scale-[0.98] shadow-sm",
  tonal:
    "bg-[var(--md-secondary-container)] text-[var(--md-on-secondary-container)] hover:bg-[var(--md-primary-container)] active:scale-[0.98]",
  outlined:
    "bg-transparent border border-[var(--md-outline)] text-[var(--md-on-surface)] hover:bg-[var(--md-surface-container-high)] hover:border-[var(--md-primary)] active:scale-[0.98]",
  text:
    "bg-transparent text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)] hover:bg-[var(--md-surface-container-high)]/70 active:scale-[0.98]",
};

export function M3Button({
  variant = "filled",
  href,
  target,
  rel,
  onClick,
  type = "button",
  className = "",
  ariaLabel,
  ariaCurrent,
  ariaExpanded,
  ariaControls,
  title,
  children,
}: M3ButtonProps): React.ReactElement {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-full min-h-[44px] px-5 text-sm font-semibold transition-[background-color,color,border-color,filter,transform] duration-200 ease-[var(--md-ease-emphasized)] cursor-pointer";
  const composedClassName = `${baseClasses} ${VARIANT_CLASSES[variant]} ${className}`.trim();

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        aria-current={ariaCurrent}
        aria-expanded={ariaExpanded}
        aria-controls={ariaControls}
        title={title}
        onClick={onClick}
        className={composedClassName}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-current={ariaCurrent}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
      title={title}
      className={composedClassName}
    >
      {children}
    </button>
  );
}

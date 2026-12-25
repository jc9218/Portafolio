"use client";

import React from "react";
import { Monitor, Sun, Moon } from "lucide-react";
import { useTheme, ThemePreference } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

const THEME_LABELS: Record<ThemePreference, { es: string; en: string }> = {
  system: { es: "Sistema", en: "System" },
  light: { es: "Claro", en: "Light" },
  dark: { es: "Oscuro", en: "Dark" },
};

const NEXT_LABEL: Record<ThemePreference, { es: string; en: string }> = {
  system: { es: "Cambiar a modo claro", en: "Switch to light mode" },
  light: { es: "Cambiar a modo oscuro", en: "Switch to dark mode" },
  dark: { es: "Seguir tema del dispositivo", en: "Follow device theme" },
};

interface ThemeSwitcherProps {
  compactMobile?: boolean;
}

export function ThemeSwitcher({ compactMobile = false }: ThemeSwitcherProps) {
  const { preference, cycleTheme } = useTheme();
  const { language } = useLanguage();

  const Icon =
    preference === "light" ? Sun : preference === "dark" ? Moon : Monitor;

  const currentLabel = THEME_LABELS[preference][language];
  const nextAction = NEXT_LABEL[preference][language];
  const ariaLabel =
    language === "es"
      ? `Tema: ${currentLabel}. ${nextAction}`
      : `Theme: ${currentLabel}. ${nextAction}`;

  return (
    <>
      <button
        type="button"
        onClick={cycleTheme}
        aria-label={ariaLabel}
        title={`${currentLabel} · ${nextAction}`}
        className={`inline-flex items-center justify-center rounded-full bg-[var(--md-surface-container-lowest)] border border-[var(--md-outline)] text-[var(--md-on-surface-variant)] hover:text-[var(--md-primary)] hover:border-[var(--md-primary)] transition-[background-color,color,border-color,transform] duration-200 ease-[var(--md-ease-emphasized)] active:scale-95 cursor-pointer ${
          compactMobile
            ? "min-h-[42px] min-w-[42px]"
            : "min-h-[38px] min-w-[38px]"
        }`}
      >
        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {language === "es" ? `Tema activo: ${currentLabel}` : `Active theme: ${currentLabel}`}
      </span>
    </>
  );
}

"use client";

import React from "react";
import { Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface LanguageSwitcherProps {
  compactMobile?: boolean;
}

export function LanguageSwitcher({ compactMobile = false }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();

  const buttonBase = compactMobile
    ? "inline-flex items-center justify-center gap-1 min-h-[38px] min-w-[42px] md:min-h-[32px] md:min-w-0 px-2.5 py-1 rounded-full text-xs font-semibold transition-[background-color,color] duration-200 ease-[var(--md-ease-emphasized)] cursor-pointer"
    : "inline-flex items-center justify-center gap-1 min-h-[32px] px-3 py-1 rounded-full text-xs font-semibold transition-[background-color,color] duration-200 ease-[var(--md-ease-emphasized)] cursor-pointer";

  return (
    <div
      className="inline-flex items-center p-0.5 rounded-full bg-[var(--md-surface-container-lowest)] border border-[var(--md-outline)]"
      role="group"
      aria-label={language === "es" ? "Selector de idioma" : "Language selector"}
    >
      <button
        type="button"
        onClick={() => setLanguage("es")}
        aria-label="Cambiar idioma a Español"
        aria-pressed={language === "es"}
        className={`${buttonBase} ${
          language === "es"
            ? "bg-[var(--md-secondary-container)] text-[var(--md-on-secondary-container)]"
            : "text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]"
        }`}
      >
        {language === "es" && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
        <span>ES</span>
      </button>
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-label="Switch language to English"
        aria-pressed={language === "en"}
        className={`${buttonBase} ${
          language === "en"
            ? "bg-[var(--md-secondary-container)] text-[var(--md-on-secondary-container)]"
            : "text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]"
        }`}
      >
        {language === "en" && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
        <span>EN</span>
      </button>
    </div>
  );
}

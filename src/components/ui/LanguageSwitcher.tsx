"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

interface LanguageSwitcherProps {
  compactMobile?: boolean;
}

export function LanguageSwitcher({ compactMobile = false }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();

  const buttonBase = compactMobile
    ? "min-h-[40px] min-w-[40px] md:min-h-0 md:min-w-0 px-2.5 py-1 rounded-md text-[13px] font-medium transition-[background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
    : "px-2.5 py-1 rounded-md text-[13px] font-medium transition-[background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer";

  return (
    <div className="flex items-center p-0.5 rounded-lg bg-[var(--surface)] border border-[var(--border-subtle)]">
      <button
        type="button"
        onClick={() => setLanguage("es")}
        aria-label="Cambiar idioma a Español"
        aria-pressed={language === "es"}
        className={`${buttonBase} ${
          language === "es"
            ? "bg-[var(--surface-elevated)] text-[var(--accent-soft)] shadow-sm"
            : "text-zinc-400 hover:text-zinc-200"
        }`}
      >
        ES
      </button>
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-label="Switch language to English"
        aria-pressed={language === "en"}
        className={`${buttonBase} ${
          language === "en"
            ? "bg-[var(--surface-elevated)] text-[var(--accent-soft)] shadow-sm"
            : "text-zinc-400 hover:text-zinc-200"
        }`}
      >
        EN
      </button>
    </div>
  );
}

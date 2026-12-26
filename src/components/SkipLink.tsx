"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function SkipLink() {
  const { language } = useLanguage();

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[var(--md-primary)] focus:text-[var(--md-on-primary)] focus:font-semibold focus:text-sm focus:shadow-lg"
    >
      {language === "es" ? "Ir al contenido principal" : "Skip to main content"}
    </a>
  );
}

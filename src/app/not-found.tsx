"use client";

import React from "react";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Logo from "@/components/Logo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";
import { M3Button } from "@/components/ui/M3Button";

export default function NotFound() {
  const { language } = useLanguage();

  return (
    <div className="relative min-h-screen bg-[var(--md-surface)] text-[var(--md-on-surface)] flex flex-col items-center justify-center px-4 text-center">
      <div className="absolute top-4 right-4 sm:top-6 sm:right-8 flex items-center gap-2">
        <ThemeSwitcher compactMobile />
        <LanguageSwitcher compactMobile />
      </div>
      <Logo className="w-12 h-12 mb-6" />
      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--md-on-surface)] tracking-tight mb-3">
        {language === "es"
          ? "Esta ruta no existe"
          : "This route does not exist"}
      </h1>
      <p className="text-sm text-[var(--md-on-surface-variant)] max-w-md mb-8 leading-relaxed">
        {language === "es"
          ? "El recurso que buscas fue movido o no está disponible. Puedes volver al inicio del portafolio."
          : "The resource you are looking for was moved or is unavailable. You can return to the portfolio home page."}
      </p>
      <M3Button variant="filled" href="/">
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>{language === "es" ? "Volver al inicio" : "Back to home"}</span>
      </M3Button>
    </div>
  );
}

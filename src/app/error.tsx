"use client";

import React, { useEffect } from "react";
import { RotateCcw, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Logo from "@/components/Logo";
import { M3Button } from "@/components/ui/M3Button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { language } = useLanguage();

  useEffect(() => {
    console.error("Application route error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[var(--md-surface)] text-[var(--md-on-surface)] flex flex-col items-center justify-center px-4 text-center">
      <Logo className="w-12 h-12 mb-6" />
      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--md-on-surface)] tracking-tight mb-3">
        {language === "es"
          ? "Algo salió mal al cargar esta vista"
          : "Something went wrong loading this view"}
      </h1>
      <p className="text-sm text-[var(--md-on-surface-variant)] max-w-md mb-8 leading-relaxed">
        {language === "es"
          ? "Ocurrió un error temporal en la aplicación. Puedes intentar recargar la vista o volver al inicio."
          : "A temporary application error occurred. You can retry rendering this view or return to the home page."}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <M3Button variant="filled" onClick={reset}>
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{language === "es" ? "Reintentar" : "Try again"}</span>
        </M3Button>
        <M3Button variant="outlined" href="/">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{language === "es" ? "Volver al inicio" : "Back to home"}</span>
        </M3Button>
      </div>
    </div>
  );
}

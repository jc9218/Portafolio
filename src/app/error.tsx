"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Logo from "@/components/Logo";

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
    <div className="min-h-screen bg-[var(--background)] text-zinc-100 flex flex-col items-center justify-center px-4 text-center">
      <Logo className="w-12 h-12 mb-6" />
      <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3">
        {language === "es"
          ? "Algo salió mal al cargar esta vista"
          : "Something went wrong loading this view"}
      </h1>
      <p className="text-sm text-zinc-400 max-w-md mb-8 leading-relaxed">
        {language === "es"
          ? "Ocurrió un error temporal en la aplicación. Puedes intentar recargar la vista o volver al inicio."
          : "A temporary application error occurred. You can retry rendering this view or return to the home page."}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-soft)] text-[var(--accent-contrast)] font-semibold text-sm transition-colors shadow-sm cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{language === "es" ? "Reintentar" : "Try again"}</span>
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 hover:text-white font-medium text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{language === "es" ? "Volver al inicio" : "Back to home"}</span>
        </Link>
      </div>
    </div>
  );
}

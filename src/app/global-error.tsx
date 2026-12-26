"use client";

import React, { useEffect } from "react";
import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Critical global error:", error);
  }, [error]);

  return (
    <html lang="es" className="dark">
      <body className="min-h-screen bg-[#0b0d12] text-[var(--md-on-surface,#f2f4f8)] antialiased flex flex-col items-center justify-center px-4 text-center font-sans">
        <h1 className="text-3xl font-bold text-[var(--md-on-surface,#f2f4f8)] tracking-tight mb-3">
          Ocurrió un error crítico / Critical Error
        </h1>
        <p className="text-sm text-[var(--md-on-surface-variant,#a6aec0)] max-w-md mb-8 leading-relaxed">
          No fue posible renderizar el layout principal. Intenta recargar la aplicación.
          {" / "}
          Unable to render the main layout. Please try reloading the application.
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--md-primary,#34d399)] text-[var(--md-on-primary,#042016)] font-semibold text-sm hover:brightness-110 transition-[filter] cursor-pointer"
        >
          Reintentar / Retry
        </button>
      </body>
    </html>
  );
}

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
      <body className="min-h-screen bg-[#090a0f] text-zinc-100 antialiased flex flex-col items-center justify-center px-4 text-center font-sans">
        <h1 className="text-3xl font-bold text-white tracking-tight mb-3">
          Ocurrió un error crítico / Critical Error
        </h1>
        <p className="text-sm text-zinc-400 max-w-md mb-8 leading-relaxed">
          No fue posible renderizar el layout principal. Intenta recargar la aplicación.
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent,#10b981)] hover:bg-[var(--accent-soft,#34d399)] text-[var(--accent-contrast,#090a0f)] font-semibold text-sm transition-colors cursor-pointer"
        >
          Reintentar / Retry
        </button>
      </body>
    </html>
  );
}

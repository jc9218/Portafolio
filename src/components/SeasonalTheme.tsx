"use client";

import { useEffect } from "react";
import { getSeasonalPaletteById, resolveClientSeasonalTheme } from "@/config/seasonal";

function buildFaviconDataUri(backgroundHex: string, accentHex: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><path d="M 51.5 19.7 L 56.7 6.5 L 71.3 6.5 L 76.5 19.7 L 86.5 23.9 L 99.5 18.2 L 109.8 28.5 L 104.1 41.5 L 108.3 51.5 L 121.5 56.7 L 121.5 71.3 L 108.3 76.5 L 104.1 86.5 L 109.8 99.5 L 99.5 109.8 L 86.5 104.1 L 76.5 108.3 L 71.3 121.5 L 56.7 121.5 L 51.5 108.3 L 41.5 104.1 L 28.5 109.8 L 18.2 99.5 L 23.9 86.5 L 19.7 76.5 L 6.5 71.3 L 6.5 56.7 L 19.7 51.5 L 23.9 41.5 L 18.2 28.5 L 28.5 18.2 L 41.5 23.9 Z" fill="${backgroundHex}" stroke="${accentHex}" stroke-width="5" stroke-linejoin="round"/><path d="M 34 51 L 23 64 L 34 77" fill="none" stroke="${accentHex}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M 45 44 L 57 44 M 53 44 L 53 74 A 9 9 0 0 1 40 82" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M 68 44 L 68 82 L 84 82" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M 94 51 L 105 64 L 94 77" fill="none" stroke="${accentHex}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/**
 * Applies the active seasonal palette via `data-season` on <html>
 * and syncs the browser tab favicon to match the seasonal accent color.
 */
export function SeasonalTheme() {
  useEffect(() => {
    const syncSeason = () => {
      const palette = getSeasonalPaletteById(resolveClientSeasonalTheme());
      if (palette.id === "default") {
        delete document.documentElement.dataset.season;
      } else {
        document.documentElement.dataset.season = palette.id;
      }

      const faviconHref = buildFaviconDataUri(palette.background, palette.accent);
      const existingIcons = document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]');
      if (existingIcons.length > 0) {
        const primary = existingIcons[0];
        primary.type = "image/svg+xml";
        primary.removeAttribute("sizes");
        primary.dataset.seasonal = "true";
        primary.href = faviconHref;
        for (let i = 1; i < existingIcons.length; i += 1) {
          existingIcons[i].remove();
        }
      } else {
        const link = document.createElement("link");
        link.rel = "icon";
        link.type = "image/svg+xml";
        link.dataset.seasonal = "true";
        link.href = faviconHref;
        document.head.appendChild(link);
      }
    };

    syncSeason();
    window.addEventListener("popstate", syncSeason);
    return () => window.removeEventListener("popstate", syncSeason);
  }, []);

  return null;
}

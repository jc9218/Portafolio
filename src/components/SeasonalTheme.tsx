"use client";

import { useEffect } from "react";
import { getSeasonalTheme } from "@/config/seasonal";

/**
 * Applies a subtle, restrained seasonal palette token via `data-season` on <html>.
 * Zero visual clutter, zero animations, pure CSS custom-property theming.
 */
export function SeasonalTheme() {
  useEffect(() => {
    const season = getSeasonalTheme();
    if (season === "default") {
      delete document.documentElement.dataset.season;
    } else {
      document.documentElement.dataset.season = season;
    }
  }, []);

  return null;
}

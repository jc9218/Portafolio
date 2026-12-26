"use client";

import { useSyncExternalStore } from "react";
import {
  getSeasonalPaletteById,
  resolveClientSeasonalTheme,
  SeasonalPalette,
  SeasonalThemeId,
} from "@/config/seasonal";

function subscribeSeason(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

/**
 * SSR-safe hook resolving the active seasonal palette on the client
 * without triggering cascading renders inside useEffect.
 */
export function useSeasonalPalette(): SeasonalPalette {
  const seasonId = useSyncExternalStore<SeasonalThemeId>(
    subscribeSeason,
    () => resolveClientSeasonalTheme(),
    () => "default"
  );

  return getSeasonalPaletteById(seasonId);
}

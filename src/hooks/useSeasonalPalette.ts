"use client";

import { useSyncExternalStore } from "react";
import {
  getSeasonalPaletteById,
  resolveClientSeasonalTheme,
  SeasonalPalette,
  SeasonalThemeId,
} from "@/config/seasonal";

const emptySubscribe = () => () => {};

/**
 * SSR-safe hook resolving the active seasonal palette on the client
 * without triggering cascading renders inside useEffect.
 */
export function useSeasonalPalette(): SeasonalPalette {
  const seasonId = useSyncExternalStore<SeasonalThemeId>(
    emptySubscribe,
    () => resolveClientSeasonalTheme(),
    () => "default"
  );

  return getSeasonalPaletteById(seasonId);
}

"use client";

import { useSyncExternalStore } from "react";
import { getSeasonalPalette, SeasonalPalette, SeasonalThemeId } from "@/config/seasonal";

const emptySubscribe = () => () => {};

/**
 * SSR-safe hook resolving the active seasonal palette on the client
 * without triggering cascading renders inside useEffect.
 */
export function useSeasonalPalette(): SeasonalPalette {
  const seasonId = useSyncExternalStore<SeasonalThemeId>(
    emptySubscribe,
    () => getSeasonalPalette().id,
    () => "default"
  );

  return seasonId === "default" ? getSeasonalPalette(new Date(2026, 4, 15)) : getSeasonalPalette();
}

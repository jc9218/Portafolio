export type SeasonalThemeId = "default" | "christmas" | "new-year" | "autumn";

export interface SeasonalPalette {
  id: SeasonalThemeId;
  accent: string;
  accentSoft: string;
  accentTint: string;
  confettiColors: string[];
}

const SEASONAL_PALETTES: Record<SeasonalThemeId, SeasonalPalette> = {
  default: {
    id: "default",
    accent: "#10b981",
    accentSoft: "#34d399",
    accentTint: "rgba(16, 185, 129, 0.16)",
    confettiColors: ["#10b981", "#34d399", "#6ee7b7", "#a7f3d0"],
  },
  christmas: {
    id: "christmas",
    accent: "#d4af37",
    accentSoft: "#ebd078",
    accentTint: "rgba(212, 175, 55, 0.16)",
    confettiColors: ["#d4af37", "#ebd078", "#10b981", "#f4f4f5"],
  },
  "new-year": {
    id: "new-year",
    accent: "#e2e8f0",
    accentSoft: "#f8fafc",
    accentTint: "rgba(226, 232, 240, 0.14)",
    confettiColors: ["#e2e8f0", "#f8fafc", "#f3d37a", "#94a3b8"],
  },
  autumn: {
    id: "autumn",
    accent: "#f59e0b",
    accentSoft: "#fbbf24",
    accentTint: "rgba(245, 158, 11, 0.16)",
    confettiColors: ["#f59e0b", "#fbbf24", "#fcd34d", "#fde68a"],
  },
};

/**
 * Resolves a restrained, elegant seasonal palette from the current date.
 * - Dec 1 - Dec 26: "christmas" (Pine & Champagne Gold)
 * - Dec 27 - Jan 6: "new-year" (Midnight Platinum & Champagne)
 * - Oct 24 - Nov 2: "autumn" (Obsidian & Warm Amber)
 * - Remainder of year: "default" (Architectural Emerald)
 */
export function getSeasonalTheme(date: Date = new Date()): SeasonalThemeId {
  const month = date.getMonth() + 1; // 1-12
  const day = date.getDate(); // 1-31

  if (month === 12 && day >= 1 && day <= 26) {
    return "christmas";
  }

  if ((month === 12 && day >= 27) || (month === 1 && day <= 6)) {
    return "new-year";
  }

  if ((month === 10 && day >= 24) || (month === 11 && day <= 2)) {
    return "autumn";
  }

  return "default";
}

export function getSeasonalPalette(date: Date = new Date()): SeasonalPalette {
  return SEASONAL_PALETTES[getSeasonalTheme(date)];
}

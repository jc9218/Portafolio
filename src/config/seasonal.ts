export type SeasonalThemeId = "default" | "christmas" | "new-year" | "autumn";

/**
 * Resolves a restrained, elegant seasonal palette from the current date.
 * - Dec 1 – Dec 26: "christmas" (Pine & Champagne Gold)
 * - Dec 27 – Jan 6: "new-year" (Midnight Platinum & Champagne)
 * - Oct 24 – Nov 2: "autumn" (Obsidian & Warm Amber)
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

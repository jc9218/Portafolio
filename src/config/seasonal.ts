export type SeasonalThemeId =
  | "default"
  | "christmas"
  | "new-year"
  | "halloween"
  | "valentine";

export interface SeasonalPalette {
  id: SeasonalThemeId;
  background: string;
  surface: string;
  accent: string;
  accentSoft: string;
  accentTint: string;
  confettiColors: string[];
  greeting?: {
    es: string;
    en: string;
  };
}

const SEASONAL_PALETTES: Record<SeasonalThemeId, SeasonalPalette> = {
  default: {
    id: "default",
    background: "#0b0d12",
    surface: "#11141c",
    accent: "#34d399",
    accentSoft: "#a7f3d0",
    accentTint: "rgba(16, 185, 129, 0.16)",
    confettiColors: ["#10b981", "#34d399", "#6ee7b7", "#a7f3d0"],
  },
  christmas: {
    id: "christmas",
    background: "#06120d",
    surface: "#091a13",
    accent: "#e11d48",
    accentSoft: "#fb7185",
    accentTint: "rgba(225, 29, 72, 0.16)",
    confettiColors: ["#e11d48", "#fb7185", "#10b981", "#e2e8f0", "#ffffff"],
    greeting: {
      es: "Edición de Navidad · Felices fiestas",
      en: "Christmas Edition · Happy Holidays",
    },
  },
  "new-year": {
    id: "new-year",
    background: "#070914",
    surface: "#0b0f20",
    accent: "#93c5fd",
    accentSoft: "#dbeafe",
    accentTint: "rgba(147, 197, 253, 0.16)",
    confettiColors: ["#93c5fd", "#dbeafe", "#e2e8f0", "#ffffff"],
    greeting: {
      es: "Edición de Año Nuevo · Próspero año",
      en: "New Year Edition · Best wishes ahead",
    },
  },
  halloween: {
    id: "halloween",
    background: "#0e0712",
    surface: "#140a1a",
    accent: "#f97316",
    accentSoft: "#fb923c",
    accentTint: "rgba(249, 115, 22, 0.18)",
    confettiColors: ["#f97316", "#fb923c", "#a855f7", "#e9d5ff"],
    greeting: {
      es: "Edición de Halloween",
      en: "Halloween Edition",
    },
  },
  valentine: {
    id: "valentine",
    background: "#12070c",
    surface: "#1d0c14",
    accent: "#fb7185",
    accentSoft: "#fda4af",
    accentTint: "rgba(251, 113, 133, 0.18)",
    confettiColors: ["#fb7185", "#fda4af", "#f43f5e", "#ffe4e6"],
    greeting: {
      es: "Edición de San Valentín",
      en: "Valentine's Edition",
    },
  },
};

const SEASONAL_TIME_ZONE = "America/Bogota";

function getMonthDayInTimeZone(date: Date, timeZone: string): { month: number; day: number } {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      month: "numeric",
      day: "numeric",
    }).formatToParts(date);
    const month = Number(parts.find((p) => p.type === "month")?.value);
    const day = Number(parts.find((p) => p.type === "day")?.value);
    if (Number.isInteger(month) && Number.isInteger(day)) {
      return { month, day };
    }
  } catch {
    // Fall back to local date parts if Intl timezone lookup is unavailable
  }
  return { month: date.getMonth() + 1, day: date.getDate() };
}

/**
 * Resolves the active seasonal theme automatically from the current calendar date
 * in America/Bogota (UTC-5):
 * - Feb 10 - Feb 16: "valentine"
 * - Oct 20 - Nov 2:  "halloween"
 * - Dec 1  - Dec 26: "christmas"
 * - Dec 27 - Jan 6:  "new-year"
 * - Remainder:       "default"
 */
export function getSeasonalTheme(
  date: Date = new Date(),
  timeZone: string = SEASONAL_TIME_ZONE
): SeasonalThemeId {
  const { month, day } = getMonthDayInTimeZone(date, timeZone);

  if (month === 2 && day >= 10 && day <= 16) {
    return "valentine";
  }

  if ((month === 10 && day >= 20) || (month === 11 && day <= 2)) {
    return "halloween";
  }

  if (month === 12 && day >= 1 && day <= 26) {
    return "christmas";
  }

  if ((month === 12 && day >= 27) || (month === 1 && day <= 6)) {
    return "new-year";
  }

  return "default";
}

export function getSeasonalPaletteById(id: SeasonalThemeId): SeasonalPalette {
  return SEASONAL_PALETTES[id];
}

export function getSeasonalPalette(date: Date = new Date()): SeasonalPalette {
  return SEASONAL_PALETTES[getSeasonalTheme(date)];
}

/**
 * Resolves the seasonal theme on the client, allowing a private `?season=<id>`
 * URL query override for owner preview without exposing any public UI switcher.
 */
export function resolveClientSeasonalTheme(): SeasonalThemeId {
  if (typeof window !== "undefined") {
    const param = new URLSearchParams(window.location.search).get("season");
    if (param && Object.prototype.hasOwnProperty.call(SEASONAL_PALETTES, param)) {
      return param as SeasonalThemeId;
    }
  }
  return getSeasonalTheme();
}

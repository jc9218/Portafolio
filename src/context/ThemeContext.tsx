"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

export type ThemePreference = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

const STORAGE_KEY = "portfolio_theme";
const LIGHT_THEME_COLOR = "#f5f7fa";
const DARK_THEME_COLOR = "#0b0d12";

interface ThemeContextType {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setPreference: (pref: ThemePreference) => void;
  cycleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function readStoredPreference(): ThemePreference {
  if (typeof window === "undefined") return "system";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "system" || saved === "light" || saved === "dark") {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted privacy contexts
  }
  return "system";
}

function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function resolveTheme(preference: ThemePreference): ResolvedTheme {
  return preference === "system" ? getSystemTheme() : preference;
}

function subscribeTheme(callback: () => void): () => void {
  listeners.add(callback);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      callback();
    }
  };

  const mediaQuery =
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-color-scheme: dark)")
      : null;

  const handleMediaChange = () => {
    if (readStoredPreference() === "system") {
      callback();
    }
  };

  window.addEventListener("storage", handleStorage);
  mediaQuery?.addEventListener("change", handleMediaChange);

  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
    mediaQuery?.removeEventListener("change", handleMediaChange);
  };
}

function applyThemeToDocument(preference: ThemePreference, resolved: ResolvedTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.theme = resolved;
  root.classList.toggle("dark", resolved === "dark");

  const metaTags = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]');
  if (metaTags.length === 0) return;

  if (preference === "system" && metaTags.length >= 2) {
    metaTags[0].setAttribute("media", "(prefers-color-scheme: light)");
    metaTags[0].content = LIGHT_THEME_COLOR;
    metaTags[1].setAttribute("media", "(prefers-color-scheme: dark)");
    metaTags[1].content = DARK_THEME_COLOR;
  } else {
    const color = resolved === "light" ? LIGHT_THEME_COLOR : DARK_THEME_COLOR;
    metaTags.forEach((tag) => {
      tag.removeAttribute("media");
      tag.content = color;
    });
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const preference = useSyncExternalStore<ThemePreference>(
    subscribeTheme,
    readStoredPreference,
    () => "system"
  );
  const resolvedTheme = useSyncExternalStore<ResolvedTheme>(
    subscribeTheme,
    () => resolveTheme(readStoredPreference()),
    () => "dark"
  );
  const [announcement, setAnnouncement] = useState<string>("");

  useEffect(() => {
    applyThemeToDocument(preference, resolvedTheme);
  }, [preference, resolvedTheme]);

  const setPreference = useCallback((pref: ThemePreference) => {
    try {
      localStorage.setItem(STORAGE_KEY, pref);
    } catch {
      // Ignore storage write errors in restricted privacy contexts
    }
    const nextResolved = resolveTheme(pref);
    applyThemeToDocument(pref, nextResolved);
    notifyListeners();

    const activeLang =
      typeof document !== "undefined" && document.documentElement.lang === "en"
        ? "en"
        : "es";
    const labels: Record<ThemePreference, { es: string; en: string }> = {
      system: { es: "Tema activo: Sistema", en: "Active theme: System" },
      light: { es: "Tema activo: Claro", en: "Active theme: Light" },
      dark: { es: "Tema activo: Oscuro", en: "Active theme: Dark" },
    };
    setAnnouncement(labels[pref][activeLang]);
  }, []);

  const cycleTheme = useCallback(() => {
    const order: ThemePreference[] = ["system", "light", "dark"];
    const nextIndex = (order.indexOf(preference) + 1) % order.length;
    setPreference(order[nextIndex]);
  }, [preference, setPreference]);

  const contextValue = useMemo(
    () => ({ preference, resolvedTheme, setPreference, cycleTheme }),
    [preference, resolvedTheme, setPreference, cycleTheme]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
      <span role="status" aria-live="polite" className="sr-only">
        {announcement}
      </span>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

export type ThemePreference = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

const STORAGE_KEY = "portfolio_theme";

interface ThemeContextType {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setPreference: (pref: ThemePreference) => void;
  cycleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyThemeToDocument(resolved: ResolvedTheme) {
  const root = document.documentElement;
  root.dataset.theme = resolved;
  root.classList.toggle("dark", resolved === "dark");

  const metaThemeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.content = resolved === "light" ? "#f5f7fa" : "#0b0d12";
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>("system");
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>("dark");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let initialPref: ThemePreference = "system";
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "system" || saved === "light" || saved === "dark") {
        initialPref = saved;
      }
    } catch {
      // Ignore storage access errors in restricted privacy contexts
    }

    const initialResolved: ResolvedTheme =
      initialPref === "system" ? getSystemTheme() : initialPref;

    applyThemeToDocument(initialResolved);

    queueMicrotask(() => {
      setPreferenceState(initialPref);
      setResolvedTheme(initialResolved);
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    const resolved: ResolvedTheme =
      preference === "system" ? getSystemTheme() : preference;
    applyThemeToDocument(resolved);
    queueMicrotask(() => {
      setResolvedTheme(resolved);
    });

    if (preference !== "system") return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (event: MediaQueryListEvent) => {
      const next: ResolvedTheme = event.matches ? "dark" : "light";
      applyThemeToDocument(next);
      setResolvedTheme(next);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [preference, hydrated]);

  const setPreference = useCallback((pref: ThemePreference) => {
    setPreferenceState(pref);
    const nextResolved: ResolvedTheme = pref === "system" ? getSystemTheme() : pref;
    setResolvedTheme(nextResolved);
    applyThemeToDocument(nextResolved);
    try {
      localStorage.setItem(STORAGE_KEY, pref);
    } catch {
      // Ignore storage write errors in restricted privacy contexts
    }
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

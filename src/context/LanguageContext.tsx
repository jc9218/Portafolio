"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useMemo,
  useSyncExternalStore,
} from "react";
import { usePathname } from "next/navigation";
import { Language } from "@/data/portfolio";

const STORAGE_KEY = "portfolio_lang";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function readStoredLanguage(): Language {
  if (typeof window === "undefined") return "es";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "es" || saved === "en") {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted privacy contexts
  }
  return "es";
}

function subscribeLanguage(callback: () => void): () => void {
  listeners.add(callback);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const language = useSyncExternalStore<Language>(
    subscribeLanguage,
    readStoredLanguage,
    () => "es"
  );

  useEffect(() => {
    document.documentElement.lang = language;
    if (pathname === "/") {
      document.title =
        language === "es"
          ? "Juan Camilo López Espitia | Desarrollador Full Stack & Tech Lead"
          : "Juan Camilo López Espitia | Fullstack Developer & Technical Lead";
    }
  }, [language, pathname]);

  const handleSetLanguage = useCallback((lang: Language) => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors in restricted privacy contexts
    }
    notifyListeners();
  }, []);

  const contextValue = useMemo(
    () => ({ language, setLanguage: handleSetLanguage }),
    [language, handleSetLanguage]
  );

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

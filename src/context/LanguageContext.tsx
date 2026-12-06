"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Language } from "@/data/portfolio";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("es");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("portfolio_lang") as Language | null;
      if (saved === "es" || saved === "en") {
        queueMicrotask(() => {
          setLanguage(saved);
        });
      }
    } catch {
      // Ignore storage access errors in restricted privacy contexts
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === "es"
        ? "Juan Camilo López Espitia | Desarrollador Full Stack & Tech Lead"
        : "Juan Camilo López Espitia | Fullstack Developer & Technical Lead";
  }, [language]);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    try {
      localStorage.setItem("portfolio_lang", lang);
    } catch {
      // Ignore storage write errors in restricted privacy contexts
    }
  };

  const toggleLanguage = () => {
    const nextLang = language === "es" ? "en" : "es";
    handleSetLanguage(nextLang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, toggleLanguage }}>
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

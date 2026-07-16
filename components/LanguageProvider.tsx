"use client";

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { Language, translations } from "@/lib/translations";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: (typeof translations)[Language];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = "vedrocare-language";
const languageListeners = new Set<() => void>();

function isLanguage(value: string | null): value is Language {
  return value === "en" || value === "hi";
}

function getLanguageSnapshot(): Language {
  if (typeof window === "undefined") return "en";

  const savedLanguage = window.localStorage.getItem(STORAGE_KEY);
  return isLanguage(savedLanguage) ? savedLanguage : "en";
}

function subscribeToLanguage(onStoreChange: () => void) {
  languageListeners.add(onStoreChange);

  function handleStorage(event: StorageEvent) {
    if (event.key === STORAGE_KEY) {
      onStoreChange();
    }
  }

  window.addEventListener("storage", handleStorage);

  return () => {
    languageListeners.delete(onStoreChange);
    window.removeEventListener("storage", handleStorage);
  };
}

function updateStoredLanguage(language: Language) {
  window.localStorage.setItem(STORAGE_KEY, language);
  languageListeners.forEach((listener) => listener());
}

export default function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore<Language>(subscribeToLanguage, getLanguageSnapshot, () => "en");

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo<LanguageContextValue>(() => {
    return {
      language,
      setLanguage: updateStoredLanguage,
      toggleLanguage: () => updateStoredLanguage(language === "en" ? "hi" : "en"),
      t: translations[language],
    };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}

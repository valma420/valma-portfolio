"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import type { Language } from "@/lib/projects/types";

const storageKey = "valma.language.v1";
const changeEvent = "valma-language-change";
let sessionLanguage: Language | null = null;

function readLanguage(): Language {
  if (sessionLanguage) return sessionLanguage;
  try {
    const saved = window.localStorage.getItem(storageKey);
    return saved === "es" || saved === "en" ? saved : "en";
  } catch {
    return "en";
  }
}

function subscribe(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === storageKey || event.key === null) onChange();
  };
  window.addEventListener(changeEvent, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(changeEvent, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function toggleLanguage() {
  sessionLanguage = readLanguage() === "en" ? "es" : "en";
  try {
    window.localStorage.setItem(storageKey, sessionLanguage);
    sessionLanguage = null;
  } catch {
    // Keep the choice for client navigation when browser storage is unavailable.
  }
  window.dispatchEvent(new Event(changeEvent));
}

const LanguageContext = createContext<{ language: Language; toggleLanguage: () => void } | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(subscribe, readLanguage, () => "en" as const);
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  return <LanguageContext.Provider value={{ language, toggleLanguage }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage requires LanguageProvider");
  return context;
}

export function usePageMetadata(title: string, description?: string) {
  const { language } = useLanguage();
  const localizedDescription = description ?? (language === "es" ? "Portfolio de diseño gráfico de Valentina Massó." : "Valentina Massó’s graphic design portfolio.");
  useEffect(() => {
    const update = () => {
      if (document.title !== title) document.title = title;
      const meta = document.querySelector('meta[name="description"]');
      if (meta?.getAttribute("content") !== localizedDescription) meta?.setAttribute("content", localizedDescription);
    };
    update();
    // Next can stream the route's default metadata after the translated page mounts.
    const observer = new MutationObserver(update);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["content"] });
    return () => observer.disconnect();
  }, [title, localizedDescription]);
}

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import { translations, type Dict, type Lang } from "./translations";

const STORAGE_KEY = "lang";

type Ctx = {
  lang: Lang;
  dir: "ltr" | "rtl";
  t: Dict;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
};

const LanguageContext = createContext<Ctx | null>(null);

const listeners = new Set<() => void>();

function readLang(): Lang {
  try {
    // 1) ?lang=ar|en in the URL (handy for sharing an Arabic link with a client)
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (fromUrl === "ar" || fromUrl === "en") return fromUrl;
    // 2) the visitor's previous choice
    return window.localStorage.getItem(STORAGE_KEY) === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

// Server (and first hydration pass) always renders English; the client then
// switches to the saved language without a hydration mismatch.
const getServerSnapshot = (): Lang => "en";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, getServerSnapshot);
  const dir = lang === "ar" ? "rtl" : "ltr";

  const setLang = useCallback((next: Lang) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      // keep a shared ?lang= link in sync so it doesn't override the choice
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", next);
        window.history.replaceState(null, "", url);
      }
    } catch {
      /* storage can be blocked (private mode) – the switch still works for this visit */
    }
    listeners.forEach((fn) => fn());
  }, []);

  const toggleLang = useCallback(
    () => setLang(lang === "ar" ? "en" : "ar"),
    [lang, setLang]
  );

  // Reflect the language on <html> so CSS ([dir="rtl"], [lang="ar"]) can react.
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
  }, [lang, dir]);

  const value = useMemo<Ctx>(
    () => ({ lang, dir, t: translations[lang], setLang, toggleLang }),
    [lang, dir, setLang, toggleLang]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLang(): Ctx {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}

/** Shortcut: just the strings for the current language. */
export function useT(): Dict {
  return useLang().t;
}

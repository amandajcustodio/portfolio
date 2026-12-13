"use client";

import { useSyncExternalStore } from "react";
import { dictionaries, locales, type Locale } from "@/i18n/dictionaries";

// Theme and language: saved in localStorage and applied to <html> (data-theme / lang)

export type Theme = "dark" | "light";

import { LOCALE_KEY, THEME_KEY } from "./preferences-script";

const CHANGE_EVENT = "preferences-change";

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function readStorage(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // private mode: keep only for this visit
  }
}

function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "dark" as Theme);

  const setTheme = (next: Theme) => {
    document.documentElement.dataset.theme = next;
    writeStorage(THEME_KEY, next);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  return { theme, setTheme };
}

function isLocale(value: string | null): value is Locale {
  return locales.includes(value as Locale);
}

function getLocale(): Locale {
  const stored = readStorage(LOCALE_KEY);
  return isLocale(stored) ? stored : "en";
}

export function useLocale() {
  const locale = useSyncExternalStore(subscribe, getLocale, () => "en" as Locale);

  const setLocale = (next: Locale) => {
    writeStorage(LOCALE_KEY, next);
    document.documentElement.lang = dictionaries[next].htmlLang;
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  return { locale, setLocale, t: dictionaries[locale] };
}

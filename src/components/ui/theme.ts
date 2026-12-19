'use client';

import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

const STORAGE_KEY = "theme";
const DEFAULT_THEME: Theme = "dark";

/**
 * Runs in <head> before first paint (rendered by the server layout) so the
 * saved theme is applied without a flash. Replaces the script next-themes
 * injected from a client component, which React 19 warns about.
 */
export const themeInitScript = `try{var t=localStorage.getItem("${STORAGE_KEY}");if(t!=="light"&&t!=="dark")t="${DEFAULT_THEME}";document.documentElement.classList.toggle("light",t==="light");document.documentElement.style.colorScheme=t}catch(e){}`;

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function getSnapshot(): Theme {
  return window.document.documentElement.classList.contains("light") ? "light" : "dark";
}

const getServerSnapshot = (): Theme => DEFAULT_THEME;

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setTheme = (next: Theme) => {
    const root = window.document.documentElement;
    root.classList.toggle("light", next === "light");
    root.style.colorScheme = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage unavailable (private mode): the theme still applies for this visit
    }
    listeners.forEach((l) => l());
  };

  return { theme, resolvedTheme: theme, setTheme };
}

"use client";
import { useSyncExternalStore } from "react";

export const THEMES = {
  garden: { label: "Garden", bg: "#F3F6F2" },
  aurora: { label: "Aurora", bg: "#0B0D14" },
} as const;

export type ThemeKey = keyof typeof THEMES;
const KEY = "unmuddled:theme";

/**
 * Runs in <head> before first paint so the right theme shows straight away.
 * Kept as a string because it must run before React loads.
 */
export const THEME_BOOT_SCRIPT = `(function(){var t="garden";try{if(localStorage.getItem("${KEY}")==="aurora")t="aurora"}catch(e){}document.documentElement.dataset.theme=t;var m=document.getElementById("theme-color");if(m)m.setAttribute("content",t==="aurora"?"${THEMES.aurora.bg}":"${THEMES.garden.bg}")})();`;

const listeners = new Set<() => void>();
const current = (): ThemeKey => (document.documentElement.dataset.theme === "aurora" ? "aurora" : "garden");

export function setTheme(t: ThemeKey) {
  document.documentElement.dataset.theme = t;
  document.getElementById("theme-color")?.setAttribute("content", THEMES[t].bg);
  try {
    localStorage.setItem(KEY, t);
  } catch {
    /* storage blocked: the theme still applies for this visit */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

/** The active theme, or null during the static render. */
export function useTheme(): ThemeKey | null {
  return useSyncExternalStore<ThemeKey | null>(subscribe, current, () => null);
}

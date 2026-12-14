"use client";
import { useSyncExternalStore } from "react";

export const THEMES = {
  light: { label: "Light", bg: "#F2F2F4" },
  dark: { label: "Black", bg: "#000000" },
} as const;

export type ThemeKey = keyof typeof THEMES;
const KEY = "unmuddled:theme";

/**
 * Runs in <head> before first paint so the right theme shows straight away.
 * Kept as a string because it must run before React loads.
 */
export const THEME_BOOT_SCRIPT = `(function(){var t="light";try{var s=localStorage.getItem("${KEY}");if(s==="dark"||s==="aurora")t="dark"}catch(e){}document.documentElement.dataset.theme=t;var m=document.getElementById("theme-color");if(m)m.setAttribute("content",t==="dark"?"${THEMES.dark.bg}":"${THEMES.light.bg}")})();`;

const listeners = new Set<() => void>();
const current = (): ThemeKey => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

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

"use client";
import { useSyncExternalStore } from "react";

export const THEMES = {
  garden: {
    label: "Garden",
    line: "Calm and alive. Your garden grows with every Drop.",
    bg: "#F3F6F2",
    accent: "#2F6B4F",
    a2: "#F2C94C",
  },
  arcade: {
    label: "Arcade",
    line: "Bold and bouncy. Streaks, levels and quick wins.",
    bg: "#F7F7FB",
    accent: "#5B3DF5",
    a2: "#FF8A3D",
  },
  aurora: {
    label: "Aurora",
    line: "Dark and glowing. Close your three rings each day.",
    bg: "#0B0D14",
    accent: "#2DE2C3",
    a2: "#A78BFA",
  },
} as const;

export type ThemeKey = keyof typeof THEMES;
export const THEME_KEYS = Object.keys(THEMES) as ThemeKey[];
const KEY = "unmuddled:theme";

/**
 * Runs in <head> before first paint so the right theme shows straight away.
 * Kept as a string because it must run before React loads.
 */
export const THEME_BOOT_SCRIPT = `(function(){var t="garden";try{var s=localStorage.getItem("${KEY}");if(s==="arcade"||s==="aurora")t=s}catch(e){}document.documentElement.dataset.theme=t;var c={garden:"${THEMES.garden.bg}",arcade:"${THEMES.arcade.bg}",aurora:"${THEMES.aurora.bg}"}[t];var m=document.getElementById("theme-color");if(m)m.setAttribute("content",c)})();`;

const listeners = new Set<() => void>();

function current(): ThemeKey {
  const t = document.documentElement.dataset.theme;
  return t === "arcade" || t === "aurora" ? t : "garden";
}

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

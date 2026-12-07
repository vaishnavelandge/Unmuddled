"use client";
import { setTheme, useTheme } from "@/lib/theme";

/** One-tap switch between Garden (light) and Aurora (dark). */
export function ThemeSwitch() {
  const theme = useTheme();
  const dark = theme === "aurora";
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "garden" : "aurora")}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="lift flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink"
    >
      {dark ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
        </svg>
      )}
    </button>
  );
}

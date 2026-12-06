"use client";
import { setTheme, THEME_KEYS, THEMES, useTheme } from "@/lib/theme";

/** Three-dot theme switch in the header. */
export function ThemeSwitch() {
  const active = useTheme();
  return (
    <div role="group" aria-label="Theme" className="flex gap-1 rounded-full bg-soft p-1">
      {THEME_KEYS.map((k) => {
        const on = active === k;
        return (
          <button
            key={k}
            type="button"
            onClick={() => setTheme(k)}
            aria-label={`Use the ${THEMES[k].label} theme`}
            aria-pressed={on}
            className={`flex size-11 items-center justify-center rounded-full transition-colors ${on ? "bg-surface shadow-[0_1px_4px_rgba(0,0,0,.18)]" : ""}`}
          >
            <span
              aria-hidden="true"
              className="block size-3.5 rounded-full"
              style={{ background: THEMES[k].accent, boxShadow: `5px 0 0 -1px ${THEMES[k].a2}` }}
            />
          </button>
        );
      })}
    </div>
  );
}

/** Larger cards for You → Look and feel. */
export function ThemeCards() {
  const active = useTheme();
  return (
    <div className="flex flex-col gap-2.5" role="group" aria-label="Look and feel">
      {THEME_KEYS.map((k) => {
        const x = THEMES[k];
        const on = active === k;
        return (
          <button
            key={k}
            type="button"
            onClick={() => setTheme(k)}
            aria-pressed={on}
            className={`flex min-h-16 w-full items-center gap-3.5 rounded-2xl border-2 bg-surface px-3.5 py-3 text-left ${on ? "border-accent" : "border-line"}`}
          >
            <span className="flex flex-none gap-1.5" aria-hidden="true">
              {[x.bg, x.accent, x.a2].map((c) => (
                <span key={c} className="block size-[18px] rounded-full border border-black/10" style={{ background: c }} />
              ))}
            </span>
            <span>
              <span className="block font-bold">{x.label}</span>
              <span className="block text-[13px] text-muted">{x.line}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

import type { Metadata } from "next";
import { contrast } from "@/lib/contrast";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { StyleguideLive } from "@/components/StyleguideLive";

export const metadata: Metadata = { title: "Style guide", robots: { index: false } };

// Each pair is [label, foreground, background] as the app actually uses it.
const PAIRS = {
  Light: [
    ["Ink on bg", "#0B0B0C", "#F2F2F4"],
    ["Ink on surface", "#0B0B0C", "#FFFFFF"],
    ["Muted on bg", "#5F6067", "#F2F2F4"],
    ["Muted on surface", "#5F6067", "#FFFFFF"],
    ["Muted on soft", "#5F6067", "#E8E8EC"],
    ["White on accent (buttons)", "#FFFFFF", "#0B0B0C"],
    ["Question: bg on ink (home circle)", "#F2F2F4", "#0B0B0C"],
    ["Wrong on surface", "#C23B3B", "#FFFFFF"],
    ["Not-checked stamp: bg on wrong", "#F2F2F4", "#C23B3B"],
    ["NEW badge: dark on pollen", "#1A1A1A", "#F2C94C"],
  ],
  Black: [
    ["Ink on bg", "#FFFFFF", "#000000"],
    ["Ink on surface", "#FFFFFF", "#141415"],
    ["Muted on bg", "#A3A3A8", "#000000"],
    ["Muted on surface", "#A3A3A8", "#141415"],
    ["Muted on soft", "#A3A3A8", "#1F1F21"],
    ["Black on accent (buttons)", "#000000", "#FFFFFF"],
    ["Wrong on surface", "#FF7A7A", "#141415"],
    ["Not-checked stamp: bg on wrong", "#000000", "#FF7A7A"],
  ],
} as const;

const rating = (r: number) => (r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA large only" : "Fails");

export default function Page() {
  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="display text-[34px]">Style guide</h1>
        <ThemeSwitch />
      </div>
      <p className="mb-6 text-muted">
        One app, two themes. Switch above: everything below follows the theme tokens in <code>app/globals.css</code>.
      </p>

      <StyleguideLive />

      <section className="border-t border-line py-6">
        <h2 className="step-label mb-4">Contrast in every theme (WCAG 2)</h2>
        <div className="grid gap-4">
          {Object.entries(PAIRS).map(([theme, pairs]) => (
            <div key={theme} className="card overflow-hidden">
              <h3 className="border-b border-line px-4 py-2.5 font-bold">{theme}</h3>
              <ul className="divide-y divide-line text-[14px]">
                {pairs.map(([label, fg, bg]) => {
                  const r = contrast(fg, bg);
                  return (
                    <li key={label} className="flex items-center gap-3 px-4 py-2">
                      <span className="flex h-7 w-12 flex-none items-center justify-center rounded-md text-[13px] font-bold" style={{ background: bg, color: fg }}>
                        Aa
                      </span>
                      <span className="flex-1">{label}</span>
                      <span className="font-mono">{r.toFixed(2)}:1</span>
                      <span className={`w-24 text-right font-semibold ${r < 4.5 ? "text-wrong" : ""}`}>{rating(r)}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

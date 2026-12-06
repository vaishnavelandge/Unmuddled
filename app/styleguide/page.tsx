import type { Metadata } from "next";
import { contrast } from "@/lib/contrast";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { StyleguideLive } from "@/components/StyleguideLive";

export const metadata: Metadata = { title: "Style guide", robots: { index: false } };

// Each pair is [label, foreground, background] as the app actually uses it.
const PAIRS = {
  Garden: [
    ["Ink on bg", "#12241D", "#F3F6F2"],
    ["Ink on surface", "#12241D", "#FFFFFF"],
    ["Muted on bg", "#4A5D55", "#F3F6F2"],
    ["Muted on surface", "#4A5D55", "#FFFFFF"],
    ["Muted on soft", "#4A5D55", "#E4EEE7"],
    ["White on accent (buttons)", "#FFFFFF", "#2F6B4F"],
    ["Accent text on surface", "#2F6B4F", "#FFFFFF"],
    ["Accent text on soft (active tab)", "#2F6B4F", "#E4EEE7"],
    ["Wrong on surface", "#C23B3B", "#FFFFFF"],
    ["Stamp: bg on ink", "#F3F6F2", "#12241D"],
  ],
  Arcade: [
    ["Ink on bg", "#121018", "#F7F7FB"],
    ["Ink on surface", "#121018", "#FFFFFF"],
    ["Muted on bg", "#524E66", "#F7F7FB"],
    ["Muted on surface", "#524E66", "#FFFFFF"],
    ["Muted on soft", "#524E66", "#ECE8FF"],
    ["White on accent (buttons)", "#FFFFFF", "#5B3DF5"],
    ["Accent text on surface", "#5B3DF5", "#FFFFFF"],
    ["Accent text on soft (active tab)", "#5B3DF5", "#ECE8FF"],
    ["Wrong on surface", "#C9302C", "#FFFFFF"],
    ["Stamp: bg on ink", "#F7F7FB", "#121018"],
  ],
  Aurora: [
    ["Ink on bg", "#F2F4FA", "#0B0D14"],
    ["Ink on surface", "#F2F4FA", "#161A24"],
    ["Muted on bg", "#A3ABBF", "#0B0D14"],
    ["Muted on surface", "#A3ABBF", "#161A24"],
    ["Muted on soft", "#A3ABBF", "#1F2533"],
    ["Dark on accent (buttons)", "#0B0D14", "#2DE2C3"],
    ["Accent text on surface", "#2DE2C3", "#161A24"],
    ["Accent text on soft (active tab)", "#2DE2C3", "#1F2533"],
    ["Wrong on surface", "#FF7A7A", "#161A24"],
    ["Stamp: bg on ink", "#0B0D14", "#F2F4FA"],
  ],
} as const;

const rating = (r: number) => (r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA large only" : "Fails");

export default function Page() {
  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="display text-[34px] leading-tight">Style guide</h1>
        <ThemeSwitch />
      </div>
      <p className="mb-6 text-muted">
        One app, three themes. Switch above: everything below follows the theme tokens in <code>app/globals.css</code>.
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

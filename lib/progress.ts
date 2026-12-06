"use client";
// What the person has done, kept on this device only.
import { createStore } from "./storage";

export type DropProgress = {
  /** Opened the Drop (closes the Learn ring) */
  learned?: boolean;
  /** Copied the try-it prompt (half the Try ring) */
  copied?: boolean;
  /** Index of the check-yourself option they picked */
  picked?: number;
  correct?: boolean;
  /** London date they marked it done */
  doneOn?: string;
};
export type Progress = Record<string, DropProgress>;

const store = createStore<Progress>("unmuddled:progress", (raw) => {
  const v = raw ? JSON.parse(raw) : {};
  return v && typeof v === "object" && !Array.isArray(v) ? (v as Progress) : {};
});

export const useProgress = store.useValue;

function update(n: number, patch: Partial<DropProgress> | ((p: DropProgress) => Partial<DropProgress>)) {
  const all = store.get();
  const prev = all[n] ?? {};
  const next = { ...prev, ...(typeof patch === "function" ? patch(prev) : patch) };
  if (JSON.stringify(next) === JSON.stringify(prev)) return;
  store.set({ ...all, [n]: next });
}

export const markLearned = (n: number) => update(n, { learned: true });
export const markCopied = (n: number) => update(n, { copied: true });
export const markAnswered = (n: number, picked: number, correct: boolean) =>
  update(n, (p) => (p.picked === undefined ? { picked, correct } : {}));
export const toggleDone = (n: number, today: string) =>
  update(n, (p) => ({ doneOn: p.doneOn ? undefined : today, learned: true }));

// ---------- What the progress pictures show ----------

export const XP = { perDrop: 50, correctBonus: 10, perLevel: 300 };

export function summary(p: Progress, today: string) {
  const entries = Object.values(p);
  const done = entries.filter((d) => d.doneOn);
  const xp = done.length * XP.perDrop + entries.filter((d) => d.correct).length * XP.correctBonus;
  return {
    doneCount: done.length,
    xp,
    level: Math.floor(xp / XP.perLevel) + 1,
    xpInLevel: xp % XP.perLevel,
    streak: streak(new Set(done.map((d) => d.doneOn!)), today),
  };
}

/** Days in a row with a finished Drop, ending today (or yesterday, so a streak isn't lost before today's Drop). */
export function streak(days: Set<string>, today: string): number {
  const d = new Date(today + "T12:00:00Z");
  if (!days.has(today)) d.setUTCDate(d.getUTCDate() - 1);
  let n = 0;
  while (days.has(d.toISOString().slice(0, 10))) {
    n++;
    d.setUTCDate(d.getUTCDate() - 1);
  }
  return n;
}

/** Learn, Try and Check for one Drop, each 0 to 1. Marking it done closes all three. */
export function rings(d: DropProgress | undefined) {
  if (!d) return { learn: 0, try: 0, check: 0 };
  if (d.doneOn) return { learn: 1, try: 1, check: 1 };
  return { learn: d.learned ? 1 : 0, try: d.copied ? 0.5 : 0, check: d.picked !== undefined ? 1 : 0 };
}

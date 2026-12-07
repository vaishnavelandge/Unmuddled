"use client";
// Small on/off facts about this device (install card dismissed, visit count).
const P = "unmuddled:";
export function getFlag(k: string): string | null {
  try {
    return localStorage.getItem(P + k);
  } catch {
    return null;
  }
}
export function setFlag(k: string, v: string) {
  try {
    localStorage.setItem(P + k, v);
  } catch {
    /* storage blocked */
  }
}

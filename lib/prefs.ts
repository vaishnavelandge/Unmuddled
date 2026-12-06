"use client";
// Preferences live only on this device, in local storage. Every access is wrapped
// in try/catch because storage can be blocked (private mode, strict settings).
import { useSyncExternalStore } from "react";
import { ROLES, TOOLS, type Role, type Tool } from "./drop-schema";

export type Comfort = 1 | 2 | 3;
export type Prefs = { role: Role; comfort: Comfort; tools: Tool[] };

export const DEFAULT_PREFS: Prefs = { role: "other", comfort: 2, tools: [] };
const KEY = "unmuddled:prefs";

export const ROLE_LABELS: Record<Role, string> = {
  operations: "Operations",
  finance: "Finance",
  people: "People / HR",
  marketing: "Marketing and comms",
  sales: "Sales and account management",
  projects: "Project and programme management",
  other: "Something else",
};

export const COMFORT_LABELS: Record<Comfort, string> = {
  1: "I've barely tried it",
  2: "I use ChatGPT now and then",
  3: "I use AI for work every week",
};

export const TOOL_LABELS: Record<Tool, string> = {
  copilot: "Microsoft Copilot",
  chatgpt: "ChatGPT",
  gemini: "Gemini",
  claude: "Claude",
};

function sanitize(v: unknown): Prefs | null {
  if (!v || typeof v !== "object") return null;
  const o = v as Record<string, unknown>;
  const role = ROLES.includes(o.role as Role) ? (o.role as Role) : null;
  const comfort = [1, 2, 3].includes(o.comfort as number) ? (o.comfort as Comfort) : null;
  const tools = Array.isArray(o.tools) ? (o.tools.filter((t) => TOOLS.includes(t as Tool)) as Tool[]) : [];
  if (!role || !comfort) return null;
  return { role, comfort, tools };
}

let cachedRaw: string | null | undefined;
let cachedPrefs: Prefs | null = null;

/** Saved prefs, or null if the person hasn't onboarded (or storage is unavailable). */
export function readPrefs(): Prefs | null {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    raw = memoryFallback;
  }
  if (raw === cachedRaw) return cachedPrefs;
  cachedRaw = raw;
  try {
    cachedPrefs = raw ? sanitize(JSON.parse(raw)) : null;
  } catch {
    cachedPrefs = null;
  }
  return cachedPrefs;
}

// If storage is blocked, answers still work for this visit.
let memoryFallback: string | null = null;
const listeners = new Set<() => void>();

export function savePrefs(p: Prefs) {
  const raw = JSON.stringify(p);
  memoryFallback = raw;
  try {
    window.localStorage.setItem(KEY, raw);
  } catch {
    /* storage unavailable: keep the in-memory copy */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => e.key === KEY && cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

const UNKNOWN = "unknown" as const;

/**
 * Returns "unknown" during the static render and first hydration pass,
 * then the saved prefs (or null when not onboarded).
 */
export function usePrefs(): Prefs | null | typeof UNKNOWN {
  return useSyncExternalStore<Prefs | null | typeof UNKNOWN>(subscribe, readPrefs, () => UNKNOWN);
}

/** Small safe wrappers for other per-device flags. */
export function getFlag(key: string): string | null {
  try {
    return window.localStorage.getItem("unmuddled:" + key);
  } catch {
    return null;
  }
}
export function setFlag(key: string, value: string) {
  try {
    window.localStorage.setItem("unmuddled:" + key, value);
  } catch {
    /* ignore */
  }
}

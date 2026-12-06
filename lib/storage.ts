"use client";
// Tiny helper for per-device state that React components subscribe to.
// Every storage access is wrapped in try/catch: storage can be blocked (private mode,
// strict settings). If it is, state still works for this visit, in memory.
import { useSyncExternalStore } from "react";

export function createStore<T>(key: string, parse: (raw: string | null) => T) {
  let memory: string | null = null;
  let lastRaw: string | null | undefined;
  let lastValue: T;
  const listeners = new Set<() => void>();

  function readRaw(): string | null {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return memory;
    }
  }

  function get(): T {
    const raw = readRaw();
    if (raw !== lastRaw) {
      lastRaw = raw;
      try {
        lastValue = parse(raw);
      } catch {
        lastValue = parse(null);
      }
    }
    return lastValue;
  }

  function set(value: T) {
    const raw = JSON.stringify(value);
    memory = raw;
    try {
      window.localStorage.setItem(key, raw);
    } catch {
      /* storage unavailable: keep the in-memory copy */
    }
    listeners.forEach((l) => l());
  }

  function subscribe(cb: () => void) {
    listeners.add(cb);
    const onStorage = (e: StorageEvent) => e.key === key && cb();
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(cb);
      window.removeEventListener("storage", onStorage);
    };
  }

  /** null during the static render, then the stored value. */
  function useValue(): T | null {
    return useSyncExternalStore<T | null>(subscribe, get, () => null);
  }

  return { get, set, subscribe, useValue };
}

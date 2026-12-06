"use client";
import { useSyncExternalStore } from "react";
import { londonToday } from "./dates";

const noop = () => () => {};

/** Today's London date, or null during the static render (the server can't know "today"). */
export function useToday(): string | null {
  return useSyncExternalStore(noop, () => londonToday(), () => null);
}

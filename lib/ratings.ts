"use client";
import { createStore } from "./storage";

/** Comfort ratings (1-5) per feature, keyed "toolId/featureId". Saved on this device only. */
type Ratings = Record<string, number>;

const store = createStore<Ratings>("unmuddled:ratings", (raw) => {
  const v = raw ? JSON.parse(raw) : {};
  return v && typeof v === "object" ? (v as Ratings) : {};
});

export const useRatings = store.useValue;

export function setRating(toolId: string, featureId: string, n: number) {
  store.set({ ...store.get(), [`${toolId}/${featureId}`]: n });
}

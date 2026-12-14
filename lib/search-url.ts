"use client";

/**
 * Put the search words in the address (?q=) without a page load.
 * Next.js keeps useSearchParams in step with history.replaceState.
 */
export function setSearchQuery(q: string) {
  const qs = new URLSearchParams(location.search);
  if (q) qs.set("q", q);
  else qs.delete("q");
  const s = qs.toString();
  history.replaceState(null, "", s ? `/explore/?${s}` : "/explore/");
}

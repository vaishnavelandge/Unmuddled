import { CATEGORIES, type ToolSummary } from "./tool-schema";

const STOP = new Set(["i", "want", "to", "a", "an", "the", "my", "me", "for", "of", "and", "or", "how", "do", "with", "in", "on", "it", "some", "this", "that", "make", "help", "tool", "ai", "app"]);

/** Plain word match, best match first. "make slides" finds the Slides tools. */
export function searchTools(tools: ToolSummary[], q: string) {
  const words = q
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 1 && !STOP.has(w))
    .map((w) => w.replace(/(ing|es|s)$/, ""));
  if (!words.length) return tools;
  return tools
    .map((t) => {
      const name = t.name.toLowerCase();
      const cat = CATEGORIES[t.category].toLowerCase();
      // A word in the text counts 1; in the category, 3; in the name, 4.
      const score = words.reduce((n, w) => n + (t.searchText.includes(w) ? 1 : 0) + (cat.includes(w) ? 3 : 0) + (name.includes(w) ? 4 : 0), 0);
      return { t, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.t);
}


// Turns one row of the Unmuddled tool list sheet into tool-file fields. Kept separate so it can be tested.
import { CATEGORIES, type Category } from "../lib/tool-schema.ts";

const BY_LABEL = Object.fromEntries(Object.entries(CATEGORIES).map(([k, v]) => [v.toLowerCase(), k])) as Record<string, Category>;

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** "Gemini Notebook (was NotebookLM)" → name "Gemini Notebook", aka ["NotebookLM"]. */
export function splitName(raw: string) {
  const m = raw.match(/^(.*?)\s*\(was ([^)]+)\)\s*$/i);
  return m ? { name: m[1].trim(), aka: [m[2].trim()] } : { name: raw.trim(), aka: [] as string[] };
}

export type RowResult =
  | { kind: "tool"; id: string; fields: Record<string, unknown> }
  | { kind: "remove"; id: string; name: string; reason: string }
  | { kind: "error"; name: string; message: string };

export function rowToTool(r: Record<string, string>): RowResult {
  const { name, aka } = splitName(r["Tool"] ?? "");
  if (!name) return { kind: "error", name: "(blank)", message: "no tool name" };
  const id = slugify(name);
  const status = (r["Checked?"] ?? "").toLowerCase();
  if (status === "remove") return { kind: "remove", id, name, reason: r["Notes"] ?? "" };

  const category = BY_LABEL[(r["Category"] ?? "").toLowerCase()];
  if (!category) return { kind: "error", name, message: `unknown category "${r["Category"]}"` };
  const priceRaw = (r["Price"] ?? "").toLowerCase();
  const price = ["free", "freemium", "paid"].includes(priceRaw) ? priceRaw : "NEEDS CHECK";
  const pickRaw = (r["Main pick or similar"] ?? "").toLowerCase();
  const pick = pickRaw.startsWith("main") ? "main" : "similar";
  const checked = status === "checked" && /^\d{4}-\d{2}-\d{2}$/.test(r["Checked on"] ?? "");
  const source = r["Checked against"] || r["Link"];

  return {
    kind: "tool",
    id,
    fields: {
      id,
      name,
      aka,
      url: r["Link"],
      category,
      price,
      one_liner: r["What it does (simple)"],
      job: r["Job it does"],
      pick,
      pick_if: r["Pick this if…"] || r["Pick this if..."],
      notes: r["Notes"] ?? "",
      checked_on: checked ? r["Checked on"] : "",
      sources: source ? [source] : [],
    },
  };
}

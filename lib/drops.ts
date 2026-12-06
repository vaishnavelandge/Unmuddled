// Server-only: reads and validates every Drop at build time.
// Any invalid file throws, which stops `next build`.
import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { dropSchema, type Drop } from "./drop-schema";

const DIR = path.join(process.cwd(), "content", "drops");

let cache: Drop[] | null = null;

export function getAllDrops(): Drop[] {
  if (cache) return cache;
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".json")).sort();
  const drops: Drop[] = [];
  const errors: string[] = [];

  for (const file of files) {
    let raw: unknown;
    try {
      raw = JSON.parse(fs.readFileSync(path.join(DIR, file), "utf8"));
    } catch (e) {
      errors.push(`${file}: not valid JSON (${(e as Error).message})`);
      continue;
    }
    const result = dropSchema.safeParse(raw);
    if (!result.success) {
      errors.push(`${file}:\n${z.prettifyError(result.error)}`);
      continue;
    }
    drops.push(result.data);
  }

  const seen = new Map<number, number>();
  for (const d of drops) seen.set(d.number, (seen.get(d.number) ?? 0) + 1);
  for (const [n, count] of seen) if (count > 1) errors.push(`Drop number ${n} is used ${count} times`);

  if (errors.length) {
    throw new Error(`Invalid Drop content in content/drops:\n\n${errors.join("\n\n")}`);
  }
  if (!drops.length) throw new Error("content/drops has no Drops. Add at least one.");

  cache = drops.sort((a, b) => a.number - b.number);
  return cache;
}

export function getDrop(number: number): Drop | undefined {
  return getAllDrops().find((d) => d.number === number);
}

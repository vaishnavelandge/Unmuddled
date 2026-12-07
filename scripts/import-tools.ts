// npm run import-tools: content/tools.csv (exported from the Unmuddled tool list sheet) → content/tools/*.json.
// - Sheet columns overwrite the matching fields. Anything the sheet doesn't have (like-you're-10,
//   steps, features, lessons, models, added_on) is kept from the existing file.
// - New tools get today's London date as added_on, so they show as NEW.
// - Rows marked "Remove", and files for tools no longer in the sheet, are deleted.
import { existsSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ToolSchema } from "../lib/tool-schema.ts";
import { londonToday } from "../lib/dates.ts";
import { csvRecords } from "./csv.ts";
import { rowToTool } from "./import-lib.ts";

const root = join(import.meta.dirname, "..");
const dir = join(root, "content/tools");
const csvPath = process.argv[2] ?? join(root, "content/tools.csv");
const today = londonToday();

const records = csvRecords(readFileSync(csvPath, "utf8"));
const keep = new Set<string>();
let added = 0;
let updated = 0;
const problems: string[] = [];
const removed: string[] = [];

for (const r of records) {
  const res = rowToTool(r);
  if (res.kind === "error") {
    problems.push(`${res.name}: ${res.message}`);
    continue;
  }
  const file = join(dir, `${res.id}.json`);
  if (res.kind === "remove") {
    if (existsSync(file)) unlinkSync(file);
    removed.push(`${res.name} (marked Remove${res.reason ? `: ${res.reason}` : ""})`);
    continue;
  }
  if (keep.has(res.id)) {
    problems.push(`${res.fields.name}: appears twice in the sheet`);
    continue;
  }
  keep.add(res.id);
  const existing = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : null;
  const merged = { ...existing, ...res.fields, added_on: existing?.added_on ?? today };
  delete merged.sample; // checked sheet rows are never samples
  const parsed = ToolSchema.safeParse(merged);
  if (!parsed.success) {
    problems.push(`${res.fields.name}: ${parsed.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`);
    continue;
  }
  writeFileSync(file, JSON.stringify(merged, null, 2) + "\n");
  if (existing) updated++;
  else added++;
}

for (const f of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
  if (!keep.has(f.replace(/\.json$/, ""))) {
    unlinkSync(join(dir, f));
    removed.push(`${f} (not in the sheet)`);
  }
}

console.log(`${records.length} rows: ${added} new, ${updated} updated, ${removed.length} removed.`);
for (const r of removed) console.log(`- removed ${r}`);
for (const p of problems) console.log(`✗ ${p}`);
process.exit(problems.length ? 1 : 0);

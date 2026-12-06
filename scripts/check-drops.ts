// npm run check-drops — schema validation plus content rules for every file in content/drops.
// Exits with code 1 if anything fails, so the pull request check goes red.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { lintDrop } from "./drop-lint.ts";

const dir = join(import.meta.dirname, "..", "content", "drops");
const files = readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
let errors = 0;
let warnings = 0;
const numbers = new Map<number, string>();
const dates = new Map<string, string>();

for (const file of files) {
  let raw: unknown;
  try {
    raw = JSON.parse(readFileSync(join(dir, file), "utf8"));
  } catch (e) {
    console.log(`✕ ${file}\n    error: not valid JSON (${(e as Error).message})`);
    errors++;
    continue;
  }
  const { drop, findings } = lintDrop(raw);
  if (drop) {
    const expected = `${String(drop.number).padStart(3, "0")}.json`;
    if (file !== expected) findings.push({ level: "error", message: `file should be named ${expected}` });
    const dupN = numbers.get(drop.number);
    if (dupN) findings.push({ level: "error", message: `number ${drop.number} is also used by ${dupN}` });
    numbers.set(drop.number, file);
    const dupD = dates.get(drop.publish_date);
    if (dupD) findings.push({ level: "warning", message: `${drop.publish_date} already has a Drop (${dupD})` });
    dates.set(drop.publish_date, file);
  }
  const e = findings.filter((f) => f.level === "error");
  const w = findings.filter((f) => f.level === "warning");
  errors += e.length;
  warnings += w.length;
  console.log(`${e.length ? "✕" : "✓"} ${file}${drop?.sample ? " (sample)" : ""}`);
  for (const f of findings) console.log(`    ${f.level}: ${f.message}`);
}

console.log(`\n${files.length} Drops checked: ${errors} errors, ${warnings} warnings.`);
process.exit(errors ? 1 : 0);

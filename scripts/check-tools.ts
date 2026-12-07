// npm run check-tools: fails if any tool file is invalid, still says NEEDS CHECK, or hasn't been checked.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { lintTool } from "./tool-lint.ts";

const dir = join(import.meta.dirname, "../content/tools");
const files = readdirSync(dir).filter((f) => f.endsWith(".json"));
let errors = 0;
let warnings = 0;

for (const f of files) {
  for (const x of lintTool(f, readFileSync(join(dir, f), "utf8"))) {
    if (x.level === "error") errors++;
    else warnings++;
    console.log(`${x.level === "error" ? "✗" : "!"} ${f}: ${x.message}`);
  }
}
console.log(`\n${files.length} tools checked: ${errors} errors, ${warnings} warnings.`);
if (warnings && !errors) console.log("Warnings are for SAMPLE files. Replace them with real, checked tools before launch.");
process.exit(errors ? 1 : 0);

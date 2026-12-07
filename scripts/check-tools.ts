// npm run check-tools: fails if any tool or guide file is invalid, still says NEEDS CHECK, or hasn't been checked.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { lintTool } from "./tool-lint.ts";
import { lintGuide } from "./guide-lint.ts";

const root = join(import.meta.dirname, "../content");
const jsonIn = (d: string) => (existsSync(join(root, d)) ? readdirSync(join(root, d)).filter((f) => f.endsWith(".json")) : []);
const toolFiles = jsonIn("tools");
const guideFiles = jsonIn("guides");
const toolIds = new Set(toolFiles.map((f) => f.replace(/\.json$/, "")));
let errors = 0;
let warnings = 0;

function report(where: string, findings: { level: string; message: string }[]) {
  for (const x of findings) {
    if (x.level === "error") errors++;
    else warnings++;
    console.log(`${x.level === "error" ? "✗" : "!"} ${where}: ${x.message}`);
  }
}

for (const f of toolFiles) report(`tools/${f}`, lintTool(f, readFileSync(join(root, "tools", f), "utf8")));
for (const f of guideFiles) report(`guides/${f}`, lintGuide(f, readFileSync(join(root, "guides", f), "utf8"), toolIds));

console.log(`\n${toolFiles.length} tools and ${guideFiles.length} guides checked: ${errors} errors, ${warnings} warnings.`);
if (warnings && !errors) console.log("Warnings are for SAMPLE files. Replace them with real, checked tools before launch.");
process.exit(errors ? 1 : 0);

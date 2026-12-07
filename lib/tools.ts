// Build-time only: reads content/tools/*.json and stops the build if any file is invalid.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { ToolSchema, type Tool } from "./tool-schema";

const DIR = join(process.cwd(), "content/tools");
let cache: Tool[] | null = null;

export function getAllTools(): Tool[] {
  if (cache) return cache;
  const tools = readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const parsed = ToolSchema.safeParse(JSON.parse(readFileSync(join(DIR, f), "utf8")));
      if (!parsed.success) {
        throw new Error(`content/tools/${f} is invalid:\n${parsed.error.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`).join("\n")}`);
      }
      if (`${parsed.data.id}.json` !== f) throw new Error(`content/tools/${f}: id "${parsed.data.id}" must match the file name`);
      return parsed.data;
    });
  cache = tools.sort((a, b) => a.name.localeCompare(b.name));
  return cache;
}

export function getTool(id: string): Tool | undefined {
  return getAllTools().find((t) => t.id === id);
}

// Build-time only: reads content/guides/*.json and stops the build if any file is invalid.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { GuideSchema, type Guide } from "./guide-schema";

const DIR = join(process.cwd(), "content/guides");
let cache: Map<string, Guide> | null = null;

function load(): Map<string, Guide> {
  if (cache) return cache;
  cache = new Map();
  if (!existsSync(DIR)) return cache;
  for (const f of readdirSync(DIR).filter((f) => f.endsWith(".json"))) {
    const parsed = GuideSchema.safeParse(JSON.parse(readFileSync(join(DIR, f), "utf8")));
    if (!parsed.success) {
      throw new Error(`content/guides/${f} is invalid:\n${parsed.error.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`).join("\n")}`);
    }
    if (`${parsed.data.toolId}.json` !== f) throw new Error(`content/guides/${f}: toolId "${parsed.data.toolId}" must match the file name`);
    cache.set(parsed.data.toolId, parsed.data);
  }
  return cache;
}

export const getGuide = (toolId: string) => load().get(toolId);
export const getAllGuides = () => [...load().values()];
export const guideIds = () => new Set(load().keys());

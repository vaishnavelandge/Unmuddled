// Rules for content/guides/*.json, run by `npm run check-tools`.
import { GuideSchema } from "../lib/guide-schema.ts";
import type { Finding } from "./tool-lint.ts";

export function lintGuide(fileName: string, raw: string, toolIds: Set<string>): Finding[] {
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch (e) {
    return [{ level: "error", message: `not valid JSON: ${(e as Error).message}` }];
  }
  const parsed = GuideSchema.safeParse(json);
  if (!parsed.success) {
    return parsed.error.issues.map((i) => ({ level: "error" as const, message: `${i.path.join(".") || "file"}: ${i.message}` }));
  }
  const g = parsed.data;
  const out: Finding[] = [];
  if (`${g.toolId}.json` !== fileName) out.push({ level: "error", message: `toolId "${g.toolId}" must match the file name` });
  if (!toolIds.has(g.toolId)) out.push({ level: "error", message: `no tool called "${g.toolId}" in content/tools/` });
  if (raw.includes("NEEDS CHECK")) out.push({ level: "error", message: "still contains NEEDS CHECK" });
  return out;
}

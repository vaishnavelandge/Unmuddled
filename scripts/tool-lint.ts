// The rules behind `npm run check-tools`, kept separate so they can be tested.
import { ToolSchema } from "../lib/tool-schema.ts";

export type Finding = { level: "error" | "warning"; message: string };

/** Checks one tool file. Sample files get warnings instead of errors for unchecked content. */
export function lintTool(fileName: string, raw: string): Finding[] {
  const out: Finding[] = [];
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch (e) {
    return [{ level: "error", message: `not valid JSON: ${(e as Error).message}` }];
  }
  const parsed = ToolSchema.safeParse(json);
  if (!parsed.success) {
    return parsed.error.issues.map((i) => ({ level: "error" as const, message: `${i.path.join(".") || "file"}: ${i.message}` }));
  }
  const t = parsed.data;
  const unchecked: Finding["level"] = t.sample ? "warning" : "error";

  if (`${t.id}.json` !== fileName) out.push({ level: "error", message: `id "${t.id}" must match the file name` });
  if (raw.includes("NEEDS CHECK")) out.push({ level: unchecked, message: "still contains NEEDS CHECK" });
  if (!t.checked_on) out.push({ level: unchecked, message: "checked_on is empty: check the card against the tool's own site, then add the date" });
  for (const u of [t.url, ...t.sources]) {
    if (!u.startsWith("https://")) out.push({ level: "error", message: `${u} should start with https://` });
  }
  for (const f of [...t.basic, ...t.advanced]) {
    if (f.sample) out.push({ level: "warning", message: `feature "${f.name}" is a sample lesson: check it against the tool before removing "sample"` });
  }
  return out;
}

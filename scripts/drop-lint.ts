// Content rules every Drop must pass before it's merged. Shared by check-drops and its test.
import { dropSchema, type Drop } from "../lib/drop-schema.ts";

export const BANNED = ["revolutionary", "game-changer", "game changer", "unlock", "supercharge"];
export const WHATS_NEW_WORDS = { min: 60, max: 90 };

export type Finding = { level: "error" | "warning"; message: string };

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const sentences = (s: string) => s.split(/(?<=[.!?])\s+(?=[A-Z0-9"'“‘(])/).filter((x) => x.trim()).length;

function allStrings(v: unknown, path = ""): [string, string][] {
  if (typeof v === "string") return [[path, v]];
  if (Array.isArray(v)) return v.flatMap((x, i) => allStrings(x, `${path}[${i}]`));
  if (v && typeof v === "object") return Object.entries(v).flatMap(([k, x]) => allStrings(x, path ? `${path}.${k}` : k));
  return [];
}

export function lintDrop(raw: unknown): { drop: Drop | null; findings: Finding[] } {
  const findings: Finding[] = [];
  const parsed = dropSchema.safeParse(raw);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      findings.push({ level: "error", message: `${issue.path.join(".") || "(file)"}: ${issue.message}` });
    }
    return { drop: null, findings };
  }
  const d = parsed.data;

  for (const [path, text] of allStrings(d)) {
    if (/NEEDS CHECK/i.test(text)) findings.push({ level: "error", message: `${path}: still says NEEDS CHECK` });
    for (const w of BANNED) {
      const re = new RegExp(`\\b${w.replace(/[-\s]/g, "[-\\s]?")}\\w*`, "i");
      if (re.test(text)) findings.push({ level: "error", message: `${path}: uses the banned word "${w}"` });
    }
  }

  const n = words(d.whats_new.body);
  if (n < WHATS_NEW_WORDS.min || n > WHATS_NEW_WORDS.max) {
    findings.push({ level: "error", message: `whats_new.body: ${n} words (needs ${WHATS_NEW_WORDS.min}-${WHATS_NEW_WORDS.max})` });
  }

  for (const [role, text] of Object.entries(d.why_it_matters)) {
    const s = sentences(text);
    if (s < 2 || s > 3) findings.push({ level: "warning", message: `why_it_matters.${role}: ${s} sentences (aim for 2-3)` });
  }

  if (!d.checked_on) findings.push({ level: "error", message: "checked_on is empty: run the try-it yourself, then add the date you checked it" });
  if (!d.checked_by.trim()) findings.push({ level: "error", message: "checked_by is empty" });
  if (d.checked_on && d.checked_on < d.whats_new.source_published) {
    findings.push({ level: "error", message: "checked_on is earlier than the source's publish date" });
  }
  if (d.whats_new.source_published > d.publish_date) {
    findings.push({ level: "warning", message: "the source is dated after the Drop's publish_date" });
  }
  if (/example\.com/i.test(d.whats_new.source_url) && !d.sample) {
    findings.push({ level: "error", message: "whats_new.source_url is still a placeholder" });
  }
  return { drop: d, findings };
}

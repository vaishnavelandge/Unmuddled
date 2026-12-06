import { TOOLS, type Drop, type Tool } from "./drop-schema";

type Variant = Drop["try_it"]["tool_variants"]["free_default"];

/** The try-it variant to show: the first allowed tool this Drop covers, else the free default. */
export function pickVariant(drop: Drop, allowed: Tool[]): { key: Tool | "free_default"; variant: Variant } {
  const v = drop.try_it.tool_variants;
  for (const t of TOOLS) {
    const variant = v[t];
    if (allowed.includes(t) && variant) return { key: t, variant };
  }
  return { key: "free_default", variant: v.free_default };
}

/** Every variant the Drop has, in display order. */
export function allVariants(drop: Drop): { key: Tool | "free_default"; variant: Variant }[] {
  const v = drop.try_it.tool_variants;
  const out: { key: Tool | "free_default"; variant: Variant }[] = [];
  for (const t of TOOLS) {
    const variant = v[t];
    if (variant) out.push({ key: t, variant });
  }
  out.push({ key: "free_default", variant: v.free_default });
  return out;
}

import type { Drop } from "./drop-schema";

/** The small slice of each Drop that lists (Path, Library) need. */
export type DropSummary = {
  number: number;
  headline: string;
  publish_date: string;
  kind: Drop["kind"];
  unit: string;
  tasks: Drop["tasks"];
  tools: string[];
  searchText: string;
};

export function toSummary(d: Drop): DropSummary {
  const v = d.try_it.tool_variants;
  const tools = (["copilot", "chatgpt", "gemini", "claude"] as const).filter((k) => v[k]).map((k) => v[k]!.name.replace("Microsoft ", ""));
  return {
    number: d.number,
    headline: d.headline,
    publish_date: d.publish_date,
    kind: d.kind,
    unit: d.unit,
    tasks: d.tasks,
    tools,
    searchText: [d.headline, d.whats_new.body, d.unit, d.tasks.join(" "), d.try_it.prompt].join(" ").toLowerCase(),
  };
}

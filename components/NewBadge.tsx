"use client";
import { isRecent } from "@/lib/dates";
import { LAUNCH_DATE } from "@/lib/tool-schema";
import { useToday } from "@/lib/use-today";

/** How long a tool counts as new: the NEW badge and the New this week page both use it. */
export const NEW_DAYS = 7;

/** True for tools added after launch, in the last `days` days. Uses the browser's date: no rebuild needed. */
export function isNewTool(addedOn: string, today: string, days: number) {
  return addedOn > LAUNCH_DATE && isRecent(addedOn, today, days);
}

/** "NEW" for tools added in the last 7 days. */
export function NewBadge({ addedOn }: { addedOn: string }) {
  const today = useToday();
  if (!today || !isNewTool(addedOn, today, NEW_DAYS)) return null;
  return <span className="rounded-full bg-a2 px-2 py-0.5 font-mono text-[11px] font-bold text-[#1a1a1a]">NEW</span>;
}

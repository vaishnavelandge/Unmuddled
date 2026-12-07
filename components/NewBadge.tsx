"use client";
import { isRecent } from "@/lib/dates";
import { useToday } from "@/lib/use-today";

/** "NEW" for tools added in the last 14 days. Worked out in the browser, so no rebuild is needed. */
export function NewBadge({ addedOn }: { addedOn: string }) {
  const today = useToday();
  if (!today || !isRecent(addedOn, today, 14)) return null;
  return <span className="rounded-full bg-a2 px-2 py-0.5 font-mono text-[11px] font-bold text-[#1a1a1a]">NEW</span>;
}

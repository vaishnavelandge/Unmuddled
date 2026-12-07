"use client";
import Link from "next/link";
import { isRecent, longDate } from "@/lib/dates";
import { CATEGORIES, type ToolSummary } from "@/lib/tool-schema";
import { useToday } from "@/lib/use-today";
import { ToolLogo } from "./ToolLogo";
import { Skeleton } from "./Skeleton";

/** Tools added in the last 30 days, newest first. "Today" comes from the browser, so no rebuild is needed. */
export function NewScreen({ tools }: { tools: ToolSummary[] }) {
  const today = useToday();
  if (!today) return <Skeleton label="Loading new tools" />;
  const fresh = tools.filter((t) => isRecent(t.added_on, today, 30)).sort((a, b) => b.added_on.localeCompare(a.added_on));

  return (
    <>
      <h1 className="display mt-1 mb-2 text-[42px]">
        New <span className="hl">this month</span>
      </h1>
      <p className="mb-5 text-[16px] text-muted">Fresh tools, added and explained.{tools.every((t) => t.sample) && " Sample items for now."}</p>
      {fresh.length === 0 ? (
        <p className="card p-5 text-[15px]">Nothing new in the last 30 days. Check back soon.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {fresh.map((t) => (
            <li key={t.id}>
              <Link href={`/tools/${t.id}/`} className="card lift flex items-center gap-3 p-3.5">
                <ToolLogo id={t.id} name={t.name} />
                <span className="min-w-0 flex-1">
                  <span className="display block text-[20px] leading-none">{t.name}</span>
                  <span className="mt-1 block text-[14px] leading-snug text-muted">{t.one_liner}</span>
                  <span className="mt-1.5 block font-mono text-[11px] tracking-[.04em] text-muted uppercase">
                    {CATEGORIES[t.category]} · Added {longDate(t.added_on)}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

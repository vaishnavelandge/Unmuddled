"use client";
import Link from "next/link";
import { longDate } from "@/lib/dates";
import { CATEGORIES, LAUNCH_DATE, type ToolSummary } from "@/lib/tool-schema";
import { useToday } from "@/lib/use-today";
import { ToolLogo } from "./ToolLogo";
import { Skeleton } from "./Skeleton";
import { isNewTool, NEW_DAYS } from "./NewBadge";

/** Tools added in the last 7 days (today and the 6 days before), newest first. "Today" comes from the browser, so no rebuild is needed. */
export function NewScreen({ tools }: { tools: ToolSummary[] }) {
  const today = useToday();
  if (!today) return <Skeleton label="Loading new tools" />;
  const fresh = tools.filter((t) => isNewTool(t.added_on, today, NEW_DAYS)).sort((a, b) => b.added_on.localeCompare(a.added_on));

  return (
    <>
      <h1 className="display mt-1 mb-2 text-[42px] sm:text-[52px] lg:text-[64px]">
        New <span className="hl">this week</span>
      </h1>
      <p className="mb-5 text-[16px] text-muted">Fresh tools, added and explained.</p>
      {fresh.length === 0 ? (
        <div className="card p-5 lg:max-w-[720px]">
          <p className="display text-[22px]">Nothing new yet.</p>
          <p className="mt-1 text-[15px] text-muted">
            The first {tools.length} tools went in on {longDate(LAUNCH_DATE)}. Tools added after that show up here for {NEW_DAYS} days.
          </p>
          <Link href="/" className="link mt-3 inline-flex min-h-11 items-center">
            Explore all {tools.length} tools
          </Link>
        </div>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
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

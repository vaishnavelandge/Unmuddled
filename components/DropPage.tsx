"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import type { Drop, Role, Tool } from "@/lib/drop-schema";
import { ROLES, TOOLS } from "@/lib/drop-schema";
import { dropNo, shortDate } from "@/lib/dates";
import { DEFAULT_PREFS, usePrefs, type Comfort, type Prefs } from "@/lib/prefs";
import { useProgress } from "@/lib/progress";
import { useToday } from "@/lib/use-today";
import { DropCard } from "./DropCard";
import { MarkDone } from "./MarkDone";
import { Skeleton } from "./Skeleton";

const noop = () => () => {};
const getSearch = () => window.location.search;

/**
 * Reviewer overrides, handy on a Vercel preview link:
 *   ?preview      show a Drop before its publish date
 *   ?role=finance&comfort=1&tool=copilot   see one variant without changing your settings
 */
function useOverrides() {
  const search = useSyncExternalStore(noop, getSearch, () => "");
  const q = new URLSearchParams(search);
  const role = q.get("role") as Role | null;
  const comfort = Number(q.get("comfort")) as Comfort;
  const tool = q.get("tool") as Tool | null;
  return {
    preview: q.has("preview"),
    role: role && ROLES.includes(role) ? role : null,
    comfort: [1, 2, 3].includes(comfort) ? comfort : null,
    tools: tool && TOOLS.includes(tool) ? [tool] : null,
  };
}

export function DropPage({ drop }: { drop: Drop }) {
  const saved = usePrefs();
  const today = useToday();
  const progress = useProgress();
  const o = useOverrides();
  if (saved === "unknown" || !today || !progress) return <Skeleton label={`Loading Drop ${drop.number}`} />;

  const base: Prefs = saved ?? DEFAULT_PREFS;
  const prefs: Prefs = { role: o.role ?? base.role, comfort: o.comfort ?? base.comfort, tools: o.tools ?? base.tools };
  const isFuture = drop.publish_date > today;

  if (isFuture && !o.preview) {
    return (
      <>
        <p className="text-[14px] text-muted">Drop {dropNo(drop.number)}</p>
        <h1 className="display mt-1 text-[34px] leading-tight">This Drop isn&rsquo;t out yet.</h1>
        <p className="mt-2">It comes out on {shortDate(drop.publish_date)}.</p>
        <Link href="/" className="link mt-5 inline-block">
          Go to today&rsquo;s Drop
        </Link>
      </>
    );
  }

  return (
    <>
      <Link href="/library/" className="link mb-3 inline-block text-[14px]">
        ← Library
      </Link>
      {isFuture && <p className="chip mb-3">Preview · goes live {shortDate(drop.publish_date)}</p>}
      {saved === null && (
        <p className="mb-3 text-[14px] text-muted">
          Shown for a general reader.{" "}
          <Link href="/onboarding/" className="link">
            Make it about your job
          </Link>
        </p>
      )}
      <DropCard drop={drop} prefs={prefs} progress={progress[drop.number]} headingLevel="h1" />
      <MarkDone number={drop.number} progress={progress[drop.number]} today={today} />
    </>
  );
}

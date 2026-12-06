"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import type { Drop, Role, Tool } from "@/lib/drop-schema";
import { ROLES, TOOLS } from "@/lib/drop-schema";
import { dropNo, shortDate } from "@/lib/dates";
import { DEFAULT_PREFS, usePrefs, type Comfort, type Prefs } from "@/lib/prefs";
import { useToday } from "@/lib/use-today";
import { DropView } from "./DropView";
import { DropSkeleton } from "./Loading";

type Summary = { number: number; headline: string; publish_date: string };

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

export function DropPage({ drop, prev }: { drop: Drop; prev: Summary | null }) {
  const saved = usePrefs();
  const today = useToday();
  const o = useOverrides();
  if (saved === "unknown" || today === null) return <DropSkeleton />;

  const base: Prefs = saved ?? DEFAULT_PREFS;
  const prefs: Prefs = { role: o.role ?? base.role, comfort: o.comfort ?? base.comfort, tools: o.tools ?? base.tools };
  const isFuture = drop.publish_date > today;

  if (isFuture && !o.preview) {
    return (
      <div className="max-w-[640px] py-10">
        <p className="label text-muted">Drop {dropNo(drop.number)}</p>
        <h1 className="mt-2 font-display text-4xl font-semibold">This Drop isn&rsquo;t out yet.</h1>
        <p className="mt-3">It comes out on {shortDate(drop.publish_date)}.</p>
        <Link href="/" className="mt-6 inline-block text-cobalt underline underline-offset-2">
          Go to today&rsquo;s Drop
        </Link>
      </div>
    );
  }

  return (
    <>
      {isFuture && (
        <p className="label mb-4 inline-block rounded bg-cobalt px-2 py-1 text-white">
          Preview · goes live {shortDate(drop.publish_date)}
        </p>
      )}
      {saved === null && (
        <p className="mb-6 max-w-[640px] text-[15px]">
          Shown for a general reader.{" "}
          <Link href="/onboarding/" className="text-cobalt underline underline-offset-2">
            Make it about your job
          </Link>
        </p>
      )}
      <DropView drop={drop} prefs={prefs} />
      {prev && (
        <nav aria-label="Earlier Drops" className="mt-10 max-w-[640px] lg:ml-[348px]">
          <Link href={`/drop/${prev.number}/`} className="text-cobalt underline underline-offset-2">
            ← Drop {dropNo(prev.number)}: {prev.headline}
          </Link>
        </nav>
      )}
    </>
  );
}

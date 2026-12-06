"use client";
import Link from "next/link";
import { publishedDrops, shortDate } from "@/lib/dates";
import { useProgress } from "@/lib/progress";
import type { DropSummary } from "@/lib/summaries";
import { useToday } from "@/lib/use-today";
import { Skeleton } from "./Skeleton";

type State = "done" | "now" | "open" | "later";

export function PathScreen({ drops }: { drops: DropSummary[] }) {
  const today = useToday();
  const progress = useProgress();
  if (!today || !progress) return <Skeleton label="Loading your path" />;

  const out = publishedDrops(drops, today);
  const current = out[0] ?? [...drops].sort((a, b) => a.number - b.number)[0];
  const units = [...new Set([...drops].sort((a, b) => a.number - b.number).map((d) => d.unit))];
  const unitNo = units.indexOf(current.unit) + 1;
  const nodes = drops.filter((d) => d.unit === current.unit).sort((a, b) => a.number - b.number);

  const stateOf = (d: DropSummary): State =>
    progress[d.number]?.doneOn ? "done" : d.number === current.number && d.publish_date <= today ? "now" : d.publish_date <= today ? "open" : "later";
  const sub = (d: DropSummary, s: State) =>
    s === "done" ? "Done" : s === "now" ? "Today's Drop" : s === "open" ? "Ready when you are" : `Coming ${shortDate(d.publish_date)}`;

  return (
    <>
      <h1 className="display mb-1 text-[34px] leading-tight">Your path</h1>
      <p className="mb-5 text-[15px] text-muted">
        Unit {unitNo} · {current.unit}
      </p>
      <ol className="flex flex-col">
        {nodes.map((d, i) => {
          const s = stateOf(d);
          const last = i === nodes.length - 1;
          const dot =
            s === "done"
              ? "bg-accent text-accent-ink"
              : s === "now"
                ? "bg-surface text-accent-text border-[3px] border-accent shadow-[0_0_0_5px_var(--soft)]"
                : s === "open"
                  ? "bg-surface text-ink border-2 border-line"
                  : "bg-soft text-muted";
          const body = (
            <>
              <p className={`font-semibold ${s === "later" ? "text-muted" : "text-ink"}`}>{d.headline}</p>
              <p className="mt-0.5 text-[13px] text-muted">{sub(d, s)}</p>
            </>
          );
          return (
            <li key={d.number} className="flex items-start gap-3.5" aria-current={s === "now" ? "step" : undefined}>
              <div className="flex flex-col items-center">
                <span
                  className={`flex size-10 flex-none items-center justify-center rounded-full text-[15px] font-bold [[data-theme=arcade]_&]:rounded-[14px] ${dot}`}
                  aria-hidden="true"
                >
                  {s === "done" ? "✓" : i + 1}
                </span>
                {!last && <span className={`h-[34px] w-[3px] ${s === "done" ? "bg-accent" : "bg-line"}`} aria-hidden="true" />}
              </div>
              {s === "later" ? (
                <div className="pt-2.5 pb-4">{body}</div>
              ) : (
                <Link href={`/drop/${d.number}/`} className="-mx-2 block flex-1 rounded-xl px-2 pt-2.5 pb-4 hover:bg-soft">
                  {body}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
      {units.length > 1 && (
        <p className="mt-4 text-[14px] text-muted">
          {units.length} units so far. Older units are in the{" "}
          <Link href="/library/" className="link">
            Library
          </Link>
          .
        </p>
      )}
    </>
  );
}

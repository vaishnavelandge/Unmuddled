"use client";
import Link from "next/link";
import { useState } from "react";
import { TASKS, type Task } from "@/lib/drop-schema";
import { dropNo, publishedDrops } from "@/lib/dates";
import { useProgress } from "@/lib/progress";
import type { DropSummary } from "@/lib/summaries";
import { useToday } from "@/lib/use-today";

const TASK_LABELS: Record<Task, string> = { write: "Write", summarise: "Summarise", plan: "Plan", check: "Check facts" };
const STOP = new Set(["i", "want", "to", "a", "an", "the", "my", "me", "for", "of", "and", "or", "how", "do", "with", "in", "on", "it", "some", "this", "that"]);

/** Plain word match: every Drop that shares a meaningful word with the query, best match first. */
function search(drops: DropSummary[], q: string) {
  const words = q
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 1 && !STOP.has(w))
    .map((w) => w.replace(/(ing|es|s|ise|ize)$/, ""));
  if (!words.length) return drops;
  return drops
    .map((d) => ({ d, score: words.filter((w) => d.searchText.includes(w)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.d);
}

export function LibraryScreen({ drops }: { drops: DropSummary[] }) {
  const today = useToday();
  const progress = useProgress();
  const [q, setQ] = useState("");
  const [task, setTask] = useState<Task | null>(null);

  const out = today ? publishedDrops(drops, today) : [];
  const filtered = search(task ? out.filter((d) => d.tasks.includes(task)) : out, q);

  return (
    <>
      <h1 className="display mb-3.5 text-[34px] leading-tight">Library</h1>
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="find" className="mb-1.5 block text-[13px] font-semibold">
          I want to…
        </label>
        <input
          id="find"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="summarise a long report"
          autoComplete="off"
          className="min-h-12 w-full rounded-[14px] border border-line bg-surface px-4 text-[16px] text-ink placeholder:text-muted"
        />
      </form>
      <div role="group" aria-label="Filter by task" className="mt-3 mb-5 flex flex-wrap gap-2">
        {TASKS.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={task === t}
            onClick={() => setTask(task === t ? null : t)}
            className={`chip ${task === t ? "!bg-ink !text-bg" : ""}`}
          >
            {TASK_LABELS[t]}
          </button>
        ))}
      </div>

      {!today ? (
        <div className="h-40 animate-pulse rounded-[var(--radius)] bg-surface" aria-busy="true" />
      ) : (
        <>
          <p role="status" aria-live="polite" className="sr-only">
            {filtered.length} {filtered.length === 1 ? "Drop" : "Drops"}
          </p>
          {filtered.length === 0 ? (
            <p className="card px-4 py-5 text-[15px]">
              Nothing matches yet. Try another word, or{" "}
              <button type="button" className="link" onClick={() => { setQ(""); setTask(null); }}>
                show every Drop
              </button>
              .
            </p>
          ) : (
            <ul className="flex flex-col gap-2.5">
              {filtered.map((d) => {
                const done = !!progress?.[d.number]?.doneOn;
                return (
                  <li key={d.number}>
                    <Link href={`/drop/${d.number}/`} className="card flex items-center gap-3.5 !rounded-2xl p-3.5 hover:border-muted">
                      <span
                        className={`flex size-11 flex-none items-center justify-center rounded-xl text-[14px] font-bold ${done ? "bg-accent text-accent-ink" : "bg-soft"}`}
                      >
                        {done ? <span aria-label="Done">✓</span> : dropNo(d.number)}
                      </span>
                      <span>
                        <span className="block text-[15px] font-semibold">{d.headline}</span>
                        <span className="mt-0.5 block text-[13px] text-muted">
                          {d.kind === "skill" ? "Skill" : "News"} · {d.tools.length ? `Works in ${d.tools.slice(0, 2).join(" and ")}` : "Works everywhere"}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </>
  );
}

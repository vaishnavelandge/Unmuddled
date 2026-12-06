"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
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

const EXAMPLES = ["summarise a long report", "write a polite no", "plan next week", "check a claim", "tidy my meeting notes"];

/** Types example searches into the empty box, one letter at a time, with a blinking caret. */
function useTypewriter(active: boolean) {
  const [text, setText] = useState(EXAMPLES[0]);
  useEffect(() => {
    if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let n = EXAMPLES[0].length;
    let deleting = true;
    const id = setInterval(() => {
      const word = EXAMPLES[i];
      if (deleting) {
        n -= 1;
        if (n <= 0) {
          deleting = false;
          i = (i + 1) % EXAMPLES.length;
          n = 0;
        }
      } else {
        n += 1;
        if (n >= EXAMPLES[i].length + 14) deleting = true; // hold the full phrase for a beat
      }
      setText((deleting ? word : EXAMPLES[i]).slice(0, Math.max(0, Math.min(n, EXAMPLES[i].length))));
    }, 70);
    return () => clearInterval(id);
  }, [active]);
  return text;
}

export function LibraryScreen({ drops }: { drops: DropSummary[] }) {
  const today = useToday();
  const progress = useProgress();
  const [q, setQ] = useState("");
  const [task, setTask] = useState<Task | null>(null);
  const [focused, setFocused] = useState(false);
  const hint = useTypewriter(!q && !focused);

  const out = today ? publishedDrops(drops, today) : [];
  const filtered = search(task ? out.filter((d) => d.tasks.includes(task)) : out, q);

  return (
    <>
      <h1 className="display mb-4 text-[42px]">Library</h1>
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="find" className="hand mb-1 block text-[24px] leading-none">
          I want to…
        </label>
        <div className="relative">
        <input
          id="find"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={focused ? EXAMPLES[0] : ""}
          autoComplete="off"
          className="min-h-13 w-full rounded-[14px] border-[1.5px] border-ink bg-surface px-4 text-[17px] text-ink caret-accent placeholder:text-muted focus-visible:shadow-[4px_4px_0_var(--ink)] focus-visible:outline-none"
        />
        {!q && !focused && (
          <span aria-hidden="true" className="caret pointer-events-none absolute inset-y-0 left-4 flex items-center text-[17px] text-muted">
            {hint}
          </span>
        )}
        </div>
      </form>
      <div role="group" aria-label="Filter by task" className="mt-3 mb-5 flex flex-wrap gap-2">
        {TASKS.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={task === t}
            onClick={() => setTask(task === t ? null : t)}
            className="chip"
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
                    <Link href={`/drop/${d.number}/`} className="card lift flex items-center gap-3.5 !rounded-2xl p-3.5">
                      <span
                        className={`display flex size-12 flex-none items-center justify-center rounded-xl text-[18px] ${done ? "bg-accent text-accent-ink" : "bg-soft"}`}
                      >
                        {done ? <span aria-label="Done">✓</span> : dropNo(d.number)}
                      </span>
                      <span>
                        <span className="display block text-[18px] !leading-[1.1]">{d.headline}</span>
                        <span className="mt-1 block font-mono text-[11px] tracking-[.04em] text-muted uppercase">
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

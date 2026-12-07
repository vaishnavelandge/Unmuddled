"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { CATEGORIES, CATEGORY_KEYS, PRICES, type Category, type Price, type ToolSummary } from "@/lib/tool-schema";
import { ToolCard } from "./ToolCard";

const STOP = new Set(["i", "want", "to", "a", "an", "the", "my", "me", "for", "of", "and", "or", "how", "do", "with", "in", "on", "it", "some", "this", "that", "make", "help", "tool", "ai", "app"]);

const jobId = (job: string) => "job-" + job.toLowerCase().replace(/[^a-z0-9]+/g, "-");

type Group = { job: string; tools: ToolSummary[] };

/** Tools that do the same job, main pick first. Jobs follow the category order. */
function groupByJob(tools: ToolSummary[]): Group[] {
  const map = new Map<string, ToolSummary[]>();
  for (const t of tools) map.set(t.job, [...(map.get(t.job) ?? []), t]);
  const catIndex = (g: ToolSummary[]) => Math.min(...g.map((t) => CATEGORY_KEYS.indexOf(t.category)));
  return [...map.entries()]
    .map(([job, list]) => ({ job, tools: list.sort((a, b) => (a.pick === b.pick ? a.name.localeCompare(b.name) : a.pick === "main" ? -1 : 1)) }))
    .sort((a, b) => catIndex(a.tools) - catIndex(b.tools) || b.tools.length - a.tools.length || a.job.localeCompare(b.job));
}

/** Plain word match, best match first. "make slides" finds the Slides tools. */
function search(tools: ToolSummary[], q: string) {
  const words = q
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 1 && !STOP.has(w))
    .map((w) => w.replace(/(ing|es|s)$/, ""));
  if (!words.length) return tools;
  return tools
    .map((t) => {
      const name = t.name.toLowerCase();
      const cat = CATEGORIES[t.category].toLowerCase();
      // A word in the text counts 1; in the category, 3; in the name, 4.
      const score = words.reduce((n, w) => n + (t.searchText.includes(w) ? 1 : 0) + (cat.includes(w) ? 3 : 0) + (name.includes(w) ? 4 : 0), 0);
      return { t, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.t);
}

export function ExploreScreen({ tools }: { tools: ToolSummary[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const catParam = params.get("cat");
  const priceParam = params.get("price");
  const cat = catParam && catParam in CATEGORIES ? (catParam as Category) : null;
  const price = priceParam && priceParam in PRICES ? (priceParam as Price) : null;
  const [q, setQ] = useState("");

  // Filters live in the address, so Categories can link straight to one and Back works.
  function setFilter(next: { cat?: Category | null; price?: Price | null }) {
    const c = next.cat !== undefined ? next.cat : cat;
    const p = next.price !== undefined ? next.price : price;
    const qs = new URLSearchParams();
    if (c) qs.set("cat", c);
    if (p) qs.set("price", p);
    router.replace(qs.size ? `/?${qs}` : "/", { scroll: false });
  }

  const filtered = search(
    tools.filter((t) => (!cat || t.category === cat) && (!price || t.price === price)),
    q,
  );
  const searching = q.trim().length > 0;

  return (
    <>
      <h1 className="display mt-1 mb-2 text-[42px]">
        Find an AI tool for <span className="hl">anything.</span>
      </h1>
      <p className="mb-4 text-[16px] text-muted">Each one explained simply, so you know what it does before you click.</p>

      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="q" className="sr-only">
          Search tools by name or task
        </label>
        <input
          id="q"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Try: make slides, edit a video"
          autoComplete="off"
          className="min-h-13 w-full rounded-[16px] border-[1.5px] border-ink bg-surface px-4 text-[17px] text-ink caret-accent placeholder:text-muted focus-visible:shadow-[4px_4px_0_var(--ink)] focus-visible:outline-none"
        />
      </form>

      <div role="group" aria-label="Category" className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1">
        <button type="button" aria-pressed={!cat} onClick={() => setFilter({ cat: null })} className="chip flex-none">
          All
        </button>
        {CATEGORY_KEYS.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setFilter({ cat: cat === c ? null : c })} className="chip flex-none">
            {CATEGORIES[c]}
          </button>
        ))}
      </div>

      <div role="group" aria-label="Price" className="mt-2 mb-2 flex gap-1 rounded-[14px] bg-soft p-1">
        {([null, "free", "freemium", "paid"] as const).map((p) => (
          <button
            key={p ?? "any"}
            type="button"
            aria-pressed={price === p}
            onClick={() => setFilter({ price: p })}
            className={`min-h-11 flex-1 rounded-[10px] text-[14px] font-bold ${price === p ? "bg-surface text-ink shadow-[0_1px_3px_rgba(0,0,0,.12)]" : "text-muted"}`}
          >
            {p ? PRICES[p] : "Any price"}
          </button>
        ))}
      </div>

      <p role="status" aria-live="polite" className="mb-3 font-mono text-[12px] tracking-[.04em] text-muted uppercase">
        {filtered.length} {filtered.length === 1 ? "tool" : "tools"}
        {cat ? ` in ${CATEGORIES[cat]}` : ""}
        {searching ? "" : ` · ${groupByJob(filtered).length} jobs`}
      </p>

      {filtered.length === 0 ? (
        <div className="card p-5">
          <p className="display text-[22px]">No tools match yet.</p>
          <p className="mt-1 text-[15px] text-muted">Try another word or filter.</p>
          <button
            type="button"
            className="link mt-3 min-h-11"
            onClick={() => {
              setQ("");
              router.replace("/", { scroll: false });
            }}
          >
            Show every tool
          </button>
        </div>
      ) : (
        searching ? (
          <section aria-labelledby="results-h">
            <h2 id="results-h" className="sr-only">
              Search results
            </h2>
            <ul className="flex flex-col gap-3">
              {filtered.map((t) => (
                <li key={t.id}>
                  <ToolCard tool={t} />
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <div className="flex flex-col gap-7">
            {groupByJob(filtered).map((g) => (
              <section key={g.job} aria-labelledby={jobId(g.job)}>
                <div className="mb-2.5 flex items-baseline justify-between gap-3 border-b-[1.5px] border-ink pb-1.5">
                  <h2 id={jobId(g.job)} className="display text-[24px]">
                    {g.job}
                  </h2>
                  <span className="font-mono text-[12px] text-muted">
                    {g.tools.length} {g.tools.length === 1 ? "tool" : "tools"}
                  </span>
                </div>
                <ul className="flex flex-col gap-3">
                  {g.tools.map((t) => (
                    <li key={t.id}>
                      <ToolCard tool={t} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )
      )}
    </>
  );
}

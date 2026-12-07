"use client";
import Link from "next/link";
import { useState } from "react";
import type { Feature } from "@/lib/tool-schema";
import { useRatings } from "@/lib/ratings";

/** Basic / Advanced switch and the feature list. Features without a lesson have no Learn link. */
export function FeatureTabs({ toolId, basic, advanced }: { toolId: string; basic: Feature[]; advanced: Feature[] }) {
  const [level, setLevel] = useState<"basic" | "advanced">(basic.length ? "basic" : "advanced");
  const ratings = useRatings();
  if (!basic.length && !advanced.length) {
    return <p className="card p-4 text-[15px] text-muted">Feature lessons for this tool are coming later.</p>;
  }
  const list = level === "basic" ? basic : advanced;
  return (
    <section aria-labelledby="features-h">
      <h2 id="features-h" className="label mb-2">
        Features
      </h2>
      <div role="group" aria-label="Level" className="mb-2.5 flex gap-1 rounded-[14px] bg-soft p-1">
        {(["basic", "advanced"] as const).map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={level === l}
            onClick={() => setLevel(l)}
            className={`min-h-11 flex-1 rounded-[10px] text-[14px] font-bold ${level === l ? "bg-surface text-ink shadow-[0_1px_3px_rgba(0,0,0,.12)]" : "text-muted"}`}
          >
            {l === "basic" ? "Basic" : "Advanced"}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <p className="card p-4 text-[15px] text-muted">No {level} features written yet.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {list.map((f) => {
            const rating = ratings?.[`${toolId}/${f.id}`];
            const body = (
              <>
                <span className="min-w-0 flex-1">
                  <span className="display block text-[18px] !leading-tight">{f.name}</span>
                  <span className="mt-1 block text-[14px] leading-snug text-muted">{f.one_liner}</span>
                  {f.sample && <span className="mt-1 block font-mono text-[11px] text-wrong uppercase">Sample lesson</span>}
                </span>
                {f.lesson ? (
                  <span className="flex-none text-right">
                    <span className="block font-mono text-[12px] font-bold tracking-[.06em] text-accent-text uppercase">Learn →</span>
                    {rating && <span className="mt-1 block text-[12px] text-muted">Comfort {rating}/5</span>}
                  </span>
                ) : null}
              </>
            );
            return (
              <li key={f.id}>
                {f.lesson ? (
                  <Link href={`/tools/${toolId}/${f.id}/`} className="card lift flex items-center gap-3 p-3.5">
                    {body}
                  </Link>
                ) : (
                  <div className="card flex items-center gap-3 p-3.5">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

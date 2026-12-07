"use client";
import Link from "next/link";
import { useRatings } from "@/lib/ratings";
import { ToolLogo } from "./ToolLogo";

export type GuideOutline = {
  toolId: string;
  toolName: string;
  lessons: { key: string; href: string; name: string; level: string }[];
};

const WORDS = ["", "Lost", "Shaky", "Getting there", "Comfortable", "Could teach it"];

/** Progress through the deep guides, from the comfort ratings saved on this device. */
export function LearningScreen({ guides }: { guides: GuideOutline[] }) {
  const ratings = useRatings();
  const rated = (k: string) => ratings?.[k] ?? 0;
  const anyRated = guides.some((g) => g.lessons.some((l) => rated(l.key) > 0));

  return (
    <>
      <h1 className="display mt-1 mb-2 text-[42px] sm:text-[52px] lg:text-[64px]">
        My <span className="hl">learning</span>
      </h1>
      <p className="mb-6 max-w-[60ch] text-[16px] text-muted">
        Rate each lesson from 1 to 5 after you try it. Your ratings are saved on this device only, so nobody else sees them.
      </p>

      {ratings !== null && !anyRated && (
        <div className="card mb-6 p-5 lg:max-w-[720px]">
          <p className="display text-[22px]">Nothing rated yet.</p>
          <p className="mt-1 text-[15px] text-muted">Open a deep guide below, try a lesson in the real tool, then rate how comfortable you feel.</p>
        </div>
      )}

      <h2 className="label mb-3">Deep guides</h2>
      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {guides.map((g) => {
          const comfy = g.lessons.filter((l) => rated(l.key) >= 4).length;
          const next = g.lessons.find((l) => rated(l.key) < 4);
          const done = g.lessons.filter((l) => rated(l.key) > 0);
          return (
            <li key={g.toolId} className="card flex flex-col p-5">
              <div className="flex items-center gap-3">
                <ToolLogo id={g.toolId} name={g.toolName} size={48} />
                <div className="min-w-0 flex-1">
                  <h3 className="display text-[22px] leading-none">{g.toolName}</h3>
                  <p className="mt-1 font-mono text-[12px] tracking-[.04em] text-muted uppercase">
                    {comfy} of {g.lessons.length} lessons rated 4 or 5
                  </p>
                </div>
              </div>
              <div
                className="mt-4 h-2.5 overflow-hidden rounded-full bg-soft"
                role="progressbar"
                aria-label={`${g.toolName} progress`}
                aria-valuemin={0}
                aria-valuemax={g.lessons.length}
                aria-valuenow={comfy}
              >
                <div className="h-full rounded-full bg-accent transition-[width]" style={{ width: `${(comfy / g.lessons.length) * 100}%` }} />
              </div>

              {done.length > 0 && (
                <ul className="mt-4 flex flex-col gap-1 text-[14px]">
                  {done.map((l) => (
                    <li key={l.key}>
                      <Link href={l.href} className="flex min-h-11 items-center justify-between gap-3 rounded-[10px] px-2 hover:bg-soft">
                        <span className="min-w-0">
                          <span className="block font-semibold">{l.name}</span>
                          <span className="block text-[12px] text-muted">{l.level}</span>
                        </span>
                        <span className="flex-none font-mono text-[12px] text-muted">
                          {rated(l.key)}/5 · {WORDS[rated(l.key)]}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-auto pt-4">
                <Link href={next ? next.href : `/tools/${g.toolId}/#guide`} className="btn-secondary w-full !justify-between gap-2 !normal-case !tracking-normal !font-sans !text-[15px] !font-bold">
                  <span className="text-left">{next ? (done.length ? `Next: ${next.name}` : `Start: ${next.name}`) : "All done. Review the guide"}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

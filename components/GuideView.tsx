"use client";
import { useEffect, useRef, useState } from "react";
import { lessonId, lessonKey, type Guide, type LevelKey } from "@/lib/guide-schema";
import { useRatings } from "@/lib/ratings";
import { ComfortRating } from "./ComfortRating";
import { Flashcards } from "./Flashcards";

const KICKER: Record<LevelKey, string> = { basics: "Level 1", advanced: "Level 2", notch: "Level 3" };

/**
 * The deep guide on a tool page: level tabs, a lesson list and the open lesson.
 * The open lesson is kept in the address (#lesson-id) so My learning can link straight to it.
 */
export function GuideView({ toolId, guide }: { toolId: string; guide: Guide }) {
  const [pos, setPos] = useState({ level: 0, lesson: 0 });
  const ratings = useRatings();
  const articleRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  // Open the lesson named in the address, if any.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    guide.levels.forEach((lv, l) =>
      lv.lessons.forEach((x, i) => {
        if (lessonId(x.name) === id) {
          setPos({ level: l, lesson: i });
          requestAnimationFrame(() => document.getElementById("guide")?.scrollIntoView());
        }
      }),
    );
  }, [guide]);

  const level = guide.levels[pos.level];
  const lesson = level.lessons[pos.lesson];
  const all = guide.levels.flatMap((lv, l) => lv.lessons.map((x, i) => ({ l, i, key: lessonKey(toolId, lv.key, x.name), name: x.name })));
  const rated = (key: string) => ratings?.[key] ?? 0;
  const comfy = all.filter((x) => rated(x.key) >= 4).length;
  const flat = all.findIndex((x) => x.l === pos.level && x.i === pos.lesson);
  const next = all[flat + 1];
  const currentRating = rated(all[flat].key);

  function open(l: number, i: number, scroll: boolean) {
    setPos({ level: l, lesson: i });
    history.replaceState(null, "", `#${lessonId(guide.levels[l].lessons[i].name)}`);
    // On narrow screens the lesson sits below the list: bring it into view.
    if (scroll && window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => articleRef.current?.scrollIntoView({ block: "start" }));
    }
  }

  function onTabKey(e: React.KeyboardEvent, l: number) {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (l + d + guide.levels.length) % guide.levels.length;
    open(n, 0, false);
    tabsRef.current[n]?.focus();
  }

  return (
    <section id="guide" aria-labelledby="guide-h" className="mt-10 scroll-mt-24">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h2 id="guide-h" className="display text-[32px] lg:text-[40px]">
            Learn it properly
          </h2>
          <p className="mt-1.5 text-[15px] text-muted">Three levels. Work through them in order, or jump to what you need.</p>
        </div>
        <p className="font-mono text-[12px] text-muted" aria-live="polite">
          {comfy} of {all.length} lessons rated 4 or 5
        </p>
      </div>

      <div role="tablist" aria-label="Level" className="mb-6 grid grid-cols-3 gap-2 sm:gap-3">
        {guide.levels.map((lv, l) => {
          const on = l === pos.level;
          return (
            <button
              key={lv.key}
              ref={(el) => {
                tabsRef.current[l] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${lv.key}`}
              aria-selected={on}
              aria-controls="guide-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => open(l, 0, false)}
              onKeyDown={(e) => onTabKey(e, l)}
              className={`min-h-14 rounded-[16px] border-[1.5px] p-3 text-left transition-colors sm:p-4 ${
                on ? "border-ink bg-ink text-bg" : "border-line bg-surface text-ink hover:border-ink"
              }`}
            >
              <span className="block font-mono text-[11px] opacity-80">
                {KICKER[lv.key]}
                <span className="hidden sm:inline"> · {lv.lessons.length} lessons</span>
              </span>
              <span className="display mt-1 block text-[17px] sm:text-[20px]">{lv.label}</span>
              <span className="mt-1 hidden text-[14px] leading-snug opacity-85 md:block">{lv.blurb}</span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id="guide-panel" aria-labelledby={`tab-${level.key}`} className="grid items-start gap-6 lg:grid-cols-[minmax(240px,300px)_minmax(0,1fr)] lg:gap-8">
        <nav aria-label={`Lessons in ${level.label}`} className="lg:sticky lg:top-24">
          <ol className="flex flex-col gap-1.5">
            {level.lessons.map((x, i) => {
              const on = i === pos.lesson;
              const r = rated(lessonKey(toolId, level.key, x.name));
              return (
                <li key={x.name}>
                  <button
                    type="button"
                    aria-current={on ? "step" : undefined}
                    onClick={() => open(pos.level, i, true)}
                    className={`flex min-h-14 w-full items-start gap-3 rounded-[14px] border-[1.5px] p-3 text-left transition-colors ${
                      on ? "border-accent bg-soft" : "border-transparent hover:border-line hover:bg-surface"
                    }`}
                  >
                    <span
                      className={`display flex size-8 flex-none items-center justify-center rounded-full text-[15px] ${
                        r >= 4 ? "bg-accent text-accent-ink" : on ? "bg-ink text-bg" : "bg-soft text-ink"
                      }`}
                      aria-hidden="true"
                    >
                      {r >= 4 ? "✓" : i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-bold leading-snug">{x.name}</span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-muted">{x.line}</span>
                      {r > 0 && <span className="sr-only">, rated {r} of 5</span>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <article ref={articleRef} aria-labelledby="lesson-h" className="min-w-0 scroll-mt-24">
          <p className="font-mono text-[12px] text-accent-text">
            {KICKER[level.key]} · Lesson {pos.lesson + 1} of {level.lessons.length}
          </p>
          <h3 id="lesson-h" className="display mt-1 mb-4 text-[30px] lg:text-[40px]">
            {lesson.name}
          </h3>

          <div className="mb-3 grid gap-3 md:grid-cols-2">
            <section className="rounded-[18px] bg-soft p-5">
              <h4 className="label mb-2">In plain words</h4>
              <p className="text-[16px] leading-relaxed">{lesson.plainWords}</p>
            </section>
            <section className="rounded-[18px] bg-soft p-5">
              <h4 className="label mb-2">Why you&rsquo;d use it</h4>
              <p className="text-[16px] leading-relaxed">{lesson.why}</p>
            </section>
          </div>

          <section className="card mb-3 p-5">
            <h4 className="label mb-3">How to do it</h4>
            <ol className="flex list-decimal flex-col gap-2 pl-6 text-[16px] leading-relaxed marker:font-bold marker:text-accent-text">
              {lesson.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>

          {(lesson.example || (lesson.proTips && lesson.proTips.length > 0)) && (
            <div className="mb-3 grid gap-3 md:grid-cols-2">
              {lesson.example && (
                <section className="card p-5">
                  <h4 className="label mb-2">Real example</h4>
                  <p className="text-[16px] leading-relaxed">{lesson.example}</p>
                </section>
              )}
              {lesson.proTips && lesson.proTips.length > 0 && (
                <section className="card p-5">
                  <h4 className="label mb-2">Pro tips</h4>
                  <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[16px] leading-relaxed">
                    {lesson.proTips.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}

          <div className="mb-3 grid gap-3 md:grid-cols-2">
            <section className="rounded-[18px] border-2 border-dashed border-accent p-5">
              <h4 className="label mb-2 !text-accent-text">Try this now</h4>
              <p className="text-[16px] leading-relaxed">{lesson.tryThis}</p>
            </section>
            <section className="rounded-[18px] bg-warn-bg p-5 text-warn-ink">
              <h4 className="label mb-2 !text-warn-ink">Watch out</h4>
              <p className="text-[16px] leading-relaxed">{lesson.watchOut}</p>
            </section>
          </div>

          <div className="grid items-start gap-3 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <Flashcards key={all[flat].key} cards={lesson.cards.map(([front, back]) => ({ front, back }))} />
            <div className="card p-5">
              <ComfortRating toolId={toolId} featureId={`${level.key}/${lessonId(lesson.name)}`} featureName={lesson.name} />
              {currentRating > 0 && (
                <div className="mt-4 border-t border-line pt-4">
                  {next ? (
                    <>
                      <p className="label mb-2">{currentRating >= 4 ? "Nice. Next up" : "When you're ready, next up"}</p>
                      <button type="button" onClick={() => open(next.l, next.i, true)} className="btn-secondary w-full !justify-between gap-2 !normal-case !tracking-normal !font-sans !text-[15px] !font-bold">
                        <span className="text-left">{next.name}</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </>
                  ) : (
                    <p className="text-[15px]">That&rsquo;s the last lesson in this guide.</p>
                  )}
                </div>
              )}
            </div>
          </div>

          {lesson.sources && lesson.sources.length > 0 && (
            <p className="mt-4 text-[13px] text-muted">
              From:{" "}
              {lesson.sources.map((u, i) => (
                <span key={u}>
                  {i > 0 && ", "}
                  <a href={u} target="_blank" rel="noopener noreferrer" className="link">
                    {new URL(u).hostname.replace(/^www\./, "")}
                  </a>
                </span>
              ))}
            </p>
          )}
        </article>
      </div>
    </section>
  );
}

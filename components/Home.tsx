"use client";
import Link from "next/link";
import type { Drop } from "@/lib/drop-schema";
import { dropNo, publishedDrops, shortDate } from "@/lib/dates";
import { DEFAULT_PREFS, usePrefs } from "@/lib/prefs";
import { useToday } from "@/lib/use-today";
import { DropView } from "./DropView";
import { DropSkeleton } from "./Loading";

export function Home({ drops }: { drops: Drop[] }) {
  const prefs = usePrefs();
  const today = useToday();
  if (prefs === "unknown" || today === null) return <DropSkeleton />;

  const out = publishedDrops(drops, today);
  if (!out.length) {
    return (
      <div className="max-w-[640px] py-10">
        <h1 className="font-display text-4xl font-semibold">The first Drop is on its way.</h1>
        <p className="mt-3">Nothing has been published yet. Check back soon.</p>
      </div>
    );
  }
  const [latest, previous] = out;

  // First visit: show the product itself, then one action.
  if (prefs === null) {
    return (
      <>
        <section className="max-w-[720px] pt-4 pb-10 md:pt-10">
          <p className="label text-muted">AI, plainly</p>
          <h1 className="mt-3 font-display text-[40px] leading-[1.05] font-semibold md:text-[64px]">
            One useful AI thing a day, explained for{" "}
            <span className="box-decoration-clone bg-signal px-1.5">your job</span>.
          </h1>
          <p className="mt-5 max-w-[52ch] text-[19px]">
            Five minutes. Read what changed, see why it matters to you, try it in two minutes, then check yourself. Every
            Drop links to its source and is checked by a person before it goes up.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <MakeItYours />
            <a href="#todays-drop" className="text-cobalt underline underline-offset-2">
              Read today&rsquo;s Drop first
            </a>
          </div>
        </section>
        <div id="todays-drop" className="scroll-mt-6 border-t-2 border-ink pt-8">
          <p className="label mb-6 text-muted">Latest Drop · shown for a general reader</p>
          <DropView drop={latest} prefs={DEFAULT_PREFS} headingLevel="h2" />
        </div>
        <section className="mt-12 max-w-[640px] rounded-2xl bg-ink p-6 text-paper md:p-8 lg:ml-[348px]">
          <h2 className="font-display text-[28px] leading-tight font-semibold">Make every Drop about your work.</h2>
          <p className="mt-2 text-paper/85">
            Three questions, under a minute: your role, how much you&rsquo;ve used AI, and which tools your work lets you
            use. Your answers stay on this phone.
          </p>
          <div className="mt-5">
            <MakeItYours />
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      {latest.publish_date !== today && (
        <p className="mb-6 max-w-[640px] rounded-xl border-2 border-dashed border-rule px-4 py-3 text-[15px]">
          No new Drop today. Here&rsquo;s the latest one, from {shortDate(latest.publish_date)}.
        </p>
      )}
      <DropView drop={latest} prefs={prefs} />
      {previous && (
        <nav aria-label="Earlier Drops" className="mt-10 max-w-[640px] lg:ml-[348px]">
          <Link
            href={`/drop/${previous.number}/`}
            className="group flex items-center justify-between gap-4 rounded-2xl border-2 border-ink bg-card px-5 py-4 hover:bg-paper"
          >
            <span>
              <span className="label block text-muted">
                Previous · Drop {dropNo(previous.number)} · {shortDate(previous.publish_date)}
              </span>
              <span className="font-display text-xl font-semibold">{previous.headline}</span>
            </span>
            <span aria-hidden="true" className="font-mono text-xl">
              →
            </span>
          </Link>
          <Link href="/archive/" className="mt-4 inline-block text-cobalt underline underline-offset-2">
            All Drops
          </Link>
        </nav>
      )}
    </>
  );
}

function MakeItYours() {
  return (
    <Link
      href="/onboarding/"
      className="inline-flex min-h-12 items-center rounded-xl bg-signal px-6 font-medium text-ink transition-transform hover:-translate-y-0.5 active:translate-y-0"
    >
      Make it yours
    </Link>
  );
}

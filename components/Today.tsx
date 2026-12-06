"use client";
import Link from "next/link";
import type { Drop } from "@/lib/drop-schema";
import { dropNo, publishedDrops, shortDate } from "@/lib/dates";
import { DEFAULT_PREFS, usePrefs } from "@/lib/prefs";
import { useProgress } from "@/lib/progress";
import { useTheme } from "@/lib/theme";
import { useToday } from "@/lib/use-today";
import { DropCard } from "./DropCard";
import { MarkDone } from "./MarkDone";
import { ProgressPicture } from "./ProgressPicture";
import { Skeleton } from "./Skeleton";

function greeting(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", weekday: "long", hour: "numeric", hourCycle: "h23" }).formatToParts(now);
  const day = parts.find((p) => p.type === "weekday")?.value ?? "";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
  const part = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  return `${day} · ${part}`;
}

export function Today({ drops }: { drops: Drop[] }) {
  const prefs = usePrefs();
  const today = useToday();
  const theme = useTheme();
  const progress = useProgress();
  if (prefs === "unknown" || !today || !theme || !progress) return <Skeleton label="Loading today's Drop" />;

  const out = publishedDrops(drops, today);
  if (!out.length) {
    return (
      <>
        <h1 className="display text-[40px]">The first Drop is on its way.</h1>
        <p className="mt-2 text-muted">Nothing has been published yet. Check back soon.</p>
      </>
    );
  }
  const [latest, previous] = out;

  // First visit: show the product itself, then one action.
  if (prefs === null) {
    return (
      <>
        <p className="label">AI, made clear</p>
        <h1 className="display mt-2 mb-3 text-[44px]">
          One small AI thing a day, explained for <span className="hl">your job.</span>
        </h1>
        <p className="mb-5 text-[16px] text-muted">Five minutes on your phone. Every Drop links to its source and is checked by a person.</p>
        <DropCard drop={latest} prefs={DEFAULT_PREFS} progress={progress[latest.number]} />
        <div className="card mt-4 p-[18px]">
          <h2 className="display text-[26px]">Make every Drop about your work</h2>
          <p className="mt-1 mb-4 text-[15px] text-muted">Three quick questions, under a minute. Your answers stay on this phone.</p>
          <Link href="/onboarding/" className="btn-primary w-full">
            Make it yours
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <p className="label">{greeting()}</p>
      <h1 className="display mt-2 mb-5 text-[42px]">
        One small thing <span className="hl">today.</span>
      </h1>
      <ProgressPicture theme={theme} progress={progress} today={today} dropNumber={latest.number} />
      {latest.publish_date !== today && (
        <p className="mb-3 text-[14px] text-muted">No new Drop today. Here&rsquo;s the latest, from {shortDate(latest.publish_date)}.</p>
      )}
      <DropCard drop={latest} prefs={prefs} progress={progress[latest.number]} />
      <MarkDone number={latest.number} progress={progress[latest.number]} today={today} />
      {previous && (
        <Link href={`/drop/${previous.number}/`} className="card lift mt-6 flex items-center justify-between gap-4 px-[18px] py-3.5">
          <span>
            <span className="label block">
              Previous · Drop {dropNo(previous.number)}
            </span>
            <span className="display mt-1 block text-[20px]">{previous.headline}</span>
          </span>
          <span aria-hidden="true" className="text-xl">
            →
          </span>
        </Link>
      )}
    </>
  );
}

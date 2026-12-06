"use client";
import { toggleDone, type DropProgress } from "@/lib/progress";

export function MarkDone({ number, progress, today }: { number: number; progress: DropProgress | undefined; today: string }) {
  const done = !!progress?.doneOn;
  return (
    <>
      <button type="button" aria-pressed={done} onClick={() => toggleDone(number, today)} className="btn-primary mt-4 w-full">
        {done ? "Done for today. See you tomorrow" : "Mark Drop as done"}
      </button>
      {done && <p className="mt-2 text-center text-[13px] text-muted">Tap again if you marked it by mistake.</p>}
    </>
  );
}

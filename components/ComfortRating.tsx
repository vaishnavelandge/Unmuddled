"use client";
import { setRating, useRatings } from "@/lib/ratings";

const WORDS = ["", "Lost", "Shaky", "Getting there", "Comfortable", "Could teach it"];

export function ComfortRating({ toolId, featureId, featureName }: { toolId: string; featureId: string; featureName: string }) {
  const ratings = useRatings();
  const current = ratings?.[`${toolId}/${featureId}`] ?? 0;
  return (
    <fieldset>
      <legend className="mb-2 text-[16px] font-semibold">How comfortable did that feel?</legend>
      <div className="flex gap-1.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={current === n}
            aria-label={`${n} out of 5, ${WORDS[n]}`}
            onClick={() => setRating(toolId, featureId, n)}
            className={`display min-h-12 flex-1 rounded-[12px] border-2 text-[18px] transition-transform active:scale-95 ${
              current === n ? "pop border-accent bg-accent text-accent-ink" : "border-line bg-surface text-ink hover:border-ink"
            }`}
          >
            {n}
          </button>
        ))}
      </div>
      <p className="mt-2 text-[14px] text-muted" aria-live="polite">
        {current ? `Saved: ${WORDS[current].toLowerCase()} (${current}/5) on ${featureName}.` : "1 is lost, 5 is you could teach it. Saved on this device only."}
      </p>
    </fieldset>
  );
}

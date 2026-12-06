"use client";
import { useEffect, useState } from "react";
import { useReveal } from "@/lib/use-reveal";
import type { Drop } from "@/lib/drop-schema";
import { dropNo, longDate, shortDate } from "@/lib/dates";
import { allVariants, pickVariant } from "@/lib/personalise";
import { ROLE_LABELS, type Prefs } from "@/lib/prefs";
import { markAnswered, markCopied, markLearned, type DropProgress } from "@/lib/progress";
import { PromptBlock } from "./PromptBlock";
import { CheckYourself } from "./CheckYourself";

function Step({ n, label, done, children }: { n: string; label: string; done: boolean; children: React.ReactNode }) {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} aria-label={label} className="border-t border-dashed border-line px-[18px] pt-4 pb-4">
      <div className="mb-2.5 flex items-end gap-3">
        <span aria-hidden="true" className="numeral" data-done={done}>
          {n}
        </span>
        <h3 className="step-label pb-0.5">
          {label}
          {done && <span className="sr-only"> (done)</span>}
        </h3>
      </div>
      {children}
    </section>
  );
}

export function DropCard({
  drop,
  prefs,
  progress,
  headingLevel = "h2",
}: {
  drop: Drop;
  prefs: Prefs;
  progress: DropProgress | undefined;
  headingLevel?: "h1" | "h2";
}) {
  const H = headingLevel;
  const preferred = pickVariant(drop, prefs.tools);
  const [toolKey, setToolKey] = useState(preferred.key);
  const variants = allVariants(drop);
  const current = variants.find((v) => v.key === toolKey) ?? preferred;
  const prompt = current.variant.prompt?.trim() ? current.variant.prompt : drop.try_it.prompt;
  const named = variants.filter((v) => v.key !== "free_default").map((v) => v.variant.name.replace("Microsoft ", ""));
  const wn = drop.whats_new;

  // Opening a Drop closes the Learn ring.
  useEffect(() => markLearned(drop.number), [drop.number]);

  return (
    <article className="card overflow-hidden">
      {drop.corrections.length > 0 && (
        <aside aria-label="Corrections" className="border-b border-line bg-soft px-[18px] py-3 text-[14px]">
          {drop.corrections.map((c, i) => (
            <p key={i}>
              <strong>Correction, {longDate(c.date)}:</strong> {c.note}
            </p>
          ))}
        </aside>
      )}
      <div className="px-[18px] pt-[18px] pb-3.5">
        <div className="flex items-center justify-between gap-3">
          <span className="label !text-accent-text">
            Drop {dropNo(drop.number)} · {drop.kind === "news" ? "News" : "Skill"}
            <span className="sr-only">, {shortDate(drop.publish_date)}</span>
          </span>
          <span className="rounded-full border-[1.5px] border-ink px-2.5 py-0.5 font-mono text-[12px] font-medium">5 MIN</span>
        </div>
        {drop.sample && (
          <p className="mt-2 inline-block rounded-md bg-ink px-2 py-0.5 text-[11px] font-bold tracking-wide text-bg uppercase">
            Sample · placeholder content
          </p>
        )}
        <H className="display mt-3 text-[30px] !leading-[1.02]">{drop.headline}</H>
      </div>

      <Step n="01" label="What it is" done={!!progress?.learned}>
        <p>{wn.body}</p>
        <p className="mt-2 text-[13px] text-muted">
          Source:{" "}
          <a href={wn.source_url} target="_blank" rel="noopener noreferrer" className="link font-semibold">
            {wn.source_name}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          · Published {longDate(wn.source_published)}
        </p>
      </Step>

      <Step n="02" label={`Why it matters ${roleLabel(prefs.role)}`} done={!!progress?.learned}>
        <p>{drop.why_it_matters[prefs.role]}</p>
      </Step>

      <Step n="03" label={`Try it ${current.key === "free_default" ? "yourself" : `in ${current.variant.name.replace("Microsoft ", "")}`}`} done={!!progress?.copied}>
        {variants.length > 1 && (
          <div role="group" aria-label="Choose the tool you'll use" className="mb-3 flex flex-wrap gap-1.5">
            {variants.map((v) => (
              <button
                key={v.key}
                type="button"
                aria-pressed={v.key === toolKey}
                onClick={() => setToolKey(v.key)}
                className="chip !min-h-9 !px-3 !text-[13px]"
              >
                {v.variant.name.replace("Microsoft ", "")}
              </button>
            ))}
          </div>
        )}
        <p className="mb-2 text-[14px] text-muted">
          <span className="font-semibold text-ink">Where:</span> {current.variant.where}
          {current.variant.note && <> {current.variant.note}</>}
        </p>
        {prefs.comfort === 1 && (
          <p className="mb-3 rounded-[14px] border border-line px-3.5 py-2.5 text-[14px]">
            <span className="hand mb-0.5 block text-[22px] leading-none text-accent-text">First time?</span>
            {drop.try_it.beginner_tip}
          </p>
        )}
        <ol className="mb-3 list-decimal space-y-1 pl-5 text-[15px] marker:font-semibold marker:text-muted">
          {drop.try_it.steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
        <PromptBlock prompt={prompt} onCopy={() => markCopied(drop.number)} />
        <p className="mt-3 text-[14px]">
          <span className="font-semibold">A good result: </span>
          {drop.try_it.good_result}
        </p>
      </Step>

      <Step n="04" label="Check yourself" done={progress?.picked !== undefined}>
        <CheckYourself
          question={drop.check_yourself.question}
          options={drop.check_yourself.options}
          picked={progress?.picked}
          onPick={(i) => markAnswered(drop.number, i, drop.check_yourself.options[i].correct)}
        />
      </Step>

      <div className="flex flex-wrap items-center justify-between gap-3 bg-soft px-[18px] py-3">
        <span className="font-mono text-[11px] tracking-[.04em] text-muted uppercase">{named.length ? `Works in ${listAnd(named)}` : "Works in any AI chat tool"}</span>
        {drop.checked_on && drop.checked_by ? (
          <span className="stamp">
            Checked by {drop.checked_by} · {shortDate(drop.checked_on).replace(/^\w+ /, "")}
          </span>
        ) : (
          <span className="stamp" style={{ background: "var(--wrong)" }}>
            Not checked yet
          </span>
        )}
      </div>
    </article>
  );
}

function roleLabel(r: Prefs["role"]) {
  if (r === "other") return "for you";
  if (r === "people") return "in people and HR";
  if (r === "projects") return "in project work";
  return "in " + ROLE_LABELS[r].split(" ")[0].toLowerCase();
}

function listAnd(xs: string[]) {
  if (xs.length <= 2) return xs.join(" and ");
  return xs.slice(0, -1).join(", ") + " and " + xs[xs.length - 1];
}

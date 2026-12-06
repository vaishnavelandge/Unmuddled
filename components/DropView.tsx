"use client";
import { useState } from "react";
import type { Drop } from "@/lib/drop-schema";
import { longDate } from "@/lib/dates";
import { allVariants, pickVariant } from "@/lib/personalise";
import { ROLE_LABELS, type Prefs } from "@/lib/prefs";
import { Masthead } from "./Masthead";
import { Ticket, TicketPart } from "./Ticket";
import { PromptBlock } from "./PromptBlock";
import { CheckedStamp } from "./CheckedStamp";
import { CheckYourself } from "./CheckYourself";

export function DropView({ drop, prefs, headingLevel = "h1" }: { drop: Drop; prefs: Prefs; headingLevel?: "h1" | "h2" }) {
  const preferred = pickVariant(drop, prefs.tools);
  const [toolKey, setToolKey] = useState(preferred.key);
  const variants = allVariants(drop);
  const current = variants.find((v) => v.key === toolKey) ?? preferred;
  const prompt = current.variant.prompt?.trim() ? current.variant.prompt : drop.try_it.prompt;
  const wn = drop.whats_new;

  return (
    <article className="lg:grid lg:grid-cols-[300px_minmax(0,640px)] lg:gap-12">
      <div className="lg:sticky lg:top-6 lg:self-start">
        {drop.sample && (
          <p className="label mb-4 inline-block rounded bg-ink px-2 py-1 text-lime">Sample Drop · placeholder content</p>
        )}
        <Masthead number={drop.number} date={drop.publish_date} headline={drop.headline} kind={drop.kind} as={headingLevel} />
      </div>
      <div className="max-w-[640px]">

      {drop.corrections.length > 0 && (
        <aside className="mb-5 rounded-xl border-2 border-ink bg-card p-4" aria-label="Corrections">
          <p className="label mb-1">Correction</p>
          {drop.corrections.map((c, i) => (
            <p key={i} className="text-[15px]">
              <span className="font-medium">{longDate(c.date)}:</span> {c.note}
            </p>
          ))}
        </aside>
      )}

      <Ticket>
        <TicketPart step="01" title="What's new" time="45s">
          <p>{wn.body}</p>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-rule pt-4">
            <p className="text-[15px] text-muted">
              Source:{" "}
              <a href={wn.source_url} className="font-medium text-cobalt underline underline-offset-2" target="_blank" rel="noopener noreferrer">
                {wn.source_name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>{" "}
              · Published {longDate(wn.source_published)}
              {drop.checked_on && drop.checked_by && (
                <>
                  {" "}
                  · Checked by {drop.checked_by} {longDate(drop.checked_on)}
                </>
              )}
            </p>
            {drop.checked_on ? (
              <CheckedStamp date={drop.checked_on} />
            ) : (
              <span className="label rounded bg-wrong px-2 py-1 text-white">Not checked yet</span>
            )}
          </div>
        </TicketPart>

        <TicketPart step="02" title={`Why it matters in ${shortRole(prefs.role)}`} time="30s">
          <p>{drop.why_it_matters[prefs.role]}</p>
        </TicketPart>

        <TicketPart step="03" title="Try it" time="2 min">
          {variants.length > 1 && (
            <div className="mb-4" role="group" aria-label="Choose the tool you'll use">
              <p className="label mb-2 text-muted">Using</p>
              <div className="flex flex-wrap gap-2">
                {variants.map((v) => (
                  <button
                    key={v.key}
                    type="button"
                    aria-pressed={v.key === toolKey}
                    onClick={() => setToolKey(v.key)}
                    className={`min-h-10 rounded-full border-2 px-3.5 text-[15px] ${
                      v.key === toolKey ? "border-ink bg-ink text-paper" : "border-rule bg-card hover:border-ink"
                    }`}
                  >
                    {v.variant.name}
                  </button>
                ))}
              </div>
            </div>
          )}
          <p className="mb-3 text-[15px]">
            <span className="font-medium">Where to try it:</span> {current.variant.where}
            {current.variant.note && <span className="block text-muted">{current.variant.note}</span>}
          </p>
          {prefs.comfort === 1 && (
            <p className="mb-4 rounded-lg border-l-4 border-cobalt bg-paper px-4 py-3 text-[15px]">
              <span className="label mb-1 block text-cobalt">First time? </span>
              {drop.try_it.beginner_tip}
            </p>
          )}
          <ol className="mb-5 space-y-2">
            {drop.try_it.steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="font-mono text-[15px] text-muted" aria-hidden="true">
                  {i + 1}.
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <PromptBlock prompt={prompt} worksIn={current.variant.name} />
          <p className="mt-5">
            <span className="label mb-1 block text-muted">A good result looks like</span>
            {drop.try_it.good_result}
          </p>
        </TicketPart>

        <TicketPart step="04" title="Check yourself" time="1 min">
          <CheckYourself key={drop.id} question={drop.check_yourself.question} options={drop.check_yourself.options} />
        </TicketPart>
      </Ticket>
      </div>
    </article>
  );
}

function shortRole(r: Prefs["role"]) {
  if (r === "other") return "your work";
  if (r === "people") return "People / HR";
  if (r === "sales") return "sales";
  if (r === "projects") return "project work";
  return ROLE_LABELS[r].toLowerCase();
}

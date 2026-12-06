"use client";
import { useTheme } from "@/lib/theme";
import { AnswerOption } from "./CheckYourself";
import { PromptBlock } from "./PromptBlock";
import { ProgressPicture } from "./ProgressPicture";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-6">
      <h2 className="step-label mb-4">{title}</h2>
      {children}
    </section>
  );
}

/** The parts of the style guide that change with the theme. */
export function StyleguideLive() {
  const theme = useTheme() ?? "garden";
  const sampleProgress = { 1: { doneOn: "2026-12-03", correct: true }, 2: { learned: true, copied: true } };
  return (
    <>
      <Section title="Type">
        <p className="display text-[34px]">Display · Bricolage Grotesque</p>
        <p className="display mt-2 text-[26px]">Drop headline · 26</p>
        <p className="mt-2">Body · Instrument Sans 16.5 / 1.55. Every tap target is at least 44px.</p>
        <p className="step-label mt-2">01 · Label · JetBrains Mono 12</p>
        <p className="hand mt-2 text-[24px]">Hand · Caveat, for notes and the stamp</p>
        <p className="display mt-2 text-[28px]">
          A <span className="hl">highlighted</span> word
        </p>
        <p className="mt-2 flex items-end gap-3">
          <span className="numeral">03</span>
          <span className="numeral" data-done="true">
            04
          </span>
          <span className="text-[13px] text-muted">Outlined step numbers fill when done</span>
        </p>
      </Section>

      <Section title="Colour tokens">
        <ul className="grid grid-cols-3 gap-2 text-[12px]">
          {["bg", "surface", "soft", "ink", "muted", "line", "accent", "a2", "a3"].map((t) => (
            <li key={t} className="overflow-hidden rounded-xl border border-line">
              <span className="block h-10" style={{ background: `var(--${t})` }} />
              <span className="block px-2 py-1 font-mono">--{t}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Buttons, links and chips">
        <div className="flex flex-col items-start gap-3">
          <button type="button" className="btn-primary w-full">
            Mark Drop as done
          </button>
          <button type="button" className="btn-primary w-full" disabled>
            Disabled
          </button>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className="btn-secondary">
              Copy prompt
            </button>
            <a href="#" className="link">
              A link
            </a>
            <span className="chip">Summarise</span>
            <span className="rounded-full bg-soft px-2.5 py-1 text-[12px] font-semibold">5 min</span>
          </div>
        </div>
      </Section>

      <Section title="Step divider, prompt block and stamp">
        <div className="card overflow-hidden">
          <div className="px-[18px] py-3.5">
            <p className="step-label mb-1.5">02 · Why it matters in operations</p>
            <p>One step of a Drop.</p>
          </div>
          <div className="border-t border-dashed border-line px-[18px] py-3.5">
            <p className="step-label mb-2">03 · Try it in Copilot</p>
            <PromptBlock prompt="Here are my meeting notes. List every decision, every action with an owner and a deadline." />
          </div>
          <div className="flex items-center justify-between bg-soft px-[18px] py-3">
            <span className="text-[12px] text-muted">Works in Copilot and ChatGPT</span>
            <span className="stamp">Checked by Vaish · 6 Dec</span>
          </div>
        </div>
      </Section>

      <Section title="Answer states">
        <ul className="flex flex-col gap-2">
          <li><AnswerOption state="default" text="Default" /></li>
          <li><AnswerOption state="selected" text="Selected" /></li>
          <li><AnswerOption state="correct" text="Correct" explanation="Each option explains itself once answered." disabled /></li>
          <li><AnswerOption state="wrong" text="Wrong" explanation="Shown the moment you tap." disabled /></li>
        </ul>
      </Section>

      <Section title="Progress picture (sample)">
        <ProgressPicture theme={theme} progress={sampleProgress} today="2026-12-03" dropNumber={2} />
      </Section>
    </>
  );
}

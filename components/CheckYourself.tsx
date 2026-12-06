"use client";
import type { Drop } from "@/lib/drop-schema";

type Options = Drop["check_yourself"]["options"];
export type OptionState = "default" | "selected" | "correct" | "wrong" | "other";

/** Tapping an option locks the answer and shows why each option is right or wrong. */
export function CheckYourself({
  question,
  options,
  picked,
  onPick,
}: {
  question: string;
  options: Options;
  picked: number | undefined;
  onPick: (i: number) => void;
}) {
  const answered = picked !== undefined;
  const gotIt = answered && options[picked]?.correct;
  return (
    <div>
      <p id="cy-q" className="mb-2.5 font-semibold">
        {question}
      </p>
      <ul className="flex flex-col gap-2" aria-labelledby="cy-q">
        {options.map((o, i) => {
          const state: OptionState = !answered ? "default" : o.correct ? "correct" : picked === i ? "wrong" : "other";
          return (
            <li key={i}>
              <AnswerOption state={state} text={o.text} explanation={answered ? o.explanation : undefined} disabled={answered} onClick={() => onPick(i)} />
            </li>
          );
        })}
      </ul>
      <p role="status" aria-live="polite" className="mt-3 min-h-6 text-[14px] font-semibold">
        {answered && (gotIt ? "Right answer. The other two explain why they miss." : "Not quite. The right answer is highlighted.")}
      </p>
    </div>
  );
}

export function AnswerOption({
  state,
  text,
  explanation,
  disabled,
  onClick,
}: {
  state: OptionState;
  text: string;
  explanation?: string;
  disabled?: boolean;
  onClick?: () => void;
}) {
  const look = {
    default: "border-line bg-surface hover:border-muted",
    selected: "border-accent bg-surface",
    correct: "border-accent bg-soft",
    wrong: "border-wrong bg-surface",
    other: "border-line bg-surface",
  }[state];
  const sr = { correct: " Correct answer.", wrong: " Your answer, not right.", default: "", selected: "", other: "" }[state];
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={state === "selected" || state === "wrong" || (state === "correct" && disabled) ? true : undefined}
      className={`w-full rounded-[14px] border-2 px-3.5 py-3 text-left disabled:cursor-default ${look}`}
    >
      <span className="flex items-start justify-between gap-3">
        <span className="block text-[15px] font-semibold">{text}</span>
        {state === "correct" && (
          <span className="pop flex size-6 flex-none items-center justify-center rounded-full bg-accent text-[13px] text-accent-ink" aria-hidden="true">
            ✓
          </span>
        )}
        {state === "wrong" && (
          <span className="pop flex size-6 flex-none items-center justify-center rounded-full bg-wrong text-[13px] text-bg" aria-hidden="true">
            ✕
          </span>
        )}
      </span>
      <span className="sr-only">{sr}</span>
      {explanation && <span className="mt-1 block text-[13px] leading-snug text-muted">{explanation}</span>}
    </button>
  );
}

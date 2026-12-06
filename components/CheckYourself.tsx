"use client";
import { useState } from "react";
import type { Drop } from "@/lib/drop-schema";
import { CheckedStamp } from "./CheckedStamp";

type Options = Drop["check_yourself"]["options"];

export function CheckYourself({ question, options }: { question: string; options: Options }) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  const gotIt = answered && options[picked].correct;

  return (
    <div>
      <p className="mb-4 font-medium" id="cy-question">
        {question}
      </p>
      <ul className="space-y-3" aria-labelledby="cy-question">
        {options.map((o, i) => {
          const isPicked = picked === i;
          const state = !answered ? "default" : o.correct ? "correct" : isPicked ? "wrong" : "other";
          return (
            <li key={i}>
              <OptionButton
                state={state}
                letter={String.fromCharCode(65 + i)}
                text={o.text}
                disabled={answered}
                onClick={() => setPicked(i)}
              />
              {answered && (
                <p className={`mt-1.5 pl-11 text-[15px] ${state === "other" ? "text-muted" : "text-ink"}`}>
                  {o.explanation}
                </p>
              )}
            </li>
          );
        })}
      </ul>
      <div role="status" aria-live="polite" className="mt-5 min-h-[2.5rem]">
        {answered && (
          <div className="flex items-center gap-4">
            <CheckedStamp label={gotIt ? "Spot on" : "Now you know"} animate />
            <p className="text-[15px]">
              {gotIt ? "Right answer. Read the other two to see why they miss." : "Not quite. The right answer is marked above."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function OptionButton({
  state,
  letter,
  text,
  disabled,
  onClick,
}: {
  state: "default" | "selected" | "correct" | "wrong" | "other";
  letter: string;
  text: string;
  disabled?: boolean;
  onClick?: () => void;
}) {
  const styles = {
    default: "border-rule bg-card hover:border-ink",
    selected: "border-cobalt bg-card ring-2 ring-cobalt",
    correct: "border-ink bg-lime/60",
    wrong: "border-wrong bg-[#fdecea]",
    other: "border-rule bg-card opacity-80",
  }[state];
  const badge = {
    default: "bg-paper text-ink",
    selected: "bg-cobalt text-white",
    correct: "bg-ink text-lime",
    wrong: "bg-wrong text-white",
    other: "bg-paper text-muted",
  }[state];
  const srState = { correct: " (correct answer)", wrong: " (your answer, not right)", default: "", selected: "", other: "" }[
    state
  ];
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`flex min-h-12 w-full items-start gap-3 rounded-xl border-2 px-3 py-3 text-left transition-colors disabled:cursor-default ${styles}`}
    >
      <span
        className={`mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full font-mono text-[14px] ${badge}`}
        aria-hidden="true"
      >
        {state === "correct" ? "✓" : state === "wrong" ? "✕" : letter}
      </span>
      <span>
        {text}
        <span className="sr-only">{srState}</span>
      </span>
    </button>
  );
}

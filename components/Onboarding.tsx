"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Role, Tool } from "@/lib/drop-schema";
import { savePrefs, usePrefs, type Comfort, type Prefs } from "@/lib/prefs";
import { ComfortField, RoleField, ToolsField } from "./PrefsFields";

export function Onboarding() {
  const saved = usePrefs();
  if (saved === "unknown") return <div className="h-96 max-w-[640px] animate-pulse rounded-2xl bg-card" aria-busy="true" />;
  // Start from saved answers if someone comes back here.
  return <Steps initial={saved} />;
}

function Steps({ initial }: { initial: Prefs | null }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [role, setRole] = useState<Role | null>(initial?.role ?? null);
  const [comfort, setComfort] = useState<Comfort | null>(initial?.comfort ?? null);
  const [tools, setTools] = useState<Tool[]>(initial?.tools ?? []);
  const panel = useRef<HTMLDivElement>(null);

  // Move focus to the new question so keyboard and screen-reader users follow along.
  useEffect(() => {
    panel.current?.querySelector<HTMLElement>("legend")?.focus();
  }, [step]);

  const canNext = (step === 0 && role) || (step === 1 && comfort) || step === 2;

  function next() {
    if (step < 2) return setStep(step + 1);
    savePrefs({ role: role!, comfort: comfort!, tools });
    router.push("/");
  }

  return (
    <div className="max-w-[640px] pt-2 pb-8">
      <div className="mb-8 flex items-center gap-3">
        <ol className="flex gap-2" aria-label={`Question ${step + 1} of 3`}>
          {[0, 1, 2].map((i) => (
            <li
              key={i}
              aria-hidden="true"
              className={`h-2.5 rounded-full transition-all ${i === step ? "w-8 bg-signal" : i < step ? "w-2.5 bg-ink" : "w-2.5 bg-rule"}`}
            />
          ))}
        </ol>
        <span className="label text-muted">{step + 1} of 3</span>
      </div>

      <div ref={panel} className="[&_legend]:outline-none" onKeyDown={(e) => e.key === "Enter" && canNext && next()}>
        {step === 0 && <RoleField value={role} onChange={setRole} />}
        {step === 1 && <ComfortField value={comfort} onChange={setComfort} />}
        {step === 2 && <ToolsField value={tools} onChange={setTools} />}
      </div>

      <div className="mt-8 flex items-center gap-4">
        <button
          type="button"
          onClick={next}
          disabled={!canNext}
          className="min-h-12 rounded-xl bg-signal px-6 font-medium text-ink disabled:cursor-not-allowed disabled:bg-rule disabled:text-muted"
        >
          {step < 2 ? "Next" : "Show my Drop"}
        </button>
        {step > 0 && (
          <button type="button" onClick={() => setStep(step - 1)} className="min-h-12 px-2 text-cobalt underline underline-offset-2">
            Back
          </button>
        )}
      </div>
      <p className="mt-6 text-[15px] text-muted">Your answers are saved on this device only. Change them any time in Settings.</p>
    </div>
  );
}

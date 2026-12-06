"use client";
import Link from "next/link";
import { COMFORT_LABELS, ROLE_LABELS, TOOL_LABELS, usePrefs } from "@/lib/prefs";
import { ThemeCards } from "./ThemeSwitch";

export function YouScreen() {
  const prefs = usePrefs();
  const known = prefs !== "unknown" && prefs !== null;
  const rows = known
    ? [
        ["Role", ROLE_LABELS[prefs.role]],
        ["Comfort level", COMFORT_LABELS[prefs.comfort]],
        ["Tools at work", prefs.tools.length ? prefs.tools.map((t) => TOOL_LABELS[t].replace("Microsoft ", "")).join(", ") : "Not sure"],
      ]
    : [];

  return (
    <>
      <div className="mb-5 flex items-center gap-3.5">
        <span aria-hidden="true" className="flex size-14 items-center justify-center rounded-full bg-accent text-[22px] font-bold text-accent-ink">
          {known ? ROLE_LABELS[prefs.role][0] : "?"}
        </span>
        <div>
          <h1 className="display text-[28px] leading-tight">You</h1>
          <p className="mt-0.5 text-[14px] text-muted">{known ? `${ROLE_LABELS[prefs.role]} · ${COMFORT_LABELS[prefs.comfort]}` : "Not set up yet"}</p>
        </div>
      </div>

      {prefs === "unknown" ? (
        <div className="mb-6 h-40 animate-pulse rounded-[var(--radius)] bg-surface" aria-busy="true" />
      ) : known ? (
        <>
          <dl className="card mb-3 px-4 py-1">
            {rows.map(([k, v], i) => (
              <div key={k} className={`flex justify-between gap-4 py-3.5 text-[15px] ${i < rows.length - 1 ? "border-b border-line" : ""}`}>
                <dt>{k}</dt>
                <dd className="text-right font-bold">{v}</dd>
              </div>
            ))}
          </dl>
          <Link href="/onboarding/" className="btn-secondary mb-7">
            Change my answers
          </Link>
        </>
      ) : (
        <div className="card mb-7 p-[18px]">
          <p className="mb-3 text-[15px]">Answer three quick questions and every Drop is written for your job.</p>
          <Link href="/onboarding/" className="btn-primary w-full">
            Make it yours
          </Link>
        </div>
      )}

      <h2 className="mb-1 text-[18px] font-bold">Look and feel</h2>
      <p className="mb-3 text-[14px] text-muted">Pick the one that makes you want to come back.</p>
      <ThemeCards />

      <div className="mt-8 space-y-2 text-[14px] text-muted">
        <p>
          <Link href="/how-drops-are-made/" className="link">
            How Drops are made
          </Link>
        </p>
        <p>Your answers, theme and progress are saved on this device only. No accounts, no tracking.</p>
      </div>
    </>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";

export function PromptBlock({ prompt, worksIn }: { prompt: string; worksIn: string }) {
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied("idle"), 2200);
  }

  return (
    <figure className="overflow-hidden rounded-xl bg-ink text-paper">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-white/15 px-4 py-2.5">
        <span className="label whitespace-nowrap text-paper/80">Prompt to copy</span>
        <span className="label rounded-full border border-paper/40 px-2 py-0.5 text-paper/90">Works in {worksIn}</span>
      </figcaption>
      <pre className="px-4 py-4 font-mono text-[15px] leading-relaxed whitespace-pre-wrap">{prompt}</pre>
      <div className="flex items-center gap-3 px-4 pb-4">
        <button
          type="button"
          onClick={copy}
          className="min-h-11 rounded-lg bg-signal px-4 font-medium text-ink transition-transform active:scale-[0.97]"
        >
          {copied === "ok" ? "Copied" : "Copy prompt"}
        </button>
        <span role="status" aria-live="polite" className="text-[15px] text-paper/85">
          {copied === "ok" && "Prompt copied. Paste it into the tool."}
          {copied === "fail" && "Couldn't copy. Press and hold the text to copy it."}
        </span>
      </div>
    </figure>
  );
}

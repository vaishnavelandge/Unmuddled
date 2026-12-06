"use client";
import { useEffect, useRef, useState } from "react";

export function PromptBlock({ prompt, onCopy }: { prompt: string; onCopy?: () => void }) {
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied("ok");
      onCopy?.();
    } catch {
      setCopied("fail");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied("idle"), 2400);
  }

  return (
    <div>
      <p className="rounded-[14px] bg-soft px-3.5 py-3 text-[15px] leading-relaxed whitespace-pre-wrap">
        <span aria-hidden="true">“</span>
        {prompt}
        <span aria-hidden="true">”</span>
      </p>
      <div className="mt-2.5 flex flex-wrap items-center gap-3">
        <button type="button" onClick={copy} className="btn-secondary">
          {copied === "ok" ? "Copied" : "Copy prompt"}
        </button>
        <span role="status" aria-live="polite" className="text-[14px] text-muted">
          {copied === "ok" && "Now paste it into the tool."}
          {copied === "fail" && "Couldn't copy. Press and hold the text to copy it."}
        </span>
      </div>
    </div>
  );
}

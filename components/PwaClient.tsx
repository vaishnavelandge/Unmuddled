"use client";
import { useEffect, useState } from "react";
import { getFlag, setFlag } from "@/lib/prefs";

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

function isStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

/** Registers the service worker and shows the "Add to home screen" card from the second visit. */
export function PwaClient() {
  const [mode, setMode] = useState<null | "ios" | "android">(null);
  const [promptEvent, setPromptEvent] = useState<InstallEvent | null>(null);

  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    // Count visits (once per browser session), not page views.
    let visits = Number(getFlag("visits") ?? "0");
    try {
      if (!sessionStorage.getItem("plainly:counted")) {
        sessionStorage.setItem("plainly:counted", "1");
        visits += 1;
        setFlag("visits", String(visits));
      }
    } catch {
      /* storage blocked: never show the card */
    }

    const eligible = () => visits >= 2 && !getFlag("install-dismissed") && !getFlag("installed") && !isStandalone();
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    // Deferred so the card appears after first paint, not during hydration.
    const iosTimer = ios && eligible() ? window.setTimeout(() => setMode("ios"), 1200) : undefined;

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPromptEvent(e as InstallEvent);
      if (eligible()) setMode("android");
    };
    const onInstalled = () => {
      setFlag("installed", "1");
      setMode(null);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.clearTimeout(iosTimer);
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!mode) return null;

  const dismiss = () => {
    setFlag("install-dismissed", "1");
    setMode(null);
  };

  return (
    <aside
      aria-label="Add Plainly to your home screen"
      className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-[520px] rounded-2xl bg-ink p-5 text-paper shadow-2xl"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-display text-xl font-semibold">Add Plainly to your home screen</p>
        <button type="button" onClick={dismiss} className="-mt-1 -mr-1 size-10 shrink-0 rounded-lg text-2xl leading-none hover:bg-white/10" aria-label="Dismiss">
          ×
        </button>
      </div>
      {mode === "ios" ? (
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-[15px] text-paper/90">
          <li>Tap the Share button in Safari (the square with an arrow).</li>
          <li>Scroll down and tap &ldquo;Add to Home Screen&rdquo;.</li>
          <li>Tap &ldquo;Add&rdquo;.</li>
        </ol>
      ) : (
        <>
          <p className="mt-1 text-[15px] text-paper/90">It opens like an app and works without signal.</p>
          <button
            type="button"
            className="mt-4 min-h-12 rounded-xl bg-signal px-6 font-medium text-ink"
            onClick={async () => {
              if (!promptEvent) return;
              await promptEvent.prompt();
              const { outcome } = await promptEvent.userChoice;
              if (outcome === "accepted") setFlag("installed", "1");
              setMode(null);
            }}
          >
            Install
          </button>
        </>
      )}
    </aside>
  );
}

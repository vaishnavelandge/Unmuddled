"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { searchTools } from "@/lib/search";
import { CATEGORY_KEYS, type Category, type ToolSummary } from "@/lib/tool-schema";
import { logoUrl } from "./ToolLogo";

// Short chip labels; the full names live in CATEGORIES.
const SHORT: Record<Category, string> = {
  "slides-design": "Slides & design",
  "study-research": "Study & research",
  images: "Images",
  video: "Video",
  "music-voice": "Music & voice",
  "meetings-productivity": "Meetings",
  "build-apps-sites": "Build apps",
  writing: "Writing",
  "chat-assistants": "Chat assistants",
  "sales-outreach": "Sales",
  "email-browser": "Email & browser",
};
const colour = (c: Category) => `var(--k${CATEGORY_KEYS.indexOf(c)})`;
const IDEAS = ["slides", "a podcast", "a logo"];
const STEP = 48; // pixels of scrolling per tool

type Dims = { core: number; t: number; gap: number; ring: number };

function dims(): Dims {
  const small = innerWidth < 760;
  const s = Math.min(innerWidth, innerHeight * 1.3);
  return small
    ? { core: Math.min(250, innerWidth - 110), t: 62, gap: 94, ring: 112 }
    : { core: Math.min(400, s * 0.36), t: 92, gap: 150, ring: 200 };
}

// Archimedean spiral placed by distance along the arm: r = sqrt(r0² + 2·c·s), θ = (r − r0)/c
function at(s: number, d: Dims) {
  const r0 = d.core / 2 + d.t * 0.95;
  const c = d.ring / (2 * Math.PI);
  const r = Math.sqrt(r0 * r0 + 2 * c * Math.max(0, s));
  return { r, th: (r - r0) / c };
}

/**
 * Home: every tool sits on a spiral around one question. Scrolling draws the tools
 * in toward the question; cards near it are full size, cards further out shrink and fade.
 * Opening a card grows it to fill the screen, then shows that tool's page.
 */
export function GalaxyScreen({ tools }: { tools: ToolSummary[] }) {
  const router = useRouter();
  const [cat, setCat] = useState<Category | null>(null);
  const [q, setQ] = useState("");
  const [draft, setDraft] = useState("");
  const [d, setD] = useState<Dims | null>(null);
  const [opening, setOpening] = useState<{ id: string; rect: DOMRect; full: boolean } | null>(null);
  const tileRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const trackRef = useRef<SVGSVGElement>(null);
  const pos = useRef({ cur: 0, tgt: 0 });

  const list = useMemo(() => {
    const inCat = tools.filter((t) => !cat || t.category === cat);
    if (q) return searchTools(inCat, q);
    return [...inCat].sort((a, b) => Number(b.pick === "main") - Number(a.pick === "main") || CATEGORY_KEYS.indexOf(a.category) - CATEGORY_KEYS.indexOf(b.category));
  }, [tools, cat, q]);

  // Size from the window, and again when it changes.
  useEffect(() => {
    const size = () => setD(dims());
    size();
    addEventListener("resize", size);
    return () => removeEventListener("resize", size);
  }, []);

  // Typing filters after a short pause.
  useEffect(() => {
    const id = setTimeout(() => setQ(draft.trim()), 180);
    return () => clearTimeout(id);
  }, [draft]);

  // A new list starts from the top.
  useEffect(() => {
    scrollTo(0, 0);
    pos.current = { cur: 0, tgt: 0 };
  }, [list]);

  // Scroll drives the spiral.
  useEffect(() => {
    if (!d) return;
    // Draws only while the spiral is catching up with the scroll, then sleeps (saves battery).
    let raf = 0;
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onScroll = () => {
      pos.current.tgt = scrollY / STEP;
      wake();
    };
    addEventListener("scroll", onScroll, { passive: true });
    const frame = () => {
      raf = 0;
      const p = pos.current;
      p.cur += (p.tgt - p.cur) * 0.1;
      const settled = Math.abs(p.tgt - p.cur) < 0.002;
      if (settled) p.cur = p.tgt;
      const spin = p.cur * -2.2;
      if (trackRef.current) trackRef.current.style.transform = `rotate(${spin}deg)`;
      const reach = Math.hypot(innerWidth, innerHeight) / 2 + d.t;
      tileRefs.current.forEach((el, i) => {
        if (!el) return;
        const s = (i - p.cur) * d.gap;
        const pt = at(s, d);
        const a = pt.th + (spin * Math.PI) / 180;
        const sink = s < 0 ? Math.max(0, 1 + s / (d.gap * 1.2)) : 1; // cards that reach the question shrink into it
        const vis = sink > 0.02 && pt.r < reach;
        el.style.visibility = vis ? "visible" : "hidden";
        el.tabIndex = vis ? 0 : -1;
        if (!vis) return;
        const far = Math.min(1, Math.max(0, (pt.r - d.core / 2 - d.t) / (reach - d.core / 2 - d.t)));
        el.style.transform = `translate(${pt.r * Math.cos(a)}px,${pt.r * Math.sin(a)}px) scale(${sink * (1 - far * 0.55)})`;
        el.style.opacity = String(sink * (1 - far * 0.7));
        el.style.setProperty("--name", String(far < 0.45 ? 1 : Math.max(0, 1 - (far - 0.45) * 4)));
      });
      if (!settled) wake();
    };
    wake();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
    };
  }, [d, list]);

  function open(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // let new-tab clicks through
    e.preventDefault();
    const href = `/tools/${id}/`;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return router.push(href);
    setOpening({ id, rect: e.currentTarget.querySelector(".g-art")!.getBoundingClientRect(), full: false });
    requestAnimationFrame(() => requestAnimationFrame(() => setOpening((o) => o && { ...o, full: true })));
    router.prefetch(href);
    setTimeout(() => router.push(href), 560);
  }

  const track = useMemo(() => {
    if (!d) return "";
    const pts: string[] = [];
    for (let s = 0; s < (list.length + 8) * d.gap; s += 20) {
      const p = at(s, d);
      pts.push(`${(p.r * Math.cos(p.th)).toFixed(1)} ${(p.r * Math.sin(p.th)).toFixed(1)}`);
    }
    return `M${pts.join("L")}`;
  }, [d, list.length]);

  return (
    <div className="galaxy-page">
      <div className="g-stage" style={d ? ({ "--t": `${d.t}px`, "--core-d": `${d.core}px` } as React.CSSProperties) : undefined}>
        <div className="g-spin">
          <svg ref={trackRef} className="g-track" aria-hidden="true">
            <path d={track} />
          </svg>
          {d &&
            list.map((t, i) => (
              <Link
                key={t.id}
                href={`/tools/${t.id}/`}
                ref={(el) => {
                  tileRefs.current[i] = el;
                }}
                className="g-tile"
                style={{ "--c": colour(t.category) } as React.CSSProperties}
                aria-label={`${t.name}: ${t.one_liner}`}
                onClick={(e) => open(e, t.id)}
              >
                <Art name={t.name} url={t.url} />
                <span className="g-name" aria-hidden="true">
                  {t.name}
                </span>
              </Link>
            ))}
        </div>
        <div className="g-core">
          <h1>What are you working on?</h1>
          <form role="search" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="g-q" className="sr-only">
              Search tools by task
            </label>
            <input id="g-q" type="search" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Try “slides” or “notes”" autoComplete="off" />
          </form>
          <div className="g-ideas">
            {IDEAS.map((w) => (
              <button key={w} type="button" onClick={() => setDraft(w.replace(/^an? /, ""))}>
                {w}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="g-scroller" style={{ height: `calc(${list.length * STEP}px + 100dvh)` }} />

      <p className="g-count" aria-live="polite">
        {list.length ? (
          <>
            {list.length} tools ·{" "}
            <Link href="/explore/" className="underline underline-offset-2">
              See all as a list
            </Link>
          </>
        ) : (
          <>Nothing for “{q}” yet. Try “slides”, “voice” or “notes”.</>
        )}
      </p>

      <nav className="g-cats" aria-label="Categories">
        <button type="button" aria-pressed={cat === null} onClick={() => setCat(null)}>
          Everything
        </button>
        {CATEGORY_KEYS.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
            <i style={{ background: colour(c) }} />
            {SHORT[c]}
          </button>
        ))}
      </nav>

      {opening && (
        <div
          className="g-opening"
          aria-hidden="true"
          style={
            opening.full
              ? { left: 0, top: 0, width: "100vw", height: "100dvh", borderRadius: 0 }
              : { left: opening.rect.left, top: opening.rect.top, width: opening.rect.width, height: opening.rect.height }
          }
        />
      )}
    </div>
  );
}

/** The tool's own logo filling the card. Small logos sit crisp over a blurred copy of themselves. */
function Art({ name, url }: { name: string; url: string }) {
  const src = logoUrl(url, 256);
  const [state, setState] = useState<"loading" | "full" | "small" | "none">("loading");
  return (
    <span className={`g-art ${state}`}>
      {state === "none" ? (
        <span className="g-letter">{name.charAt(0)}</span>
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="g-bg" src={src} alt="" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="g-fg"
            src={src}
            alt=""
            onLoad={(e) => setState(e.currentTarget.naturalWidth >= 96 ? "full" : "small")}
            onError={() => setState("none")}
          />
        </>
      )}
    </span>
  );
}

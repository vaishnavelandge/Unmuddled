"use client";
import { rings, summary, XP, type Progress } from "@/lib/progress";
import type { ThemeKey } from "@/lib/theme";

/** The theme's picture of progress: a garden, a streak and XP bar, or three rings. */
export function ProgressPicture({
  theme,
  progress,
  today,
  dropNumber,
}: {
  theme: ThemeKey;
  progress: Progress;
  today: string;
  dropNumber: number;
}) {
  const s = summary(progress, today);
  return (
    <section aria-label="Your progress" className="card mb-4 px-[18px] py-4">
      {theme === "garden" && <Garden count={s.doneCount} />}
      {theme === "arcade" && <Arcade streak={s.streak} level={s.level} xp={s.xpInLevel} />}
      {theme === "aurora" && <Rings r={rings(progress[dropNumber])} />}
    </section>
  );
}

const TOPS = [22, 14, 28, 18, 24];
const BLOOMS = ["#F2C94C", "#FF7A59", "#F2C94C", "#FF7A59", "#F2C94C"];

function Garden({ count }: { count: number }) {
  // A bed of five pots. Each finished Drop grows one; a full bed starts a new one.
  const grown = count === 0 ? 0 : ((count - 1) % 5) + 1;
  return (
    <>
      <div className="flex h-[70px] items-end justify-between" role="img" aria-label={`${grown} of 5 pots in this bed have grown`}>
        {TOPS.map((top, i) => (
          <svg key={i} width="48" height="70" viewBox="0 0 48 70" aria-hidden="true">
            {i < grown && (
              <g className={i === grown - 1 ? "pop" : undefined} style={{ transformOrigin: "24px 60px" }}>
                <path d={`M24 60 V${top}`} stroke="#2F6B4F" strokeWidth="3" strokeLinecap="round" fill="none" />
                <ellipse cx="16" cy={top + 16} rx="9" ry="4.5" fill="#4F8A66" transform={`rotate(-28 16 ${top + 16})`} />
                <ellipse cx="32" cy={top + 24} rx="9" ry="4.5" fill="#6FA67F" transform={`rotate(28 32 ${top + 24})`} />
                <circle cx="24" cy={top} r="4.5" fill={BLOOMS[i]} />
              </g>
            )}
            <ellipse cx="24" cy="62" rx="18" ry="5" fill="#C9B89A" />
          </svg>
        ))}
      </div>
      <p className="mt-2.5 text-[14px] font-semibold">
        {count === 0 ? "Your first plant is waiting." : `${count} ${count === 1 ? "plant" : "plants"} and growing`}
      </p>
      <p className="mt-0.5 text-[13px] text-muted">Each Drop you finish plants something new.</p>
    </>
  );
}

function Arcade({ streak, level, xp }: { streak: number; level: number; xp: number }) {
  const pct = Math.round((xp / XP.perLevel) * 100);
  return (
    <div className="flex items-center gap-3.5">
      <div className="flex size-[52px] flex-none items-center justify-center rounded-2xl bg-[#FFF0E5]">
        <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2c1 4 5 5.5 5 10.5A5 5 0 0 1 7 12.5c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9z" fill={streak ? "#FF8A3D" : "#D9D4EA"} />
        </svg>
      </div>
      <div className="flex-1">
        <p className="display text-[20px] leading-tight">{streak ? `${streak}-day streak` : "Start a streak today"}</p>
        <p className="mt-0.5 mb-2 text-[13px] text-muted">
          Level {level} · {xp} / {XP.perLevel} XP
        </p>
        <div
          className="h-3 overflow-hidden rounded-full bg-soft"
          role="progressbar"
          aria-label={`Level ${level} progress`}
          aria-valuemin={0}
          aria-valuemax={XP.perLevel}
          aria-valuenow={xp}
        >
          <div className="h-full rounded-full bg-accent transition-[width] duration-500" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}

const RINGS = [
  { key: "learn", label: "Learn", r: 46, color: "#2DE2C3" },
  { key: "try", label: "Try", r: 34, color: "#A78BFA" },
  { key: "check", label: "Check", r: 22, color: "#FFB86B" },
] as const;

function Rings({ r }: { r: { learn: number; try: number; check: number } }) {
  const word = (v: number) => (v >= 1 ? "done" : v > 0 ? "halfway" : "not yet");
  const aria = RINGS.map((x) => `${x.label} ${word(r[x.key])}`).join(", ");
  return (
    <div className="flex items-center gap-[18px]">
      <svg width="104" height="104" viewBox="0 0 104 104" role="img" aria-label={`Today's rings: ${aria}`}>
        <g transform="rotate(-90 52 52)" fill="none" strokeWidth="8" strokeLinecap="round">
          {RINGS.map((x) => {
            const c = 2 * Math.PI * x.r;
            const v = r[x.key];
            return (
              <g key={x.key}>
                <circle cx="52" cy="52" r={x.r} stroke="#1F2533" />
                {v > 0 && (
                  <circle cx="52" cy="52" r={x.r} stroke={x.color} strokeDasharray={`${c * v} ${c}`} className="transition-[stroke-dasharray] duration-500" />
                )}
              </g>
            );
          })}
        </g>
      </svg>
      <div className="flex flex-col gap-1.5 text-[14px]">
        {RINGS.map((x) => (
          <span key={x.key}>
            <b style={{ color: x.color }}>{x.label}</b> · {word(r[x.key])}
          </span>
        ))}
      </div>
    </div>
  );
}

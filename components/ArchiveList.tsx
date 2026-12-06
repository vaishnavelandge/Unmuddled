"use client";
import Link from "next/link";
import { dropNo, publishedDrops, shortDate } from "@/lib/dates";
import { useToday } from "@/lib/use-today";

type Item = { number: number; headline: string; publish_date: string; kind: "news" | "skill" };

export function ArchiveList({ items }: { items: Item[] }) {
  const today = useToday();
  if (!today) return <div className="h-40 max-w-[720px] animate-pulse rounded-2xl bg-card" aria-busy="true" />;
  const out = publishedDrops(items, today);
  if (!out.length) return <p>No Drops yet.</p>;
  return (
    <ol className="max-w-[720px] divide-y divide-rule overflow-hidden rounded-2xl bg-card">
      {out.map((d) => (
        <li key={d.number}>
          <Link href={`/drop/${d.number}/`} className="flex items-baseline gap-4 px-5 py-4 hover:bg-paper">
            <span className="w-12 shrink-0 font-mono text-[15px] text-muted">{dropNo(d.number)}</span>
            <span className="flex-1">
              <span className="font-medium">{d.headline}</span>
              <span className="label mt-1 block text-muted">
                {shortDate(d.publish_date)} · {d.kind === "news" ? "What changed" : "Skill"}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

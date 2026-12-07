import type { Metadata } from "next";
import Link from "next/link";
import { getAllTools } from "@/lib/tools";
import { CATEGORIES, CATEGORY_KEYS } from "@/lib/tool-schema";

export const metadata: Metadata = { title: "Categories" };

// Tile colours: each passes AA with white text.
const TILES = ["#2F6B4F", "#6A4FE0", "#3563D9", "#A1366E", "#0E7A60", "#B5573A", "#1F5FBF", "#B83D63", "#3A3A3A", "#176F80", "#7A2BC4"];

export default function Page() {
  const tools = getAllTools();
  return (
    <>
      <h1 className="display mt-1 mb-4 text-[42px] sm:text-[52px] lg:text-[64px]">Categories</h1>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:gap-4">
        {CATEGORY_KEYS.map((c, i) => {
          const n = tools.filter((t) => t.category === c).length;
          return (
            <li key={c}>
              <Link
                href={`/?cat=${c}`}
                className="lift flex min-h-[104px] flex-col justify-between rounded-[18px] p-4 text-white"
                style={{ background: TILES[i % TILES.length] }}
              >
                <span className="display text-[21px] !leading-[1.05]">{CATEGORIES[c]}</span>
                <span className="font-mono text-[12px] tracking-[.04em] uppercase opacity-90">{n === 0 ? "Coming soon" : `${n} ${n === 1 ? "tool" : "tools"}`}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

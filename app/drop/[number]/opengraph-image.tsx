import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getAllDrops, getDrop } from "@/lib/drops";
import { dropNo } from "@/lib/dates";

export const alt = "An Unmuddled Drop";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllDrops().map((d) => ({ number: String(d.number) }));
}

const fonts = Promise.all([
  readFile(join(process.cwd(), "assets/fonts/Bricolage-800.woff")),
  readFile(join(process.cwd(), "assets/fonts/InstrumentSans-600.woff")),
  readFile(join(process.cwd(), "assets/fonts/Caveat-600.woff")),
]);

// Share card in the Garden theme: mist background, forest green, a row of plants.
export default async function Image({ params }: { params: Promise<{ number: string }> }) {
  const drop = getDrop(Number((await params).number));
  const [display, sans, hand] = await fonts;
  const headline = drop?.headline ?? "One small AI thing a day";
  const plant = (top: number, bloom: string) => (
    <svg width="64" height="96" viewBox="0 0 48 70">
      <path d={`M24 60 V${top}`} stroke="#2F6B4F" strokeWidth="3" strokeLinecap="round" fill="none" />
      <ellipse cx="16" cy={top + 16} rx="9" ry="4.5" fill="#4F8A66" transform={`rotate(-28 16 ${top + 16})`} />
      <ellipse cx="32" cy={top + 24} rx="9" ry="4.5" fill="#6FA67F" transform={`rotate(28 32 ${top + 24})`} />
      <circle cx="24" cy={top} r="4.5" fill={bloom} />
      <ellipse cx="24" cy="62" rx="18" ry="5" fill="#C9B89A" />
    </svg>
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#F3F6F2", padding: 64, color: "#12241D", fontFamily: "Instrument Sans" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "Bricolage", fontSize: 52, letterSpacing: -1.5 }}>Unmuddled</span>
          <span style={{ fontSize: 24, letterSpacing: 2, textTransform: "uppercase", color: "#2F6B4F" }}>
            Drop {drop ? dropNo(drop.number) : ""} · {drop?.kind === "news" ? "News" : "Skill"}
          </span>
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "center", fontFamily: "Bricolage", fontSize: headline.length > 60 ? 72 : 86, lineHeight: 0.98, letterSpacing: -2.5, maxWidth: 1040 }}>
          {headline}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {plant(22, "#F2C94C")}
            {plant(14, "#FF7A59")}
            {plant(28, "#F2C94C")}
          </div>
          <span style={{ display: "flex", background: "#12241D", color: "#F3F6F2", padding: "6px 20px", borderRadius: 12, fontFamily: "Caveat", fontSize: 38, transform: "rotate(-3deg)" }}>
            5 minutes, on your phone
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage", data: display, style: "normal", weight: 800 },
        { name: "Instrument Sans", data: sans, style: "normal", weight: 600 },
        { name: "Caveat", data: hand, style: "normal", weight: 600 },
      ],
    },
  );
}

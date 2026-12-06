import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getAllDrops, getDrop } from "@/lib/drops";
import { dropNo, shortDate } from "@/lib/dates";

export const alt = "A Plainly Drop";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllDrops().map((d) => ({ number: String(d.number) }));
}

const fonts = Promise.all([
  readFile(join(process.cwd(), "assets/fonts/Fraunces-600.ttf")),
  readFile(join(process.cwd(), "assets/fonts/Geist-500.ttf")),
]);

export default async function Image({ params }: { params: Promise<{ number: string }> }) {
  const drop = getDrop(Number((await params).number));
  const [fraunces, geist] = await fonts;
  const headline = drop?.headline ?? "One useful AI thing a day";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#F4F6FA", padding: 64, fontFamily: "Fraunces", color: "#14161F" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 64 }}>
          <span>Drop</span>
          <span style={{ background: "#FF4F1F", borderRadius: 12, padding: "0 16px 6px", margin: "0 20px" }}>
            {drop ? dropNo(drop.number) : "—"}
          </span>
          <span style={{ color: "#545A6B" }}>· {drop ? shortDate(drop.publish_date) : ""}</span>
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "center", fontSize: headline.length > 70 ? 56 : 68, lineHeight: 1.1, maxWidth: 1000 }}>
          {headline}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "4px dashed #D9DDE6", paddingTop: 28, fontFamily: "Geist", fontSize: 26, letterSpacing: 2, textTransform: "uppercase" }}>
          <span style={{ display: "flex", alignItems: "center" }}>
            <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 48, height: 48, background: "#FF4F1F", borderRadius: 8, fontFamily: "Fraunces", fontSize: 34, marginRight: 16, letterSpacing: 0 }}>P</span>
            Plainly · AI, plainly
          </span>
          <span style={{ display: "flex", background: "#14161F", color: "#C6F432", padding: "8px 16px", borderRadius: 8, transform: "rotate(-4deg)" }}>
            5 minutes
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: fraunces, style: "normal", weight: 600 },
        { name: "Geist", data: geist, style: "normal", weight: 500 },
      ],
    },
  );
}

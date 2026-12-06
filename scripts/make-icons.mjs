// Generates the app icons in public/icons from the brand mark: a lowercase Bricolage Grotesque 800 "u" on forest green.
// Run once (and again only if the mark changes): npm run make-icons
import { ImageResponse } from "next/og.js";
import { readFile, writeFile, mkdir } from "node:fs/promises";

const font = await readFile(new URL("../assets/fonts/Bricolage-800.woff", import.meta.url));
await mkdir(new URL("../public/icons/", import.meta.url), { recursive: true });

// maskable icons keep the letter inside the central 80% safe zone
const targets = [
  { file: "favicon-32.png", size: 32, radius: 0.2, scale: 1.1 },
  { file: "apple-touch-icon.png", size: 180, radius: 0, scale: 1.0 },
  { file: "icon-192.png", size: 192, radius: 0.22, scale: 1.0 },
  { file: "icon-512.png", size: 512, radius: 0.22, scale: 1.0 },
  { file: "maskable-512.png", size: 512, radius: 0, scale: 0.72 },
];

for (const t of targets) {
  const el = {
    type: "div",
    props: {
      style: {
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#2F6B4F",
        borderRadius: t.size * t.radius,
        color: "#F3F6F2",
        fontFamily: "Bricolage",
        fontSize: t.size * t.scale * 0.9,
        letterSpacing: -t.size * 0.02,
        lineHeight: 1,
        paddingBottom: t.size * 0.14,
      },
      children: "u",
    },
  };
  const res = new ImageResponse(el, {
    width: t.size,
    height: t.size,
    fonts: [{ name: "Bricolage", data: font, weight: 800, style: "normal" }],
  });
  await writeFile(new URL(`../public/icons/${t.file}`, import.meta.url), Buffer.from(await res.arrayBuffer()));
  console.log("wrote public/icons/" + t.file);
}

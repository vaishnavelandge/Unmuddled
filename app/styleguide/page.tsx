import type { Metadata } from "next";
import { PageShell } from "@/components/SiteHeader";
import { contrast } from "@/lib/contrast";
import { TimeChip } from "@/components/TimeChip";
import { PromptBlock } from "@/components/PromptBlock";
import { CheckedStamp } from "@/components/CheckedStamp";
import { OptionButton } from "@/components/CheckYourself";
import { Ticket, TicketPart } from "@/components/Ticket";
import { Masthead } from "@/components/Masthead";

export const metadata: Metadata = { title: "Style guide", robots: { index: false } };

const COLOURS = [
  { name: "Ink", hex: "#14161F", fg: "#F4F6FA", on: "Paper", use: "Text, dark surfaces, stamp background" },
  { name: "Paper", hex: "#F4F6FA", fg: "#14161F", on: "Ink", use: "Page background (cool, not cream)" },
  { name: "Card", hex: "#FFFFFF", fg: "#14161F", on: "Ink", use: "Drop cards" },
  { name: "Signal", hex: "#FF4F1F", fg: "#14161F", on: "Ink", use: "The one accent. Ink text only." },
  { name: "Cobalt", hex: "#2E4BFF", fg: "#FFFFFF", on: "White", use: "Links and focus rings" },
  { name: "Lime", hex: "#C6F432", fg: "#14161F", on: "Ink", use: "Checked stamp, success. Only on Ink." },
  { name: "Muted", hex: "#545A6B", fg: "#FFFFFF", on: "White", use: "Secondary text" },
];

const rating = (r: number) => (r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA large only" : "Fails");

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t-2 border-ink py-8">
      <h2 className="label mb-5 text-muted">{title}</h2>
      {children}
    </section>
  );
}

export default function Page() {
  return (
    <PageShell>
      <h1 className="font-display text-[36px] font-semibold md:text-[56px]">Style guide</h1>
      <p className="mt-1 mb-8 text-muted">The morning edition: calm for the reader, bold in the frame.</p>

      <Section title="Type scale">
        <div className="space-y-4">
          <p className="font-display text-[36px] leading-none font-semibold md:text-[56px]">Masthead · Fraunces 600 · 56/36</p>
          <p className="font-display text-2xl font-semibold">Section heading · Fraunces 600 · 24</p>
          <p>Body · Geist 400 · 17px / 1.55. Body text stays large because readers are on phones, not big monitors.</p>
          <p className="label">Label · Geist 500 · 12 · caps · +6%</p>
          <p className="font-mono text-[15px]">Prompt · Geist Mono 400 · 15</p>
        </div>
      </Section>

      <Section title="Colour and contrast">
        <ul className="grid gap-3 sm:grid-cols-2">
          {COLOURS.map((c) => {
            const pairs =
              c.name === "Signal"
                ? [
                    ["Ink text on Signal", contrast("#14161F", c.hex)],
                    ["White text on Signal (not allowed)", contrast("#FFFFFF", c.hex)],
                    ["Signal on Paper (56px masthead only)", contrast(c.hex, "#F4F6FA")],
                  ]
                : c.name === "Lime"
                  ? [
                      ["Lime on Ink", contrast(c.hex, "#14161F")],
                      ["Lime on White (not allowed)", contrast(c.hex, "#FFFFFF")],
                    ]
                  : c.name === "Cobalt" || c.name === "Muted"
                    ? [
                        [`${c.name} text on White`, contrast(c.hex, "#FFFFFF")],
                        [`${c.name} text on Paper`, contrast(c.hex, "#F4F6FA")],
                      ]
                    : [[`${c.fg === "#14161F" ? "Ink" : "Paper"} text on ${c.name}`, contrast(c.fg, c.hex)]];
            return (
              <li key={c.name} className="overflow-hidden rounded-xl bg-card">
                <div className="flex h-20 items-end p-3 font-display text-xl font-semibold" style={{ background: c.hex, color: c.fg }}>
                  {c.name}
                </div>
                <div className="p-3 text-[15px]">
                  <p className="font-mono">{c.hex}</p>
                  <p className="text-muted">{c.use}</p>
                  <ul className="mt-2 space-y-0.5">
                    {pairs.map(([label, r]) => (
                      <li key={label as string}>
                        {label}: <strong>{(r as number).toFixed(2)}:1</strong> · {rating(r as number)}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-4">
          <button type="button" className="min-h-12 rounded-xl bg-signal px-6 font-medium text-ink">
            Primary
          </button>
          <button type="button" className="min-h-12 rounded-xl border-2 border-ink bg-card px-6 font-medium">
            Secondary
          </button>
          <a href="#" className="text-cobalt underline underline-offset-2">
            Link
          </a>
        </div>
      </Section>

      <Section title="Time chips and stamp">
        <div className="flex flex-wrap items-center gap-3">
          <TimeChip>45s</TimeChip>
          <TimeChip>30s</TimeChip>
          <TimeChip>2 min</TimeChip>
          <TimeChip>1 min</TimeChip>
          <span className="ml-4">
            <CheckedStamp date="2026-01-13" />
          </span>
        </div>
      </Section>

      <Section title="Masthead">
        <Masthead number={14} date="2026-01-13" headline="Copilot can now summarise a meeting you missed" kind="news" as="h2" />
      </Section>

      <Section title="Ticket with perforated dividers">
        <div className="max-w-[640px]">
          <Ticket>
            <TicketPart step="01" title="What's new" time="45s" id="sg-1">
              <p>Part one of the ticket.</p>
            </TicketPart>
            <TicketPart step="02" title="Why it matters" time="30s" id="sg-2">
              <p>Part two, after a tear-off line.</p>
            </TicketPart>
          </Ticket>
        </div>
      </Section>

      <Section title="Prompt block">
        <div className="max-w-[640px]">
          <PromptBlock prompt={"Summarise the thread below in five lines.\n\n[paste here]"} worksIn="Copilot / ChatGPT" />
        </div>
      </Section>

      <Section title="Answer states">
        <ul className="max-w-[640px] space-y-3">
          <li><OptionButton state="default" letter="A" text="Default" /></li>
          <li><OptionButton state="selected" letter="B" text="Selected" /></li>
          <li><OptionButton state="correct" letter="C" text="Correct" /></li>
          <li><OptionButton state="wrong" letter="D" text="Wrong" /></li>
        </ul>
      </Section>
    </PageShell>
  );
}

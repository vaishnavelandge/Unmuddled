"use client";
import { CheckedStamp } from "./CheckedStamp";
import { Flashcards } from "./Flashcards";
import { ToolCard } from "./ToolCard";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-6">
      <h2 className="label mb-4">{title}</h2>
      {children}
    </section>
  );
}

/** The parts of the style guide that change with the theme. */
export function StyleguideLive() {
  return (
    <>
      <Section title="Type">
        <p className="display text-[38px]">Display · Bricolage Grotesque</p>
        <p className="mt-2">Body · Instrument Sans 16.5 / 1.55. Every tap target is at least 44px.</p>
        <p className="label mt-2">Label · JetBrains Mono 12</p>
        <p className="hand mt-2 text-[24px]">Hand · Caveat, for notes and stamps</p>
        <p className="display mt-2 text-[28px]">
          A <span className="hl">highlighted</span> word
        </p>
      </Section>

      <Section title="Colour tokens">
        <ul className="grid grid-cols-3 gap-2 text-[12px]">
          {["bg", "surface", "soft", "ink", "muted", "line", "accent", "a2", "wrong"].map((t) => (
            <li key={t} className="overflow-hidden rounded-xl border border-line">
              <span className="block h-10" style={{ background: `var(--${t})` }} />
              <span className="block px-2 py-1 font-mono">--{t}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Buttons, links and chips">
        <div className="flex flex-col items-start gap-3">
          <button type="button" className="btn-primary w-full">
            Try it
          </button>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className="btn-secondary">
              Previous
            </button>
            <a href="#" className="link">
              A link
            </a>
            <button type="button" className="chip" aria-pressed="false">
              Slides
            </button>
            <button type="button" className="chip" aria-pressed="true">
              Study
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            <CheckedStamp checkedOn="2026-12-06" sample={false} />
            <CheckedStamp checkedOn="" sample />
          </div>
        </div>
      </Section>

      <Section title="Tool card">
        <ToolCard
          tool={{ id: "example", name: "Example", url: "https://example.com", category: "study-research", price: "free", one_liner: "One simple line about what the tool does.", job: "Find research", pick: "main", added_on: "2026-01-01", sample: false, searchText: "", deep: true }}
        />
      </Section>

      <Section title="Flashcards">
        <Flashcards cards={[{ front: "A question on the front", back: "The answer on the back" }]} />
      </Section>
    </>
  );
}

import { Fragment } from "react";
import { TimeChip } from "./TimeChip";

/** Four stacked ticket parts joined by perforated tear-off lines. */
export function Ticket({ children }: { children: React.ReactNode[] }) {
  const parts = children.filter(Boolean);
  return (
    <div className="rounded-2xl bg-card shadow-[0_1px_0_rgba(20,22,31,0.06),0_8px_24px_-12px_rgba(20,22,31,0.18)]">
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && <div className="perforation" aria-hidden="true" />}
          {part}
        </Fragment>
      ))}
    </div>
  );
}

export function TicketPart({
  step,
  title,
  time,
  id,
  children,
}: {
  step: string;
  title: string;
  time: string;
  id?: string;
  children: React.ReactNode;
}) {
  const headingId = id ?? `part-${step}`;
  return (
    <section aria-labelledby={headingId} className="px-5 py-6 md:px-8 md:py-8">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id={headingId} className="flex items-baseline gap-3 font-display text-2xl leading-tight font-semibold">
          <span className="font-mono text-[15px] font-normal text-muted" aria-hidden="true">
            {step}
          </span>
          {title}
        </h2>
        <TimeChip>{time}</TimeChip>
      </div>
      {children}
    </section>
  );
}

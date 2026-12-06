import { dropNo, shortDate } from "@/lib/dates";

/** "Drop 014 · Tue 13 Jan" — the front-page masthead. */
export function Masthead({
  number,
  date,
  headline,
  kind,
  as: Heading = "h1",
}: {
  number: number;
  date: string;
  headline: string;
  kind: "news" | "skill";
  as?: "h1" | "h2";
}) {
  return (
    <header className="pb-6">
      <p className="font-display text-[36px] leading-none font-semibold tracking-tight md:text-[56px]">
        <span className="sr-only">Drop number {number}, </span>
        <span aria-hidden="true">
          Drop{" "}
          <span className="inline-block rounded-md bg-signal px-2 pb-1 text-ink">{dropNo(number)}</span>
        </span>
        <span className="text-muted lg:hidden" aria-hidden="true">
          {" "}
          ·{" "}
        </span>
        <span className="whitespace-nowrap text-ink lg:mt-2 lg:block">{shortDate(date)}</span>
      </p>
      <p className="label mt-5 text-muted">{kind === "news" ? "What changed" : "A skill worth having"}</p>
      <Heading className="mt-2 max-w-[22ch] font-display text-[30px] leading-[1.12] font-semibold md:text-[40px]">
        {headline}
      </Heading>
    </header>
  );
}

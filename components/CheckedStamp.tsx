import { longDate } from "@/lib/dates";

/** Lime-on-Ink stamp, tilted -4°. Shows who checked the Drop and when. */
export function CheckedStamp({
  date,
  label = "Checked",
  animate = false,
}: {
  date?: string;
  label?: string;
  animate?: boolean;
}) {
  return (
    <span
      className={`stamp inline-flex flex-col items-start rounded-md border-2 border-lime bg-ink px-3 py-1.5 text-lime ${
        animate ? "stamp-thunk" : ""
      }`}
    >
      <span className="label leading-none font-semibold whitespace-nowrap">{label}</span>
      {date && <span className="font-mono text-[13px] leading-tight">{longDate(date)}</span>}
    </span>
  );
}

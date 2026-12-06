// All "is this Drop out yet?" logic runs in the browser against UK time,
// so Drops can be scheduled ahead without a rebuild.

/** Today's date in Europe/London as YYYY-MM-DD. */
export function londonToday(now: Date = new Date()): string {
  // en-CA formats as YYYY-MM-DD
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function isPublished(d: { publish_date: string }, today: string): boolean {
  return d.publish_date <= today;
}

/** Drops that are out, newest first. */
export function publishedDrops<T extends { publish_date: string; number: number }>(drops: T[], today: string): T[] {
  return drops.filter((d) => isPublished(d, today)).sort((a, b) => b.number - a.number);
}

const asUTC = (iso: string) => new Date(iso + "T12:00:00Z");

/** "Tue 13 Jan" */
export function shortDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" })
    .format(asUTC(iso))
    .replace(",", "");
}

/** "13 Jan 2026" */
export function longDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
    asUTC(iso),
  );
}

export const dropNo = (n: number) => String(n).padStart(3, "0");

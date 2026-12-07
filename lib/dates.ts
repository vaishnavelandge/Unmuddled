/** Today's date in Europe/London as YYYY-MM-DD, worked out in the browser. */
export function londonToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

const asUTC = (iso: string) => new Date(iso + "T12:00:00Z");

/** Whole days from `from` to `to` (both YYYY-MM-DD). */
export function daysBetween(from: string, to: string): number {
  return Math.round((asUTC(to).getTime() - asUTC(from).getTime()) / 86_400_000);
}

/** Added in the last `days` days, counting today. */
export const isRecent = (added: string, today: string, days: number) => {
  const d = daysBetween(added, today);
  return d >= 0 && d < days;
};

/** "13 Jan 2026" */
export function longDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(asUTC(iso));
}

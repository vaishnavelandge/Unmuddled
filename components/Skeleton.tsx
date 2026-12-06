/** Shown for a moment while the browser reads today's date and what's saved on this device. */
export function Skeleton({ label = "Loading" }: { label?: string }) {
  return (
    <div aria-busy="true" aria-label={label} className="animate-pulse">
      <div className="mb-2 h-4 w-40 rounded bg-soft" />
      <div className="mb-4 h-9 w-64 rounded-lg bg-soft" />
      <div className="mb-4 h-28 rounded-[var(--radius)] bg-surface" />
      <div className="h-[420px] rounded-[var(--radius)] bg-surface" />
    </div>
  );
}

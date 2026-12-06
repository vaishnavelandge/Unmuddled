/** Shown for a moment while the browser works out today's date and your saved answers. */
export function DropSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading today's Drop" className="animate-pulse">
      <div className="mb-4 h-12 w-64 rounded-lg bg-rule/70" />
      <div className="mb-8 h-24 max-w-[520px] rounded-lg bg-rule/50" />
      <div className="h-[420px] max-w-[640px] rounded-2xl bg-card" />
    </div>
  );
}

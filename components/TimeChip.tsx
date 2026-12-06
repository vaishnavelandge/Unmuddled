export function TimeChip({ children }: { children: React.ReactNode }) {
  return (
    <span className="label inline-flex items-center rounded-full border border-ink/80 px-2.5 py-1 text-ink">
      <span className="sr-only">Takes about </span>
      {children}
    </span>
  );
}

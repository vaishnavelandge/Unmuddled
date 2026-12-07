/** A titled section on the tool and lesson pages. "hero" is the accent-coloured like-you're-10 box. */
export function Panel({ label, hero, children }: { label: string; hero?: boolean; children: React.ReactNode }) {
  return (
    <section className={`mb-3 rounded-[var(--radius)] p-4 ${hero ? "bg-accent text-accent-ink" : "border border-line bg-surface"}`}>
      <h2 className={`label mb-2 ${hero ? "!text-accent-ink opacity-90" : ""}`}>{label}</h2>
      {children}
    </section>
  );
}

/** "Main pick" for the tool to start with for a job; similar tools get no badge. */
export function PickBadge({ pick }: { pick: "main" | "similar" }) {
  if (pick !== "main") return null;
  return <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[11px] font-bold text-accent-ink">MAIN PICK</span>;
}

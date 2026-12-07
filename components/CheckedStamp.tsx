import { longDate } from "@/lib/dates";

/** Trust line: when this card was last checked against the tool's own site. */
export function CheckedStamp({ checkedOn, sample }: { checkedOn: string; sample: boolean }) {
  if (checkedOn) return <span className="stamp">Checked {longDate(checkedOn)}</span>;
  return (
    <span className="stamp" style={{ background: "var(--wrong)", color: "var(--bg)" }}>
      {sample ? "Sample · not checked yet" : "Not checked yet"}
    </span>
  );
}

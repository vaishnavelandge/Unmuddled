"use client";
import { ROLES, TOOLS, type Role, type Tool } from "@/lib/drop-schema";
import { COMFORT_LABELS, ROLE_LABELS, TOOL_LABELS, type Comfort } from "@/lib/prefs";

const choice =
  "flex min-h-13 w-full cursor-pointer items-center gap-3 rounded-xl border-2 bg-card px-4 py-3 text-left has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cobalt border-rule hover:border-ink";

export function RoleField({ value, onChange }: { value: Role | null; onChange: (r: Role) => void }) {
  return (
    <fieldset>
      <legend tabIndex={-1} className="mb-4 font-display text-[28px] leading-tight font-semibold">What kind of work do you do?</legend>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {ROLES.map((r) => (
          <label key={r} className={choice}>
            <input type="radio" name="role" className="sr-only" checked={value === r} onChange={() => onChange(r)} />
            {ROLE_LABELS[r]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function ComfortField({ value, onChange }: { value: Comfort | null; onChange: (c: Comfort) => void }) {
  return (
    <fieldset>
      <legend tabIndex={-1} className="mb-4 font-display text-[28px] leading-tight font-semibold">How much have you used AI so far?</legend>
      <div className="grid gap-2.5">
        {([1, 2, 3] as Comfort[]).map((c) => (
          <label key={c} className={choice}>
            <input type="radio" name="comfort" className="sr-only" checked={value === c} onChange={() => onChange(c)} />
            {COMFORT_LABELS[c]}
          </label>
        ))}
      </div>
      <p className="mt-3 text-[15px] text-muted">If you pick the first one, each Drop adds a short tip for getting started.</p>
    </fieldset>
  );
}

/** Empty array means "Not sure": Drops then use a tool anyone can open for free. */
export function ToolsField({ value, onChange }: { value: Tool[]; onChange: (t: Tool[]) => void }) {
  const toggle = (t: Tool) => onChange(value.includes(t) ? value.filter((x) => x !== t) : [...value, t]);
  return (
    <fieldset>
      <legend tabIndex={-1} className="mb-1 font-display text-[28px] leading-tight font-semibold">Which AI tools does your work let you use?</legend>
      <p className="mb-4 text-[15px] text-muted">Pick all that apply. Try-its will use a tool you can actually open.</p>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {TOOLS.map((t) => (
          <label key={t} className={choice}>
            <input type="checkbox" className="sr-only" checked={value.includes(t)} onChange={() => toggle(t)} />
            <span aria-hidden="true" className="inline-flex size-5 items-center justify-center rounded border-2 border-current text-[13px]">
              {value.includes(t) ? "✓" : ""}
            </span>
            {TOOL_LABELS[t]}
          </label>
        ))}
        <label className={choice}>
          <input type="checkbox" className="sr-only" checked={value.length === 0} onChange={() => onChange([])} />
          <span aria-hidden="true" className="inline-flex size-5 items-center justify-center rounded border-2 border-current text-[13px]">
            {value.length === 0 ? "✓" : ""}
          </span>
          Not sure
        </label>
      </div>
    </fieldset>
  );
}

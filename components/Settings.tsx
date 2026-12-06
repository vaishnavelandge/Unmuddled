"use client";
import { useState } from "react";
import type { Role, Tool } from "@/lib/drop-schema";
import { DEFAULT_PREFS, savePrefs, usePrefs, type Comfort, type Prefs } from "@/lib/prefs";
import { ComfortField, RoleField, ToolsField } from "./PrefsFields";

export function Settings() {
  const saved = usePrefs();
  if (saved === "unknown") return <div className="h-96 max-w-[640px] animate-pulse rounded-2xl bg-card" aria-busy="true" />;
  return <SettingsForm initial={saved ?? DEFAULT_PREFS} />;
}

function SettingsForm({ initial }: { initial: Prefs }) {
  const [role, setRole] = useState<Role>(initial.role);
  const [comfort, setComfort] = useState<Comfort>(initial.comfort);
  const [tools, setTools] = useState<Tool[]>(initial.tools);
  const [status, setStatus] = useState("");

  return (
    <form
      className="max-w-[640px] space-y-10"
      onSubmit={(e) => {
        e.preventDefault();
        savePrefs({ role, comfort, tools });
        setStatus("Saved. Your next Drop will use these answers.");
      }}
      onChange={() => setStatus("")}
    >
      <RoleField value={role} onChange={setRole} />
      <ComfortField value={comfort} onChange={setComfort} />
      <ToolsField value={tools} onChange={setTools} />
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="min-h-12 rounded-xl bg-signal px-6 font-medium text-ink">
          Save
        </button>
        <p role="status" aria-live="polite" className="text-[15px]">
          {status}
        </p>
      </div>
    </form>
  );
}

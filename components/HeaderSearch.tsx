"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { setSearchQuery } from "@/lib/search-url";

/** The search box in the desktop top bar. On the list view it filters as you type; elsewhere Enter takes you to the list. */
export function HeaderSearch() {
  const pathname = usePathname();
  const params = useSearchParams();
  const router = useRouter();
  const onExplore = pathname === "/explore/" || pathname === "/explore";
  const [draft, setDraft] = useState("");
  const value = onExplore ? (params.get("q") ?? "") : draft;

  return (
    <form
      role="search"
      className="w-full max-w-[360px]"
      onSubmit={(e) => {
        e.preventDefault();
        if (!onExplore) router.push(draft.trim() ? `/explore/?q=${encodeURIComponent(draft.trim())}` : "/explore/");
      }}
    >
      <label htmlFor="top-q" className="sr-only">
        Search tools by name or task
      </label>
      <input
        id="top-q"
        type="search"
        value={value}
        onChange={(e) => (onExplore ? setSearchQuery(e.target.value) : setDraft(e.target.value))}
        placeholder="Search by task: make slides, clean up audio…"
        autoComplete="off"
        className="min-h-11 w-full rounded-[12px] border-[1.5px] border-line bg-surface px-4 text-[15px] text-ink caret-accent placeholder:text-muted hover:border-ink focus-visible:border-ink focus-visible:shadow-[3px_3px_0_var(--ink)] focus-visible:outline-none"
      />
    </form>
  );
}

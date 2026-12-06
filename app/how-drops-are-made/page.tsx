import type { Metadata } from "next";
import { PageShell } from "@/components/SiteHeader";

export const metadata: Metadata = { title: "How Drops are made" };

// PLACEHOLDER: Vaish writes the final wording for this page.
export default function Page() {
  return (
    <PageShell>
      <article className="max-w-[640px]">
        <h1 className="font-display text-[36px] font-semibold md:text-[56px]">How Drops are made</h1>
        <p className="label mt-4 inline-block rounded bg-ink px-2 py-1 text-lime">Placeholder · to be written</p>
        <div className="mt-6 space-y-4">
          <p>[PLACEHOLDER] One paragraph on where Drops come from: official product blogs, release notes and changelogs only.</p>
          <p>[PLACEHOLDER] How a Drop is drafted: AI turns the official source into a first draft, using only what the source says.</p>
          <p>[PLACEHOLDER] How it&rsquo;s checked: a person opens the source, runs the try-it steps, and only then adds the &ldquo;Checked&rdquo; date.</p>
          <p>[PLACEHOLDER] What happens when something is wrong: a dated correction appears at the top of the Drop.</p>
          <p>[PLACEHOLDER] Privacy: your answers stay on your device. There are no accounts and no tracking.</p>
        </div>
      </article>
    </PageShell>
  );
}

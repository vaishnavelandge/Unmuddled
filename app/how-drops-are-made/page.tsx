import type { Metadata } from "next";

export const metadata: Metadata = { title: "How Drops are made" };

// PLACEHOLDER: Vaish writes the final wording for this page.
export default function Page() {
  return (
    <article>
      <h1 className="display text-[34px] leading-tight">How Drops are made</h1>
      <p className="stamp mt-3">Placeholder · to be written</p>
      <div className="mt-5 space-y-4">
        <p>[PLACEHOLDER] Where Drops come from: official product blogs, release notes and changelogs only.</p>
        <p>[PLACEHOLDER] How a Drop is drafted: AI turns the official source into a first draft, using only what the source says.</p>
        <p>[PLACEHOLDER] How it&rsquo;s checked: a person opens the source, runs the try-it steps, and only then adds the &ldquo;Checked by&rdquo; date.</p>
        <p>[PLACEHOLDER] What happens when something is wrong: a dated correction appears at the top of the Drop.</p>
        <p>[PLACEHOLDER] Privacy: your answers, theme and progress stay on your device. There are no accounts and no tracking.</p>
      </div>
    </article>
  );
}

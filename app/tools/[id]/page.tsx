import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllTools, getTool } from "@/lib/tools";
import { CATEGORIES, priceLabel } from "@/lib/tool-schema";
import { BackLink } from "@/components/BackLink";
import { CheckedStamp } from "@/components/CheckedStamp";
import { FeatureTabs } from "@/components/FeatureTabs";
import { NewBadge } from "@/components/NewBadge";
import { Panel } from "@/components/Panel";
import { PickBadge } from "@/components/PickBadge";
import { ToolLogo } from "@/components/ToolLogo";
import { ArrowOut, TryLink } from "@/components/TryLink";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTools().map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: PageProps<"/tools/[id]">): Promise<Metadata> {
  const t = getTool((await params).id);
  return t ? { title: t.name, description: t.one_liner } : {};
}

export default async function Page({ params }: PageProps<"/tools/[id]">) {
  const tool = getTool((await params).id);
  if (!tool) notFound();
  // Other tools that do the same job, main pick first.
  const sameJob = getAllTools()
    .filter((t) => t.job === tool.job && t.id !== tool.id)
    .sort((a, b) => (a.pick === b.pick ? a.name.localeCompare(b.name) : a.pick === "main" ? -1 : 1));
  const hasFeatures = tool.basic.length + tool.advanced.length > 0;

  return (
    <>
      <BackLink href="/" label="All tools" />
      <div className="mb-4 flex items-center gap-3.5">
        <ToolLogo id={tool.id} name={tool.name} size={64} />
        <div>
          <h1 className="display text-[36px] leading-none">{tool.name}</h1>
          <p className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[12px] tracking-[.04em] text-muted uppercase">
            {CATEGORIES[tool.category]} · {priceLabel(tool.price)} <PickBadge pick={tool.pick} /> <NewBadge addedOn={tool.added_on} />
          </p>
          {tool.aka.length > 0 && <p className="mt-1 text-[13px] text-muted">Used to be called {tool.aka.join(", ")}</p>}
        </div>
      </div>

      {tool.like_im_10 ? (
        <Panel label="Like you're 10" hero>
          <p className="text-[18px] leading-relaxed">{tool.like_im_10}</p>
        </Panel>
      ) : (
        <Panel label="What it does" hero>
          <p className="text-[19px] leading-relaxed">{tool.one_liner}</p>
        </Panel>
      )}

      <Panel label={`Pick this for "${tool.job.toLowerCase()}" if…`}>
        <p className="hand text-[24px] leading-snug">{tool.pick_if}</p>
      </Panel>

      {tool.good_for && (
        <Panel label="Good for">
          <ul className="flex list-disc flex-col gap-1 pl-5 text-[16px]">
            {tool.good_for.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </Panel>
      )}

      {tool.start_steps && (
        <Panel label="Start in 3 steps">
          <ol className="flex list-decimal flex-col gap-1 pl-5 text-[16px] marker:font-bold marker:text-accent-text">
            {tool.start_steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </Panel>
      )}

      {tool.notes && (
        <Panel label="Good to know">
          <p className="text-[16px]">{tool.notes}</p>
        </Panel>
      )}

      <TryLink url={tool.url} className="btn-primary mb-5 w-full gap-2">
        Try {tool.name} <ArrowOut size={16} />
      </TryLink>

      {tool.models && tool.models.length > 0 && (
        <Panel label="Which model when">
          <dl className="flex flex-col gap-2.5">
            {tool.models.map((m) => (
              <div key={m.name}>
                <dt className="display text-[18px]">{m.name}</dt>
                <dd className="text-[15px] text-muted">{m.when}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      )}

      {hasFeatures && <FeatureTabs toolId={tool.id} basic={tool.basic} advanced={tool.advanced} />}

      {sameJob.length > 0 && (
        <section aria-labelledby="same-h" className="mt-6">
          <h2 id="same-h" className="label mb-2">
            Also for &ldquo;{tool.job.toLowerCase()}&rdquo;
          </h2>
          <ul className="flex flex-col gap-2">
            {sameJob.map((t) => (
              <li key={t.id}>
                <Link href={`/tools/${t.id}/`} className="card lift flex items-center gap-3 p-3">
                  <ToolLogo id={t.id} name={t.name} size={40} />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span className="display text-[18px] leading-none">{t.name}</span>
                      <PickBadge pick={t.pick} />
                    </span>
                    <span className="mt-1 block text-[14px] leading-snug text-muted">{t.pick_if}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius)] bg-soft px-4 py-3">
        <span className="text-[13px] text-muted">
          Checked against{" "}
          {tool.sources.map((s, i) => (
            <span key={s}>
              {i > 0 && ", "}
              <a href={s} target="_blank" rel="noopener noreferrer" className="link">
                {new URL(s).hostname.replace(/^www\./, "")}
              </a>
            </span>
          ))}
        </span>
        <CheckedStamp checkedOn={tool.checked_on} sample={tool.sample} />
      </footer>
    </>
  );
}

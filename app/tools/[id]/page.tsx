import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllTools, getTool } from "@/lib/tools";
import { getAllGuides, getGuide } from "@/lib/guides";
import { longDate } from "@/lib/dates";
import { CATEGORIES, priceLabel } from "@/lib/tool-schema";
import { BackLink } from "@/components/BackLink";
import { CheckedStamp } from "@/components/CheckedStamp";
import { GuideView } from "@/components/GuideView";
import { NewBadge } from "@/components/NewBadge";
import { Panel } from "@/components/Panel";
import { PickBadge } from "@/components/PickBadge";
import { ToolLogo } from "@/components/ToolLogo";
import { ArrowOut, TryLink } from "@/components/TryLink";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTools().map((t) => ({ id: t.id }));
}

// The home page's share picture (app/opengraph-image.png), reused so shared tool links show it too.
const SHARE_IMAGE = [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Unmuddled: AI tool logos on a spiral" }];

export async function generateMetadata({ params }: PageProps<"/tools/[id]">): Promise<Metadata> {
  const t = getTool((await params).id);
  if (!t) return {};
  const title = `${t.name}, explained simply`;
  return { title: t.name, description: t.one_liner, openGraph: { title, description: t.one_liner, url: `/tools/${t.id}/`, images: SHARE_IMAGE }, twitter: { images: SHARE_IMAGE } };
}

const host = (u: string) => new URL(u).hostname.replace(/^www\./, "");
// Host plus path ("suno.com/pricing"), so two sources on the same site read differently.
const place = (u: string) => {
  const x = new URL(u);
  return host(u) + x.pathname.replace(/\/$/, "");
};

export default async function Page({ params }: PageProps<"/tools/[id]">) {
  const tool = getTool((await params).id);
  if (!tool) notFound();
  const guide = getGuide(tool.id);
  const like10 = guide?.like10 ?? tool.like_im_10;
  const example = guide ? undefined : getAllGuides()[0];
  const exampleTool = example && getTool(example.toolId);
  // Other tools that do the same job, main pick first.
  const sameJob = getAllTools()
    .filter((t) => t.job === tool.job && t.id !== tool.id)
    .sort((a, b) => (a.pick === b.pick ? a.name.localeCompare(b.name) : a.pick === "main" ? -1 : 1));
  const glance = guide?.glance.length
    ? guide.glance
    : [
        { k: "Price", v: priceLabel(tool.price) },
        { k: "Category", v: CATEGORIES[tool.category] },
        { k: "Job", v: tool.job },
      ];

  return (
    <>
      <BackLink href={`/explore/?cat=${tool.category}`} label={`All tools / ${CATEGORIES[tool.category]}`} />

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(300px,360px)] lg:gap-12">
        <div className="min-w-0">
          <div className="mb-4 flex items-center gap-3.5 lg:mb-5 lg:gap-5">
            <ToolLogo name={tool.name} url={tool.url} size={64} />
            <div className="min-w-0">
              <h1 className="display text-[36px] leading-none lg:text-[52px]">{tool.name}</h1>
              <p className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[12px] text-muted">
                {CATEGORIES[tool.category]} · {priceLabel(tool.price)} <PickBadge pick={tool.pick} /> <NewBadge addedOn={tool.added_on} />
              </p>
              {guide?.aka && <p className="mt-1.5 text-[15px] text-muted">{guide.aka}</p>}
              {tool.aka.length > 0 && <p className="mt-1 text-[13px] text-muted">Used to be called {tool.aka.join(", ")}</p>}
            </div>
          </div>

          {like10 ? (
            <Panel label="Like you're 10" hero>
              <p className="text-[18px] leading-relaxed lg:text-[20px]">{like10}</p>
            </Panel>
          ) : (
            <Panel label="What it does" hero>
              <p className="text-[19px] leading-relaxed lg:text-[21px]">{tool.one_liner}</p>
            </Panel>
          )}
        </div>

        <aside aria-labelledby="glance-h" className="card mb-3 p-5 lg:mb-0">
          <h2 id="glance-h" className="label mb-3">
            At a glance
          </h2>
          <dl className="mb-4 grid grid-cols-[minmax(84px,auto)_minmax(0,1fr)] gap-x-3 gap-y-2.5 text-[14px] leading-snug">
            {glance.map((g) => (
              <div key={g.k} className="contents">
                <dt className="text-muted">{g.k}</dt>
                <dd className="font-semibold">{g.v}</dd>
              </div>
            ))}
          </dl>
          <TryLink url={tool.url} className="btn-primary w-full gap-2">
            Open {tool.name} <ArrowOut size={16} />
          </TryLink>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px] text-muted">
            <CheckedStamp checkedOn={guide?.checkedOn ?? tool.checked_on} sample={tool.sample} />
            {guide ? <span>against {host(guide.sources[0].url)}</span> : <span>against {host(tool.sources[0])}</span>}
          </div>
        </aside>
      </div>

      <div className="mt-3 grid gap-x-3 md:grid-cols-2 xl:grid-cols-3">
        <Panel label={`Pick this for "${tool.job.toLowerCase()}" if…`}>
          <p className="hand text-[24px] leading-snug">{tool.pick_if}</p>
        </Panel>
        {tool.notes && (
          <Panel label="Good to know">
            <p className="text-[16px]">{tool.notes}</p>
          </Panel>
        )}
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
      </div>

      {guide ? (
        <GuideView toolId={tool.id} guide={guide} />
      ) : (
        <section aria-labelledby="soon-h" className="mt-6 rounded-[var(--radius)] bg-soft p-5 lg:max-w-[720px]">
          <h2 id="soon-h" className="display text-[24px]">
            Deep guide coming soon
          </h2>
          <p className="mt-1.5 text-[16px] leading-relaxed">
            Step-by-step lessons for {tool.name} will be written from its own help pages and checked before they go up.
            {exampleTool && (
              <>
                {" "}
                To see a finished one, open the{" "}
                <Link href={`/tools/${exampleTool.id}/#guide`} className="link">
                  {exampleTool.name} guide
                </Link>
                .
              </>
            )}
          </p>
        </section>
      )}

      {sameJob.length > 0 && (
        <section aria-labelledby="same-h" className="mt-8">
          <h2 id="same-h" className="label mb-2">
            Also for &ldquo;{tool.job.toLowerCase()}&rdquo;
          </h2>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {sameJob.map((t) => (
              <li key={t.id} className="flex">
                <Link href={`/tools/${t.id}/`} className="card lift flex w-full items-center gap-3 p-3">
                  <ToolLogo name={t.name} url={t.url} size={40} />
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

      {guide ? (
        <footer aria-labelledby="src-h" className="mt-10 border-t border-line pt-5">
          <h2 id="src-h" className="label mb-2">
            Where this comes from
          </h2>
          <ul className="flex list-disc flex-col gap-1 pl-5 text-[14px] text-muted">
            {guide.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="link">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[14px] text-muted">Checked on {longDate(guide.checkedOn)}</p>
        </footer>
      ) : (
        <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius)] bg-soft px-4 py-3">
          <span className="text-[13px] text-muted">
            Checked against{" "}
            {tool.sources.map((s, i) => (
              <span key={s}>
                {i > 0 && ", "}
                <a href={s} target="_blank" rel="noopener noreferrer" className="link">
                  {place(s)}
                </a>
              </span>
            ))}
          </span>
          <CheckedStamp checkedOn={tool.checked_on} sample={tool.sample} />
        </footer>
      )}
    </>
  );
}

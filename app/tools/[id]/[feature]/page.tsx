import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllTools, getTool } from "@/lib/tools";
import { BackLink } from "@/components/BackLink";
import { ComfortRating } from "@/components/ComfortRating";
import { Flashcards } from "@/components/Flashcards";
import { Panel } from "@/components/Panel";
import { ArrowOut, TryLink } from "@/components/TryLink";

export const dynamicParams = false;

// Only features that have a lesson get a page.
export function generateStaticParams() {
  return getAllTools().flatMap((t) => [...t.basic, ...t.advanced].filter((f) => f.lesson).map((f) => ({ id: t.id, feature: f.id })));
}

function find(id: string, featureId: string) {
  const tool = getTool(id);
  if (!tool) return null;
  const level = tool.basic.some((f) => f.id === featureId) ? "Basic" : "Advanced";
  const feature = [...tool.basic, ...tool.advanced].find((f) => f.id === featureId);
  return feature?.lesson ? { tool, feature, lesson: feature.lesson, level } : null;
}

export async function generateMetadata({ params }: PageProps<"/tools/[id]/[feature]">): Promise<Metadata> {
  const { id, feature } = await params;
  const x = find(id, feature);
  return x ? { title: `${x.feature.name} · ${x.tool.name}`, description: x.feature.one_liner } : {};
}

export default async function Page({ params }: PageProps<"/tools/[id]/[feature]">) {
  const { id, feature: featureId } = await params;
  const x = find(id, featureId);
  if (!x) notFound();
  const { tool, feature, lesson, level } = x;

  return (
    <>
      <BackLink href={`/tools/${tool.id}/`} label={tool.name} />
      <p className="label !text-accent-text">
        {tool.name} · {level}
      </p>
      <h1 className="display mt-1.5 mb-3 text-[38px]">{feature.name}</h1>
      {feature.sample && (
        <p className="mb-4">
          <span className="stamp" style={{ background: "var(--wrong)", color: "var(--bg)" }}>
            Sample lesson · not checked yet
          </span>
        </p>
      )}

      <Panel label="Like you're 10" hero>
        <p className="text-[18px] leading-relaxed">{lesson.like_im_10}</p>
      </Panel>

      <Panel label="Step by step">
        <ol className="flex list-decimal flex-col gap-1 pl-5 text-[16px] marker:font-bold marker:text-accent-text">
          {lesson.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </Panel>

      <Flashcards cards={lesson.flashcards} />

      <section aria-labelledby="try-h" className="rounded-[var(--radius)] border-2 border-accent bg-surface p-4">
        <h2 id="try-h" className="label mb-2 !text-accent-text">
          Try it
        </h2>
        <p className="mb-3 text-[16px]">{lesson.try_task}</p>
        <TryLink url={tool.url} className="btn-primary mb-5 w-full gap-2">
          Open {tool.name} <ArrowOut size={16} />
        </TryLink>
        <ComfortRating toolId={tool.id} featureId={feature.id} featureName={feature.name} />
      </section>
    </>
  );
}

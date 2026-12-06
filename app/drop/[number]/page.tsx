import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllDrops, getDrop } from "@/lib/drops";
import { dropNo } from "@/lib/dates";
import { PageShell } from "@/components/SiteHeader";
import { DropPage } from "@/components/DropPage";

export function generateStaticParams() {
  return getAllDrops().map((d) => ({ number: String(d.number) }));
}

export async function generateMetadata({ params }: PageProps<"/drop/[number]">): Promise<Metadata> {
  const drop = getDrop(Number((await params).number));
  if (!drop) return {};
  const title = `Drop ${dropNo(drop.number)}: ${drop.headline}`;
  const description = drop.whats_new.body.split(/(?<=\.)\s/)[0];
  return { title, description, openGraph: { title, description, type: "article" } };
}

export default async function Page({ params }: PageProps<"/drop/[number]">) {
  const drop = getDrop(Number((await params).number));
  if (!drop) notFound();
  const all = getAllDrops();
  const idx = all.findIndex((d) => d.number === drop.number);
  const prev = all[idx - 1];
  return (
    <PageShell>
      <DropPage
        drop={drop}
        prev={prev ? { number: prev.number, headline: prev.headline, publish_date: prev.publish_date } : null}
      />
    </PageShell>
  );
}

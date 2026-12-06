import type { Metadata } from "next";
import { getAllDrops } from "@/lib/drops";
import { PageShell } from "@/components/SiteHeader";
import { ArchiveList } from "@/components/ArchiveList";

export const metadata: Metadata = { title: "All Drops" };

export default function Page() {
  const items = getAllDrops().map((d) => ({
    number: d.number,
    headline: d.headline,
    publish_date: d.publish_date,
    kind: d.kind,
  }));
  return (
    <PageShell>
      <h1 className="font-display text-[36px] font-semibold md:text-[56px]">All Drops</h1>
      <p className="mt-1 mb-8 text-muted">Newest first.</p>
      <ArchiveList items={items} />
    </PageShell>
  );
}

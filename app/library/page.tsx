import type { Metadata } from "next";
import { getAllDrops } from "@/lib/drops";
import { toSummary } from "@/lib/summaries";
import { LibraryScreen } from "@/components/LibraryScreen";

export const metadata: Metadata = { title: "Library" };

export default function Page() {
  return <LibraryScreen drops={getAllDrops().map(toSummary)} />;
}

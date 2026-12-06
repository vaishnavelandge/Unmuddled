import type { Metadata } from "next";
import { getAllDrops } from "@/lib/drops";
import { toSummary } from "@/lib/summaries";
import { PathScreen } from "@/components/PathScreen";

export const metadata: Metadata = { title: "Your path" };

export default function Page() {
  return <PathScreen drops={getAllDrops().map(toSummary)} />;
}

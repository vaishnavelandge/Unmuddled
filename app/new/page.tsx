import type { Metadata } from "next";
import { getAllTools } from "@/lib/tools";
import { toSummary } from "@/lib/tool-schema";
import { guideIds } from "@/lib/guides";
import { NewScreen } from "@/components/NewScreen";

export const metadata: Metadata = { title: "New this week" };

export default function Page() {
  return <NewScreen tools={getAllTools().map((t) => toSummary(t, guideIds().has(t.id)))} />;
}

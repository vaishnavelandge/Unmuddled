import type { Metadata } from "next";
import { getAllTools } from "@/lib/tools";
import { toSummary } from "@/lib/tool-schema";
import { NewScreen } from "@/components/NewScreen";

export const metadata: Metadata = { title: "New tools" };

export default function Page() {
  return <NewScreen tools={getAllTools().map(toSummary)} />;
}

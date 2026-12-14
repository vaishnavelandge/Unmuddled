import { getAllTools } from "@/lib/tools";
import { toSummary } from "@/lib/tool-schema";
import { guideIds } from "@/lib/guides";
import { GalaxyScreen } from "@/components/GalaxyScreen";

export default function Page() {
  const deep = guideIds();
  const tools = getAllTools().map((t) => toSummary(t, deep.has(t.id)));
  return <GalaxyScreen tools={tools} />;
}

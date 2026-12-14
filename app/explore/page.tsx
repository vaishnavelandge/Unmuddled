import { Suspense } from "react";
import { getAllTools } from "@/lib/tools";
import { toSummary } from "@/lib/tool-schema";
import { guideIds } from "@/lib/guides";
import { ExploreScreen } from "@/components/ExploreScreen";
import { Skeleton } from "@/components/Skeleton";

export default function Page() {
  const deep = guideIds();
  const tools = getAllTools().map((t) => toSummary(t, deep.has(t.id)));
  // useSearchParams needs a Suspense boundary in a static export.
  return (
    <Suspense fallback={<Skeleton label="Loading tools" />}>
      <ExploreScreen tools={tools} />
    </Suspense>
  );
}

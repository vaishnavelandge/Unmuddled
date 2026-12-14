import type { Metadata } from "next";
import { getAllGuides } from "@/lib/guides";
import { getTool } from "@/lib/tools";
import { lessonId, lessonKey } from "@/lib/guide-schema";
import { LearningScreen, type GuideOutline } from "@/components/LearningScreen";

export const metadata: Metadata = { title: "My learning" };

export default function Page() {
  const guides: GuideOutline[] = getAllGuides().map((g) => {
    const tool = getTool(g.toolId)!;
    return {
      toolId: tool.id,
      toolName: tool.name,
      toolUrl: tool.url,
      lessons: g.levels.flatMap((lv) =>
        lv.lessons.map((x) => ({ key: lessonKey(tool.id, lv.key, x.name), href: `/tools/${tool.id}/#${lessonId(x.name)}`, name: x.name, level: lv.label })),
      ),
    };
  });
  return <LearningScreen guides={guides} />;
}

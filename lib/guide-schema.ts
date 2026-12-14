import { z } from "zod";

// A deep guide for one tool: content/guides/<tool-id>.json. Written from the tool's own help pages.
const text = z.string().trim().min(1);
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "use YYYY-MM-DD");
const https = z.url().refine((u) => u.startsWith("https://"), "should start with https://");

export const LEVELS = ["basics", "advanced", "notch"] as const;
export type LevelKey = (typeof LEVELS)[number];

export const GuideLessonSchema = z.object({
  name: text,
  line: text,
  plainWords: text,
  why: text,
  steps: z.array(text).min(1),
  tryThis: text,
  watchOut: text,
  // [question, answer]
  cards: z.array(z.tuple([text, text])).min(1),
  // A worked, real-life example of the lesson in use.
  example: text.optional(),
  // Extra tips most people never find.
  proTips: z.array(text).optional(),
  sources: z.array(https).optional(),
}).strict();

export const GuideSchema = z
  .object({
    toolId: text,
    checkedOn: isoDate,
    // A few words on what kind of tool it is ("video and podcast editor"), shown under its name.
    aka: text.optional(),
    // Like-you're-10 line for the whole tool, shown in the hero box.
    like10: text.optional(),
    glance: z.array(z.object({ k: text, v: text })).default([]),
    levels: z
      .array(
        z.object({
          key: z.enum(LEVELS),
          label: text,
          blurb: text,
          lessons: z.array(GuideLessonSchema).min(1),
        }),
      )
      .min(1),
    sources: z.array(z.object({ label: text, url: https })).min(1),
  })
  // Unknown fields fail, so a typo can't make text silently disappear.
  .strict()
  .superRefine((g, ctx) => {
    const keys = g.levels.map((l) => l.key);
    const dupeLevel = keys.find((k, i) => keys.indexOf(k) !== i);
    if (dupeLevel) ctx.addIssue({ code: "custom", message: `level "${dupeLevel}" is used twice` });
    const ids = g.levels.flatMap((l) => l.lessons.map((x) => lessonId(x.name)));
    const dupe = ids.find((id, i) => ids.indexOf(id) !== i);
    if (dupe) ctx.addIssue({ code: "custom", message: `two lessons are both called "${dupe}"` });
  });

export type Guide = z.infer<typeof GuideSchema>;
export type GuideLesson = z.infer<typeof GuideLessonSchema>;

/** "Ask questions with citations" → "ask-questions-with-citations". Used in links and rating keys. */
export const lessonId = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Rating key for one lesson, stored with the other comfort ratings. */
export const lessonKey = (toolId: string, level: LevelKey, name: string) => `${toolId}/${level}/${lessonId(name)}`;

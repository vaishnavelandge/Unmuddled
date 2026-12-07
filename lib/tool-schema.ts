import { z } from "zod";

export const CATEGORIES = {
  slides: "Slides",
  study: "Study",
  images: "Images",
  video: "Video",
  "music-voice": "Music and voice",
  meetings: "Meetings",
  "build-apps": "Build apps",
  writing: "Writing",
  "chat-assistants": "Chat assistants",
} as const;
export type Category = keyof typeof CATEGORIES;
export const CATEGORY_KEYS = Object.keys(CATEGORIES) as Category[];

export const PRICES = { free: "Free", freemium: "Freemium", paid: "Paid" } as const;
export type Price = keyof typeof PRICES;

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "use YYYY-MM-DD");
const text = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "lower-case letters, numbers and dashes only");

export const LessonSchema = z.object({
  like_im_10: text,
  steps: z.array(text).min(1).max(8),
  flashcards: z.array(z.object({ front: text, back: text })).min(1),
  try_task: text,
});

export const FeatureSchema = z.object({
  id: slug,
  name: text,
  one_liner: text,
  lesson: LessonSchema.optional(),
});

export const ToolSchema = z
  .object({
    id: slug,
    name: text,
    url: z.url(),
    category: z.enum(Object.keys(CATEGORIES) as [Category, ...Category[]]),
    // "NEEDS CHECK" is allowed while drafting; check-tools refuses it.
    price: z.enum(["free", "freemium", "paid", "NEEDS CHECK"]),
    one_liner: text,
    like_im_10: text,
    good_for: z.tuple([text, text, text]),
    start_steps: z.tuple([text, text, text]),
    added_on: isoDate,
    checked_on: z.union([isoDate, z.literal("")]),
    sources: z.array(z.url()).min(1),
    basic: z.array(FeatureSchema).default([]),
    advanced: z.array(FeatureSchema).default([]),
    models: z.array(z.object({ name: text, when: text })).optional(),
    sample: z.boolean().default(false),
  })
  .superRefine((t, ctx) => {
    const ids = [...t.basic, ...t.advanced].map((f) => f.id);
    const dupe = ids.find((id, i) => ids.indexOf(id) !== i);
    if (dupe) ctx.addIssue({ code: "custom", message: `feature id "${dupe}" is used twice` });
  });

export type Tool = z.infer<typeof ToolSchema>;
export type Feature = z.infer<typeof FeatureSchema>;

/** What list screens need: small enough to send to the browser for every tool. */
export type ToolSummary = Pick<Tool, "id" | "name" | "url" | "category" | "price" | "one_liner" | "added_on" | "sample"> & {
  searchText: string;
};

export function toSummary(t: Tool): ToolSummary {
  const searchText = [
    t.name,
    CATEGORIES[t.category],
    t.one_liner,
    t.like_im_10,
    ...t.good_for,
    ...[...t.basic, ...t.advanced].map((f) => `${f.name} ${f.one_liner}`),
  ]
    .join(" ")
    .toLowerCase();
  return { id: t.id, name: t.name, url: t.url, category: t.category, price: t.price, one_liner: t.one_liner, added_on: t.added_on, sample: t.sample, searchText };
}

export const priceLabel = (p: Tool["price"]) => (p === "NEEDS CHECK" ? "Price not checked" : PRICES[p]);

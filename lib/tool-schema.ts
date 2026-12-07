import { z } from "zod";

export const CATEGORIES = {
  "slides-design": "Slides & design",
  "study-research": "Study & research",
  images: "Images",
  video: "Video",
  "music-voice": "Music & voice",
  "meetings-productivity": "Meetings & productivity",
  "build-apps-sites": "Build apps & sites",
  writing: "Writing",
  "chat-assistants": "Chat assistants",
  "sales-outreach": "Sales & outreach",
  "email-browser": "Email & browser add-ons",
} as const;
export type Category = keyof typeof CATEGORIES;
export const CATEGORY_KEYS = Object.keys(CATEGORIES) as Category[];

export const PRICES = { free: "Free", freemium: "Freemium", paid: "Paid" } as const;
export type Price = keyof typeof PRICES;

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "use YYYY-MM-DD");
const text = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "lower-case letters, numbers and dashes only");

export const ToolSchema = z
  .object({
    id: slug,
    name: text,
    // Old names people may still search for, e.g. NotebookLM for Gemini Notebook.
    aka: z.array(text).default([]),
    url: z.url(),
    category: z.enum(Object.keys(CATEGORIES) as [Category, ...Category[]]),
    // "NEEDS CHECK" is allowed while drafting; check-tools refuses it.
    price: z.enum(["free", "freemium", "paid", "NEEDS CHECK"]),
    one_liner: text,
    // The job it does ("Make slides"). Tools with the same job are listed together.
    job: text,
    // The main pick for its job, or a similar alternative.
    pick: z.enum(["main", "similar"]),
    pick_if: text,
    // Plain facts about plans, limits and name changes, from the checked page.
    notes: z.string().default(""),
    // Optional extras the tool page shows when they exist. Lessons live in content/guides/.
    like_im_10: text.optional(),
    good_for: z.tuple([text, text, text]).optional(),
    start_steps: z.tuple([text, text, text]).optional(),
    added_on: isoDate,
    checked_on: z.union([isoDate, z.literal("")]),
    sources: z.array(z.url()).min(1),
    models: z.array(z.object({ name: text, when: text })).optional(),
    sample: z.boolean().default(false),
  });

export type Tool = z.infer<typeof ToolSchema>;

/** What list screens need: small enough to send to the browser for every tool. */
export type ToolSummary = Pick<Tool, "id" | "name" | "url" | "category" | "price" | "one_liner" | "job" | "pick" | "added_on" | "sample"> & {
  searchText: string;
  /** Has a deep guide in content/guides/. */
  deep: boolean;
};

export function toSummary(t: Tool, deep = false): ToolSummary {
  const searchText = [
    t.name,
    ...t.aka,
    CATEGORIES[t.category],
    t.job,
    t.one_liner,
    t.pick_if,
    t.like_im_10 ?? "",
    ...(t.good_for ?? []),
  ]
    .join(" ")
    .toLowerCase();
  return {
    id: t.id,
    name: t.name,
    url: t.url,
    category: t.category,
    price: t.price,
    one_liner: t.one_liner,
    job: t.job,
    pick: t.pick,
    added_on: t.added_on,
    sample: t.sample,
    searchText,
    deep,
  };
}

export const priceLabel = (p: Tool["price"]) => (p === "NEEDS CHECK" ? "Price not checked" : PRICES[p]);

/**
 * The day the first checked list went in. Tools added on or before it aren't "new":
 * otherwise every tool would carry a NEW badge for the first two weeks.
 */
export const LAUNCH_DATE = "2026-12-07";

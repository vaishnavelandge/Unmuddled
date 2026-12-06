// The shape of a Drop. Used by the site at build time and by scripts/check-drops.ts,
// so keep this file free of Next.js imports and TypeScript-only syntax that Node
// can't strip (enums, namespaces, parameter properties).
import { z } from "zod";

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "must be a date like 2026-01-13")
  .refine((s) => !Number.isNaN(Date.parse(s + "T00:00:00Z")), "is not a real date");

export const ROLES = ["operations", "finance", "people", "marketing", "sales", "projects", "other"] as const;
export const TOOLS = ["copilot", "chatgpt", "gemini", "claude"] as const;
/** Library task chips */
export const TASKS = ["write", "summarise", "plan", "check"] as const;

const nonEmpty = z.string().trim().min(1, "can't be empty");

const toolVariant = z.object({
  // e.g. "Microsoft Copilot"
  name: nonEmpty,
  // One line on where to open it, e.g. "copilot.microsoft.com or the Copilot button in Outlook"
  where: nonEmpty,
  // Optional replacement prompt when this tool needs different wording
  prompt: z.string().optional(),
  // Optional one-line note, e.g. which plan it needs
  note: z.string().optional(),
});

const option = z.object({
  text: nonEmpty,
  correct: z.boolean(),
  explanation: nonEmpty,
});

export const dropSchema = z
  .object({
    id: z.string().regex(/^drop-\d{3,}$/, "must look like drop-001"),
    number: z.number().int().positive(),
    publish_date: isoDate,
    kind: z.enum(["news", "skill"]),
    // true for the placeholder Drops that ship with the repo
    sample: z.boolean().optional(),
    headline: nonEmpty,
    // The Path tab groups Drops into units, e.g. "Talk to AI clearly"
    unit: z.string().trim().min(1).default("Getting started"),
    // Which Library chips this Drop shows under
    tasks: z.array(z.enum(TASKS)).default([]),
    whats_new: z.object({
      body: nonEmpty,
      source_name: nonEmpty,
      source_url: z.url(),
      source_published: isoDate,
    }),
    why_it_matters: z.object({
      operations: nonEmpty,
      finance: nonEmpty,
      people: nonEmpty,
      marketing: nonEmpty,
      sales: nonEmpty,
      projects: nonEmpty,
      other: nonEmpty,
    }),
    try_it: z.object({
      steps: z.array(nonEmpty).min(1).max(5, "Try it has at most 5 steps"),
      prompt: nonEmpty,
      good_result: nonEmpty,
      beginner_tip: nonEmpty,
      tool_variants: z.object({
        copilot: toolVariant.optional(),
        chatgpt: toolVariant.optional(),
        gemini: toolVariant.optional(),
        claude: toolVariant.optional(),
        free_default: toolVariant,
      }),
    }),
    check_yourself: z.object({
      question: nonEmpty,
      options: z
        .array(option)
        .length(3, "needs exactly 3 options")
        .refine((o) => o.filter((x) => x.correct).length === 1, "needs exactly 1 correct option"),
    }),
    checked_by: z.string(),
    // Empty until a person has checked the Drop. check-drops fails the PR while it's empty.
    checked_on: z.union([isoDate, z.literal("")]),
    corrections: z
      .array(z.object({ date: isoDate, note: nonEmpty }))
      .default([]),
  })
  .refine((d) => d.id === `drop-${String(d.number).padStart(3, "0")}`, {
    message: "id must match number (drop 7 → drop-007)",
    path: ["id"],
  });

export type Drop = z.infer<typeof dropSchema>;
export type Role = (typeof ROLES)[number];
export type Tool = (typeof TOOLS)[number];
export type Task = (typeof TASKS)[number];

// npm run new-drop — creates content/drops/NNN.json with the next number and the next free weekday.
// Every text field says NEEDS CHECK, so check-drops fails until you've replaced them all.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = join(import.meta.dirname, "..", "content", "drops");
const existing = readdirSync(dir)
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync(join(dir, f), "utf8")) as { number: number; publish_date: string; unit?: string });

const number = Math.max(0, ...existing.map((d) => d.number)) + 1;
const taken = new Set(existing.map((d) => d.publish_date));

const londonToday = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const day = new Date(londonToday + "T12:00:00Z");
let publish = "";
for (;;) {
  day.setUTCDate(day.getUTCDate() + 1);
  const iso = day.toISOString().slice(0, 10);
  const wd = day.getUTCDay();
  if (wd !== 0 && wd !== 6 && !taken.has(iso)) {
    publish = iso;
    break;
  }
}

const TODO = "NEEDS CHECK";
const tool = (name: string, where: string) => ({ name, where });
const drop = {
  id: `drop-${String(number).padStart(3, "0")}`,
  number,
  publish_date: publish,
  kind: "news",
  headline: TODO,
  // Same unit as the latest Drop; change it to start a new unit on the Path tab.
  unit: existing.sort((a, b) => b.number - a.number)[0]?.unit ?? "Getting started",
  tasks: [],
  whats_new: { body: TODO, source_name: TODO, source_url: "https://example.com/NEEDS-CHECK", source_published: londonToday },
  why_it_matters: { operations: TODO, finance: TODO, people: TODO, marketing: TODO, sales: TODO, projects: TODO, other: TODO },
  try_it: {
    steps: [TODO],
    prompt: TODO,
    good_result: TODO,
    beginner_tip: TODO,
    tool_variants: {
      copilot: tool("Microsoft Copilot", "copilot.microsoft.com, or the Copilot button in Outlook, Word or Teams if your work has it."),
      chatgpt: tool("ChatGPT", "chatgpt.com in your browser, or the ChatGPT app."),
      gemini: tool("Gemini", "gemini.google.com in your browser, or the Gemini app."),
      claude: tool("Claude", "claude.ai in your browser, or the Claude app."),
      free_default: tool("Any AI chat tool", "Use the free version of any AI chat tool you can open: ChatGPT, Gemini, Claude or Copilot all work."),
    },
  },
  check_yourself: {
    question: TODO,
    options: [
      { text: TODO, correct: true, explanation: TODO },
      { text: TODO, correct: false, explanation: TODO },
      { text: TODO, correct: false, explanation: TODO },
    ],
  },
  checked_by: "Vaish",
  checked_on: "",
  corrections: [],
};

const file = join(dir, `${String(number).padStart(3, "0")}.json`);
writeFileSync(file, JSON.stringify(drop, null, 2) + "\n");
console.log(`Created content/drops/${String(number).padStart(3, "0")}.json (Drop ${number}, publishes ${publish}).`);
console.log("Replace it with the Drop Writer's JSON, keep the number and publish_date, then run: npm run check-drops");

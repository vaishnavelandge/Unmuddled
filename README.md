# Unmuddled

**Interesting AI tools, each explained like you're 10, with lessons to actually learn them.**

Unmuddled is a free, phone-installable directory of 120 hand-checked AI tools, grouped by the job they do. Each job ("Make slides") has a main pick and similar tools, with a line on when to pick each. Search for a task, read what a tool does in plain words, try it on its own site, then learn its features with step-by-step lessons and flashcards.

## How it's different from other AI directories

Big directories list thousands of tools with a logo and a tagline. That helps if you already know what you want. Unmuddled is for everyone else:

- **Grouped by job, with a pick.** Not 50 slide tools in a row: one main pick per job, then the similar ones, each with "pick this if…".
- **Explained, not just listed.** Plain-words descriptions, and deep dives (like-you're-10, good for, start in three steps) for favourite tools.
- **Learn it, don't just find it.** Features are split into Basic and Advanced. Each one can have a lesson: a simple explanation, numbered steps, flashcards that flip, and a first real task to try. You rate how comfortable you felt (1 to 5), saved on your phone.
- **Mostly unexpected tools.** The big chat assistants live in their own category so they don't take over the list.
- **Checked by a person.** Every card shows the date it was checked against the tool's own site. Unchecked cards say so.

## Screens

- **Explore:** tools grouped by job, main pick first. Search by name or task, 11 category chips, price filter (Free, Freemium, Paid), cards with "Explain it to me" and "Try it".
- **Categories:** a grid of the 11 categories with tool counts.
- **Tool page:** what it does, "Pick this if…", good-to-know notes, Try it, and the other tools for the same job. Deep-dive tools add like-you're-10, Good for, Start in 3 steps and Basic / Advanced feature lessons.
- **Lesson:** explanation, steps, flashcards, a try task and a comfort rating.
- **New:** tools added in the last 30 days. Cards also get a NEW badge for 14 days.

Two themes, Garden (light) and Aurora (dark), one tap to switch. It installs to the home screen and works offline.

## How the tool list gets updated

The list lives in a Google Sheet ("Unmuddled tool list") that I check by hand: name, category, price, simple description, job, main pick or similar, pick this if, link, notes, checked on, checked against.

```bash
# 1. In the sheet: File → Download → CSV, saved as content/tools.csv
# 2. Turn it into tool files (one JSON per row; "Remove" rows are deleted)
npm run import-tools
# 3. Check every file
npm run check-tools
# 4. See it
npm run dev   # http://localhost:3000
```

Re-importing keeps anything written by hand (deep dives, lessons, the date a tool was first added). New rows get today's date as `added_on`, which decides when they show as NEW.

## How a deep dive gets written

1. I pick a favourite tool, copy text from its own site, and give it to the **Tool Writer** skill (`skills/tool-writer/SKILL.md`). It adds like-you're-10 text, steps and feature lessons using only facts from that text. Anything it can't confirm is marked `NEEDS CHECK`.
2. New lessons carry `"sample": true` and show a "Sample lesson" stamp until I've tried them in the tool.
3. `npm run check-tools` fails on `NEEDS CHECK`, an empty `checked_on` or a non-https link, and warns on sample lessons. GitHub runs it on every pull request, and the build stops on any invalid file.

## Built for £0

| Part | Choice |
| --- | --- |
| App | Static Next.js site on Vercel's free plan, installable as a PWA (hand-written service worker, no library) |
| Content | One JSON file per tool in `content/tools/`, validated with zod at build time |
| Ratings and theme | Saved on the phone (local storage). No login, no database, no tracking |
| Tool list | A hand-checked Google Sheet, exported as CSV |

## Run it locally

Needs Node 22.18 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
npm test             # importer and check-tools rules
npm run import-tools # content/tools.csv → content/tools/*.json
npm run check-tools  # validates every tool file
npm run build        # static site in out/
```

All 120 tools in `content/tools/` come from the checked sheet. Gemini Notebook's lessons are the first deep dive and are still marked as samples.

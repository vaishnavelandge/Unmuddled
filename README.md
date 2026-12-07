# Unmuddled

**Interesting AI tools, each explained like you're 10, with lessons to actually learn them.**

Unmuddled is a free, phone-installable directory of 120 hand-checked AI tools, grouped by the job they do. Each job ("Make slides") has a main pick and similar tools, with a line on when to pick each. Search for a task, read what a tool does in plain words, try it on its own site, then learn its features with step-by-step lessons and flashcards.

## How it's different from other AI directories

Big directories list thousands of tools with a logo and a tagline. That helps if you already know what you want. Unmuddled is for everyone else:

- **Grouped by job, with a pick.** Not 50 slide tools in a row: one main pick per job, then the similar ones, each with "pick this if…".
- **Explained, not just listed.** Plain-words descriptions, and deep dives (like-you're-10, good for, start in three steps) for favourite tools.
- **Learn it, don't just find it.** Favourite tools get a deep guide in three levels: Basics, Advanced, and Take it up a notch. Each lesson has plain words, why you'd use it, steps, something to try now, what to watch out for, and flashcards. You rate how comfortable you felt (1 to 5), saved on your device, and My learning shows your progress.
- **Mostly unexpected tools.** The big chat assistants live in their own category so they don't take over the list.
- **Checked by a person.** Every card shows the date it was checked against the tool's own site. Unchecked cards say so.

## Screens

- **Explore:** tools grouped by job, main pick first. Search by name or task, 11 category chips, price filter (Free, Freemium, Paid), cards with "Explain it to me" and "Try it".
- **Categories:** a grid of the 11 categories with tool counts.
- **Tool page:** what it does, an At a glance card with a link to the tool, "Pick this if…", good-to-know notes, and the other tools for the same job. Tools with a deep guide show its levels, lesson list and lessons right on the page; the rest say "Deep guide coming soon".
- **My learning:** how far you are through each deep guide.
- **New this week:** tools added in the last 7 days. Their cards carry a NEW badge for the same 7 days.

It's a responsive website: one column with a bottom tab bar on phones, a 2-column grid on tablets, and a top bar, filter sidebar and 2 to 3 column grid on desktop. Two themes, Garden (light) and Aurora (dark), one tap to switch. It installs to the home screen and works offline.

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

## How a deep guide gets written

1. Pick a favourite tool, copy text from its own help pages, and give it to the **Tool Writer** skill (`skills/tool-writer/SKILL.md`). It writes `content/guides/<tool-id>.json` using only facts from that text.
2. Check every lesson against the tool, then set `checkedOn`.
3. `npm run check-tools` validates every tool and guide file. It fails on `NEEDS CHECK`, an empty `checked_on`, a guide for a tool that doesn't exist, or a non-https link. GitHub runs it on every pull request, and the build stops on any invalid file.

## Built for £0

| Part | Choice |
| --- | --- |
| App | Static Next.js site on Vercel's free plan, installable as a PWA (hand-written service worker, no library) |
| Content | One JSON file per tool in `content/tools/`, validated with zod at build time |
| Ratings and theme | Saved on your device (local storage). No login, no database, no tracking |
| Tool list | A hand-checked Google Sheet, exported as CSV |

## Run it locally

Needs Node 22.18 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
npm test             # importer, tool and guide rules
npm run import-tools # content/tools.csv → content/tools/*.json
npm run check-tools  # validates every tool file
npm run build        # static site in out/
```

All 120 tools in `content/tools/` come from the checked sheet. Gemini Notebook has the first deep guide (`content/guides/gemini-notebook.json`).

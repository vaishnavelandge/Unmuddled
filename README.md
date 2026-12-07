# Unmuddled

**Interesting AI tools, each explained like you're 10, with lessons to actually learn them.**

Unmuddled is a free, phone-installable directory of AI tools. Pick a category or search for a task ("make slides"), read what a tool does in plain words, try it on its own site, then learn its features with step-by-step lessons and flashcards.

## How it's different from other AI directories

Big directories list thousands of tools with a logo and a tagline. That helps if you already know what you want. Unmuddled is for everyone else:

- **Explained, not just listed.** Every tool has a like-you're-10 explanation, three things it's good for, and how to start in three steps.
- **Learn it, don't just find it.** Features are split into Basic and Advanced. Each one can have a lesson: a simple explanation, numbered steps, flashcards that flip, and a first real task to try. You rate how comfortable you felt (1 to 5), saved on your phone.
- **Mostly unexpected tools.** The big chat assistants live in their own category so they don't take over the list.
- **Checked by a person.** Every card shows the date it was checked against the tool's own site. Unchecked cards say so.

## Screens

- **Explore:** search by name or task, category chips, price filter (Free, Freemium, Paid), tool cards with "Explain it to me" and "Try it".
- **Categories:** a grid with tool counts.
- **Tool page:** like-you're-10, Good for, Start in 3 steps, Try it, Basic / Advanced features. Chat assistants also get "Which model when".
- **Lesson:** explanation, steps, flashcards, a try task and a comfort rating.
- **New:** tools added in the last 30 days. Cards also get a NEW badge for 14 days.

Two themes, Garden (light) and Aurora (dark), one tap to switch. It installs to the home screen and works offline.

## How a tool card gets written and checked

1. A weekly Claude scheduled task finds interesting new tools and sends a short list.
2. I pick one, copy text from the tool's own site, and give it to the **Tool Writer** skill (`skills/tool-writer/SKILL.md`). It returns one JSON file using only facts from that text. Anything it can't confirm is marked `NEEDS CHECK`.
3. I check the card against the tool's site, fix anything wrong, and set `checked_on` to today.
4. `npm run check-tools` must pass: it fails on `NEEDS CHECK` or an empty `checked_on`. GitHub runs it on every pull request, and the build stops on any invalid file.

## Add a new tool

```bash
# 1. Save the file the Tool Writer gave you
content/tools/<id>.json

# 2. Check it
npm run check-tools

# 3. See it
npm run dev   # then open http://localhost:3000/tools/<id>/
```

Push to GitHub and Vercel deploys it. `added_on` decides when it shows as NEW.

## Built for £0

| Part | Choice |
| --- | --- |
| App | Static Next.js site on Vercel's free plan, installable as a PWA (hand-written service worker, no library) |
| Content | One JSON file per tool in `content/tools/`, validated with zod at build time |
| Ratings and theme | Saved on the phone (local storage). No login, no database, no tracking |
| New-tool alerts | A weekly Claude scheduled task |

## Run it locally

Needs Node 22.18 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
npm test             # check-tools rules
npm run check-tools  # validates every tool file
npm run build        # static site in out/
```

The 13 tools in `content/tools/` are **samples** (marked `"sample": true`). Their facts haven't been checked yet, so check-tools only warns about them. Replace them with checked cards before sharing the app.

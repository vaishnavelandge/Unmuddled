# Unmuddled — AI, made clear

**One small AI thing a day, explained for your job. Read it in five minutes, try it in two.**

Unmuddled is a phone-installable web app that sends mid-career professionals one "Drop" at a time: a short, checked lesson on one AI tool or change, rewritten for their role and for the tools their employer actually lets them use.

> `[SCREENSHOT: Today in Garden]` `[SCREENSHOT: Today in Arcade]` `[SCREENSHOT: Today in Aurora]` `[SCREENSHOT: Path and Library]`

## The problem: adoption debt

People in operations, finance, HR, marketing, sales and project roles hear about AI constantly but can't tell which tools matter for their job or how to start. AI news is written for enthusiasts; courses take hours nobody has. Every month they wait, the gap widens. That gap is **adoption debt**.

## Who it's for

The design target is a mid-career professional who uses AI only when work forces them to. The test for every Drop: *if an operations manager can't follow it on their phone without looking anything up, it isn't finished.*

Three onboarding questions (under a minute) personalise every Drop:

| Question | What it changes |
| --- | --- |
| Role (6 groups + Other) | Which "Why it matters" variant you see: one real task from your job |
| Comfort level (3 levels) | Beginners get an extra "First time?" tip in the try-it |
| Tools work allows | The try-it uses a tool you can open at work (many corporate staff only have Copilot), with a free fallback |

## Why people come back

One app, three looks the reader picks (Garden, Arcade or Aurora), each with its own picture of progress that changes the moment a Drop is finished:

| Theme | Feel | Progress picture |
| --- | --- | --- |
| Garden (default) | Calm, alive, quietly premium | A row of plants; each finished Drop grows one |
| Arcade | Bold, bouncy, playful for adults | A streak flame and an XP bar towards the next level |
| Aurora | Dark, sleek, glowing | Three rings (Learn, Try, Check) that close as you go |

The same four tabs in every theme: **Today** (progress, one Drop, one "Mark Drop as done" button), **Path** (the current unit as a route), **Library** (an "I want to…" search, task chips and past Drops) and **You** (answers and Look and feel). There are no nagging notifications: an unfinished bed or a half-closed ring does the pulling.

## How a Drop is made: human in the loop

```
official source ─▶ Drop Writer skill (Claude) ─▶ JSON file ─▶ pull request ─▶ checks + my review ─▶ merge ─▶ live on its date
                    uses only the source         NEEDS CHECK    check-drops      I run the try-it
                    flags anything unsure        for gaps       must pass        and add checked_on
```

1. **Pick a topic**: a change from an official changelog or release note, or the next item in [`content/skills-backlog.md`](content/skills-backlog.md).
2. **Draft**: paste the source into Claude with the [Drop Writer skill](skills/drop-writer/SKILL.md). It may only use claims from the source and marks anything uncertain `NEEDS CHECK`.
3. **Verify**: I open the source, run the try-it myself, fix anything wrong and add the date I checked it.
4. **Enforce**: `npm run check-drops` runs on every pull request. It fails on schema errors, banned hype words (revolutionary, game-changer, unlock, supercharge), What's new outside 60–90 words, any `NEEDS CHECK` left in, or an empty `checked_on`.
5. **Publish**: merging deploys the site. A Drop appears on its `publish_date` in UK time, worked out on the reader's phone, so Drops can be scheduled days ahead without a rebuild.

Every Drop shows its source, the source's publish date and the date a person checked it, with a "Checked" stamp. Corrections appear as a dated note at the top of the Drop.

## Why version 1 has no backend and costs £0

Version 1 is built for me first. Everything it needs can be static:

- **No accounts, no database.** Answers, theme and progress live in the browser's local storage on the reader's device.
- **No email, no live AI.** Drafting happens on my existing Claude plan; the check-yourself is multiple choice with an explanation for every option, so there's nothing to call at runtime.
- **No analytics.** Nothing to disclose, nothing to secure.
- **Free hosting.** `next build` produces plain files (static export) that Vercel Hobby serves for free.

The constraint is the point: it keeps the whole loop (source → draft → human check → publish) visible and cheap, and leaves the expensive parts until there's evidence people use it.

## Stack

| Layer | Choice |
| --- | --- |
| Web app | Next.js 16 (App Router, static export), TypeScript, Tailwind CSS 4 |
| Content | One JSON file per Drop in `content/drops/`, validated with zod at build time (a bad file stops the build) |
| Offline / install | Web app manifest + a hand-written service worker that caches the app shell and the 7 most recent Drops |
| Share previews | An Open Graph image per Drop, generated at build time |
| Checks | GitHub Actions running `check-drops` and its tests on every pull request |
| Hosting | Vercel Hobby (non-commercial) |

Design: three themes built from one set of tokens in `app/globals.css`, switched by a `data-theme` attribute that's set before first paint so there's no flash. All three share one type system (Bricolage Grotesque, Instrument Sans, JetBrains Mono and Caveat); each theme tunes Bricolage's weight and width rather than swapping typefaces. Every text colour pair passes WCAG AA in every theme; `/styleguide` shows the ratios.

## Working on it

```bash
npm install
npm run dev          # http://localhost:3000
npm run new-drop     # next numbered file, next free weekday
npm run check-drops  # the same rules the pull request check runs
npm test             # tests for those rules
npm run build        # static site in out/
```

Reviewing a Vercel preview: add `?preview` to see a future-dated Drop, and `?role=finance&comfort=1&tool=copilot` to check one variant without changing your settings.

## What's next

- **Email delivery** of each Drop at 7:30am UK time (Resend + React Email), so there's a reason to come back.
- **Live AI feedback** on a free-text check-yourself answer (needs Gemini's paid tier for UK users).
- **Progress that follows you** across devices, once there are accounts.
- **A skills map** across units.
- **Automated drafting** from official feeds, still landing as a pull request I review.

> `[PLACEHOLDER: architecture diagram of the full version]`

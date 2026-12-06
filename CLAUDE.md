# Plainly — version 1 brief

A free, phone-installable web app that gives mid-career professionals who aren't tech-savvy one "Drop" teaching one AI tool or change.

PRODUCT
- A new Drop whenever I publish one, with no fixed schedule. I'm building this for myself first. Four parts: (1) What's new: 60-90 plain-English words with a source link. (2) Why it matters for your role: variants for Operations, Finance, People/HR, Marketing, Sales, Projects, Other. (3) Try it: max 5 steps, one copy-paste prompt, what a good result looks like, variants per tool (Copilot, ChatGPT, Gemini, Claude) plus a free default, and an extra beginner tip shown to people at comfort level 1. (4) Check yourself: one multiple-choice question with 3 options and an explanation for every option.
- Onboarding asks role, comfort level (3 levels) and the tools work allows. Answers are saved in local storage on the device and decide which variant of each part is shown. Editable on a Settings page.
- Trust: every Drop shows source name, source URL, source published date and the date I checked it.

CONSTRAINTS (version 1 must cost nothing)
- No backend, no database, no login, no email, no AI API calls. A static Next.js site on Vercel Hobby.
- Drops are JSON files in content/drops/, validated with zod at build time. A Drop only appears on or after its publish_date in Europe/London, worked out in the browser, so I can schedule Drops ahead without rebuilding.
- Installable as a PWA with offline access to recent Drops.
- No analytics or tracking in version 1.

DESIGN
Concept: "the morning edition", an editorial front page crossed with a tear-off ticket. Tokens: Ink #14161F, Paper #F4F6FA, Card #FFFFFF, Signal #FF4F1F (always Ink text on it), Cobalt #2E4BFF, Lime #C6F432 (only on Ink). Fonts: Fraunces 600 for headlines, Geist for body at 17px / 1.55, Geist Mono for prompts. Signature elements: masthead "Drop 014 · Tue 13 Jan", four ticket cards with perforated dividers, step numbers 01-04 and time chips, a mono prompt block with a Copy button, a Lime-on-Ink "Checked" stamp tilted -4 degrees. Avoid: gradients, sparkle icons, glassmorphism, beige, robot imagery, emoji in headings, centred-everything layouts, three-column feature grids.

RULES
- Mobile first, WCAG AA, keyboard accessible.
- Ask before adding any dependency not named here.
- Small commits with clear messages.
- Never invent facts, URLs or numbers in content. Mark anything unverified as NEEDS CHECK.

FOLDER STRUCTURE
- app/ — routes: / (landing or Today), /drop/[number], /archive, /onboarding, /settings, /how-drops-are-made, /styleguide
- components/ — UI building blocks (ticket cards, prompt block, stamp, check-yourself)
- lib/ — drop schema (zod), drop loading, London date logic, saved preferences
- content/drops/ — one JSON file per Drop (NNN.json); content/skills-backlog.md
- skills/drop-writer/SKILL.md — the Claude skill that drafts a Drop
- scripts/ — new-drop and check-drops (run with Node 22.18+ type stripping)
- public/sw.js — hand-written service worker
- assets/fonts/ — static TTFs used only for generated icons and Open Graph images

<!-- BEGIN:nextjs-agent-rules -->

Next.js 16 notes for agents live in AGENTS.md (written by `next dev`):

@AGENTS.md

# Unmuddled — version 1 brief

A free, phone-installable web app that gives mid-career professionals who aren't tech-savvy one "Drop" a day teaching one AI tool or change. Name: Unmuddled (AI, made clear).

PRODUCT
- A new Drop whenever I publish one, with no fixed schedule. I'm building this for myself first. Four parts: (1) What's new: 60-90 plain-English words with a source link. (2) Why it matters for your role: variants for Operations, Finance, People/HR, Marketing, Sales, Projects, Other. (3) Try it: max 5 steps, one copy-paste prompt, what a good result looks like, variants per tool (Copilot, ChatGPT, Gemini, Claude) plus a free default, and an extra beginner tip shown to people at comfort level 1. (4) Check yourself: one multiple-choice question with 3 options and an explanation for every option.
- Onboarding asks role, comfort level (3 levels) and the tools work allows. Answers are saved in local storage on the device and decide which variant of each part is shown. Editable in the You tab.
- Trust: every Drop shows source name, source URL, source published date and the date I checked it.

CONSTRAINTS (version 1 must cost nothing)
- No backend, no database, no login, no email, no AI API calls. A static Next.js site on Vercel Hobby.
- Drops are JSON files in content/drops/, validated with zod at build time. A Drop only appears on or after its publish_date in Europe/London, worked out in the browser, so I can schedule Drops ahead without rebuilding.
- Installable as a PWA with offline access to recent Drops.
- No analytics or tracking in version 1.

DESIGN
One app, three themes the user picks, saved on the device. Match the mockups in the Unmuddled design canvas (https://claude.ai/artifact/VAFMRTCPL5VSZernaE1rYk). Every colour, font, radius and shadow is a theme token so one switch changes all of them.
- Garden (default): bg #F3F6F2, surface #FFFFFF, soft #E4EEE7, ink #12241D, muted #4A5D55, line #D3DED7, accent #2F6B4F (white text), pollen #F2C94C, coral #FF7A59; Bricolage Grotesque 800 headings; radius 22px; progress = a row of plants that grows by one per finished Drop.
- Arcade: bg #F7F7FB, surface #FFFFFF, soft #ECE8FF, ink #121018, muted #524E66, line #E2DFF0, accent #5B3DF5 (white text), tangerine #FF8A3D, mint #3DDC97; Bricolage Grotesque 800 condensed (wdth 75) headings; radius 18px; buttons have a 4px solid shadow #3A22C9; progress = streak flame plus XP bar.
- Aurora: bg #0B0D14, surface #161A24, soft #1F2533, ink #F2F4FA, muted #A3ABBF, line #272E3D, accent #2DE2C3 (dark #0B0D14 text), lilac #A78BFA, glow #FFB86B; Bricolage Grotesque 600 headings; radius 20px; progress = three rings (Learn, Try, Check).
- Shared type (from First 90): Bricolage Grotesque display, Instrument Sans body, JetBrains Mono labels, Caveat for handwritten marks (the stamp, "I want to…"). Themes tune Bricolage's weight, width and tracking; they don't swap typefaces.
- Interaction: tappable cards lift with a hard offset shadow; big outlined step numbers fill in as you do each step; a highlighter band sweeps under key words; steps slide up on scroll; the Library search types examples with a blinking caret; the wordmark's "muddled" letters straighten on hover. All motion respects reduced motion.
- Shared layout: header with the wordmark and a three-dot theme switch; bottom tab bar Today, Path, Library, You; Today = progress picture, one Drop as four numbered steps divided by dashed lines, one big Mark as done button; a small tilted "Checked by Vaish" stamp in ink-on-bg.
- Avoid: Fraunces, Geist, gradient washes, sparkle icons, robot imagery, emoji in headings.

RULES
- Mobile first, WCAG AA, keyboard accessible. Tap targets at least 44px.
- Ask before adding any dependency not named here.
- Small commits with clear messages.
- Never invent facts, URLs or numbers in content. Mark anything unverified as NEEDS CHECK.

FOLDER STRUCTURE
- app/ — routes: / (Today, or the first-visit landing), /path, /library, /you, /drop/[number], /onboarding, /how-drops-are-made, /styleguide
- app/globals.css — the three themes' tokens, on `<html data-theme="garden|arcade|aurora">`
- components/ — AppShell (header + tab bar), DropCard, ProgressPicture, screens for each tab
- lib/ — drop schema (zod), drop loading, London date logic, prefs, theme, progress (all per-device state in local storage)
- content/drops/ — one JSON file per Drop (NNN.json); content/skills-backlog.md
- skills/drop-writer/SKILL.md — the Claude skill that drafts a Drop
- scripts/ — new-drop and check-drops (run with Node 22.18+ type stripping)
- public/sw.js — hand-written service worker
- assets/fonts/ — static TTFs used only for generated icons and Open Graph images

Next.js 16 notes for agents live in AGENTS.md (written by `next dev`):

@AGENTS.md

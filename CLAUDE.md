# Unmuddled — brief

A free web app (installable on a phone) that is a directory of interesting AI tools, each explained in very simple language, with lessons to learn their features. Big directories just list tools; Unmuddled explains them and helps you learn them. Built for Vaish first. Costs £0.

WHAT IT DOES
- Responsive website. Phone (under 640px): one column, bottom tab bar. Tablet (640-1023px): filter chip rows, 2-column grid, bottom tab bar. Desktop (1024px+): sticky top bar (wordmark, Explore / Categories / New / My learning, search, theme switch), filter sidebar, 2-column grid (3 from 1280px). Content max 1440px. Use CSS grid and breakpoints, no fixed page widths.
- Home (/): the galaxy. Every tool sits as a logo card (logo filling the card, name underneath) on a spiral around one question, "What are you working on?", with a slim search and three idea chips inside the circle. Scrolling draws tools in toward the question; cards near it are full size, cards further out shrink and fade. Category chips along the bottom filter it. Opening a card grows it to fill the screen, then shows the tool page. "See all as a list" goes to Explore.
- Explore (/explore/): the list view. Tools grouped by the job they do ("Make a slide deck"), main pick first, then similar tools. 11 categories: Slides & design, Study & research, Images, Video, Music & voice, Meetings & productivity, Build apps & sites, Writing, Chat assistants, Sales & outreach, Email & browser add-ons. Filters: category chips and price (Free, Freemium, Paid). Search by name or task ("make slides"). Each card: logo tile, name, category, price, one simple line, "Explain it to me" button, and "Try it" link that opens the tool's own site in a new tab. NEW badge if added in the last 7 days (same window as New this week).
- Categories tab: a grid of categories with tool counts.
- Tool page: hero (logo, name, category, price, like-10 or what it does), an At a glance card with Open tool, "Pick this if…", good-to-know notes, "Also for this job". Tools with a deep guide get it below; others say "Deep guide coming soon".
- Deep guide (content/guides/<tool-id>.json, optional): three level tabs (Basics, Advanced, Take it up a notch), a lesson list and the open lesson: in plain words, why, how to do it, try this now, watch out, flashcards, 1-5 comfort rating saved per lesson in local storage. Shows "X of Y lessons rated 4 or 5", suggests the next lesson after rating, and lists its sources and checked date. Explore cards get a DEEP GUIDE badge.
- My learning: progress per guide from the saved ratings.
- New this week: tools added in the last 7 days, newest first.
- Every tool shows the date it was checked against its own site.
- Every page except the home has a footer link, "Spot a mistake, or want a tool added?", that opens a new GitHub issue on the public repo.
- Share preview: app/opengraph-image.png (1200x630, a shot of the galaxy). Tool pages reuse it with their own title. Retake it if the home changes a lot.

CONTENT WORKFLOW
- The source of truth for the tool list is Vaish's checked Google Sheet ("Unmuddled tool list"). Export it as CSV to content/tools.csv and run `npm run import-tools`. It writes one JSON per row (Remove rows are deleted) and keeps hand-written lessons, like-10 text, steps and added_on.
- Deep guides are written with the Tool Writer skill from the tool's own help pages, saved to content/guides/<tool-id>.json, and checked before they go in. Use guide text exactly as given: don't add or change facts.

RULES
- No backend, login, database or paid services. Static Next.js on Vercel's free plan. One JSON file per tool in content/tools/, validated with zod at build time. Ratings and theme saved in local storage.
- Language: short sentences, no jargon. Explain any technical word in brackets.
- Never invent facts, prices or URLs. Mark anything unverified NEEDS CHECK. Sample content says SAMPLE.
- Ask before adding any dependency.
- Mobile first, WCAG AA, keyboard accessible, tap targets at least 44px.

LOOK
Redesigned December 2026 from previews Vaish chose (galaxy layout, Premotio-style logo cards). The tools' own logos carry the colour, so surfaces stay neutral. Two themes, one-tap sun/moon switch, all tokens in app/globals.css:
- Light (default): bg #F2F2F4, surface #FFFFFF, soft #E8E8EC, ink #0B0B0C, muted #5F6067, line #DCDCE1, accent = ink (white text).
- Black: bg #000000, surface #141415, soft #1F1F21, ink #FFFFFF, muted #A3A3A8, line #2A2A2D, accent = white (black text).
- Category colours --k0…--k10: one OKLCH rule (same lightness and chroma, hues 24° apart, no greens). Shown as small dots and once at full strength, as the ring around the home question.
- Type (Vaish's pick): Young Serif for the home question, big headings and the wordmark; Mona Sans for everything else (its width axis: narrower for logo-card names); Caveat only for the handwritten "checked" stamp and notes. No all-caps labels. Fonts Vaish turned down: Syne, DM Sans, Space Grotesk, Work Sans, Archivo Expanded, Chivo, Newsreader, Onest, Funnel, Unbounded, Fraunces, Sora, Geist, Instrument Serif. The wordmark's "muddled" letters sit askew and straighten on hover: keep it.
- Logos: loaded at view time from Google's site-icon service (components/ToolLogo.tsx), first letter if it fails. No logo files are stored in the project.
- Interaction: cards rise a little with a soft shadow, highlighter band under key words, flashcards flip. All motion respects reduced motion.
- Avoid: green, tinted backgrounds, gradient washes (the thin category ring is the one exception), sparkle icons, robot imagery, emoji in headings.

FOLDERS
- app/ — / (galaxy home), /explore (list), /categories, /new, /learning, /tools/[id] (with its guide), /styleguide
- components/ — AppShell (header + tab bar), ToolCard, screens
- lib/ — tool schema (zod), tool loading, theme, ratings, dates
- content/tools/ — one JSON file per tool (id.json)
- content/guides/ — optional deep guide per tool (tool-id.json)
- skills/tool-writer/SKILL.md — the Claude skill that drafts a tool file
- scripts/ — import-tools (CSV → JSON), check-tools (run with Node 22.18+ type stripping)
- public/sw.js — hand-written service worker

Next.js 16 notes for agents live in AGENTS.md (written by `next dev`):

@AGENTS.md

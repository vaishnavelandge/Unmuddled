# Unmuddled — brief

A free web app (installable on a phone) that is a directory of interesting AI tools, each explained in very simple language, with lessons to learn their features. Big directories just list tools; Unmuddled explains them and helps you learn them. Built for Vaish first. Costs £0.

WHAT IT DOES
- Responsive website. Phone (under 640px): one column, bottom tab bar. Tablet (640-1023px): filter chip rows, 2-column grid, bottom tab bar. Desktop (1024px+): sticky top bar (wordmark, Explore / Categories / New / My learning, search, theme switch), filter sidebar, 2-column grid (3 from 1280px). Content max 1440px. Use CSS grid and breakpoints, no fixed page widths.
- Explore: tools grouped by the job they do ("Make a slide deck"), main pick first, then similar tools. 11 categories: Slides & design, Study & research, Images, Video, Music & voice, Meetings & productivity, Build apps & sites, Writing, Chat assistants, Sales & outreach, Email & browser add-ons. Filters: category chips and price (Free, Freemium, Paid). Search by name or task ("make slides"). Each card: logo tile, name, category, price, one simple line, "Explain it to me" button, and "Try it" link that opens the tool's own site in a new tab. NEW badge if added in the last 7 days (same window as New this week).
- Categories tab: a grid of categories with tool counts.
- Tool page: hero (logo, name, category, price, like-10 or what it does), an At a glance card with Open tool, "Pick this if…", good-to-know notes, "Also for this job". Tools with a deep guide get it below; others say "Deep guide coming soon".
- Deep guide (content/guides/<tool-id>.json, optional): three level tabs (Basics, Advanced, Take it up a notch), a lesson list and the open lesson: in plain words, why, how to do it, try this now, watch out, flashcards, 1-5 comfort rating saved per lesson in local storage. Shows "X of Y lessons rated 4 or 5", suggests the next lesson after rating, and lists its sources and checked date. Explore cards get a DEEP GUIDE badge.
- My learning: progress per guide from the saved ratings.
- New this week: tools added in the last 7 days, newest first.
- Every tool shows the date it was checked against its own site.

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
Screens follow the Unmuddled design canvas (https://claude.ai/artifact/VAFMRTCPL5VSZernaE1rYk). Two themes, one-tap sun/moon switch, all theme tokens in app/globals.css:
- Garden (light, default): bg #F3F6F2, surface #FFFFFF, soft #E4EEE7, ink #12241D, muted #4A5D55, line #D3DED7, accent #2F6B4F (white text), pollen #F2C94C.
- Aurora (dark): bg #0B0D14, surface #161A24, soft #1F2533, ink #F2F4FA, muted #A3ABBF, line #272E3D, accent #2DE2C3 (dark #0B0D14 text), glow #FFB86B.
- Type (Vaish's pick, over the doc's original fonts): Bricolage Grotesque display, Instrument Sans body, JetBrains Mono labels, Caveat for handwritten marks. The wordmark's "muddled" letters sit askew and straighten on hover: keep it.
- Interaction: tappable cards lift with a hard offset shadow, highlighter band under key words, flashcards flip. All motion respects reduced motion.
- Avoid: gradient washes, sparkle icons, robot imagery, emoji in headings.

FOLDERS
- app/ — / (Explore), /categories, /new, /learning, /tools/[id] (with its guide), /styleguide
- components/ — AppShell (header + tab bar), ToolCard, screens
- lib/ — tool schema (zod), tool loading, theme, ratings, dates
- content/tools/ — one JSON file per tool (id.json)
- content/guides/ — optional deep guide per tool (tool-id.json)
- skills/tool-writer/SKILL.md — the Claude skill that drafts a tool file
- scripts/ — import-tools (CSV → JSON), check-tools (run with Node 22.18+ type stripping)
- public/sw.js — hand-written service worker

Next.js 16 notes for agents live in AGENTS.md (written by `next dev`):

@AGENTS.md

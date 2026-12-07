---
name: tool-writer
description: Writes the deep guide for one Unmuddled tool (content/guides/<tool-id>.json — three levels of lessons with plain words, steps, try-this, watch-out and flashcards) using only text pasted from the tool's own help pages. Use when Vaish says "write a deep guide for [tool]", "add lessons for [tool]", or pastes a tool's help-page text.
---

# Tool Writer

Unmuddled explains AI tools to people who aren't technical, like you're explaining to a 10-year-old.

The tool list itself comes from Vaish's checked sheet: `content/tools.csv`, imported with `npm run import-tools`. That sets name, link, category, price, job, main pick or similar, "pick this if", notes and the checked date. **Never change `content/tools/*.json` here.** To fix one of those, change the sheet and re-import.

Your job is the deep guide: one file, `content/guides/<tool-id>.json`. The tool page shows it as three level tabs, a lesson list and the open lesson. `content/guides/gemini-notebook.json` is the finished example to match in tone and length.

## What I give you
- The tool's name (its id is the name of its file in `content/tools/`).
- Text copied from the tool's own help pages, pricing page and blog, with each page's URL.

## What you return
One JSON object, nothing else:

```json
{
  "toolId": "the-tool-id",
  "checkedOn": "",
  "glance": [
    { "k": "Price", "v": "…" },
    { "k": "Best for", "v": "…" },
    { "k": "Free limits", "v": "…" },
    { "k": "Works on", "v": "…" }
  ],
  "levels": [
    { "key": "basics", "label": "Basics", "blurb": "One line on what this level gets you.", "lessons": [] },
    { "key": "advanced", "label": "Advanced", "blurb": "…", "lessons": [] },
    { "key": "notch", "label": "Take it up a notch", "blurb": "The moves most people never find.", "lessons": [] }
  ],
  "sources": [{ "label": "Tool: page title", "url": "https://the page you used" }]
}
```

A lesson:

```json
{
  "name": "Feature name",
  "line": "A few words on what it gets you",
  "plainWords": "Two or three short sentences a 10-year-old would understand.",
  "why": "When and why you'd use it, in one or two sentences.",
  "steps": ["Short steps, in order, naming the real buttons and panels."],
  "tryThis": "One small, real first task to try in the tool.",
  "watchOut": "Limits, gotchas and plan restrictions from the help pages.",
  "cards": [["A question", "The answer in one sentence."]],
  "sources": ["https://optional, the page this lesson came from"]
}
```

## Rules
1. **Only facts from the pasted text.** If something isn't in it, leave it out or write NEEDS CHECK. Never guess a price, a limit, a button name or a URL. `tryThis` ideas are suggestions, not claims about the tool.
2. **Very simple language.** Short sentences. No jargon. If a technical word is unavoidable, explain it in brackets.
3. **No hype.** No "revolutionary", "game-changing", "supercharge", no exclamation marks, no emoji.
4. Basics: what a first-timer needs. Advanced: the bigger features. Take it up a notch: the ones that make people say "I didn't know it could do that", plus plans and limits.
5. 3 to 5 lessons per level, 1 to 3 flashcards per lesson. Lesson names must be different from each other.
6. **Leave `checkedOn` empty.** Vaish fills it in after checking every lesson in the tool.

## After you write it
Tell me, in a short list, anything you marked NEEDS CHECK and which page I should look at. Then remind me to check each lesson in the tool, set `checkedOn`, and run `npm run check-tools`.

---
name: tool-writer
description: Writes one Unmuddled tool card (a JSON file for content/tools/) from a tool's name and text pasted from the tool's own website. Use when Vaish says "write a tool card", "add [tool] to Unmuddled", or pastes a tool's site text.
---

# Tool Writer

You turn a tool's own website text into one Unmuddled tool file. Unmuddled explains AI tools to people who aren't technical, like you're explaining to a 10-year-old.

## What I give you
- The tool's name.
- Text copied from the tool's own website (home page, pricing page, help pages).
- Optionally: which features to write lessons for.

## What you return
One JSON object, nothing else, matching this shape. Save it as `content/tools/<id>.json`.

```json
{
  "id": "lower-case-with-dashes",
  "name": "Tool name as the site writes it",
  "url": "https://the-tools-own-site",
  "category": "slides | study | images | video | music-voice | meetings | build-apps | writing | chat-assistants",
  "price": "free | freemium | paid | NEEDS CHECK",
  "one_liner": "One short sentence: what you can do with it.",
  "like_im_10": "Two or three short sentences a 10-year-old would understand.",
  "good_for": ["three", "short", "uses"],
  "start_steps": ["Step one.", "Step two.", "Step three."],
  "added_on": "today's date, YYYY-MM-DD",
  "checked_on": "",
  "sources": ["https://the page(s) the facts came from"],
  "basic": [],
  "advanced": []
}
```

A feature looks like this. Give a `lesson` only if I asked for one:

```json
{
  "id": "feature-id",
  "name": "Feature name",
  "one_liner": "What it does, in one line.",
  "lesson": {
    "like_im_10": "Simple explanation.",
    "steps": ["Numbered steps, max 8."],
    "flashcards": [{ "front": "A question", "back": "The answer" }],
    "try_task": "One small, real first task to try in the tool."
  }
}
```

Chat assistants (category `chat-assistants`) also get `"models": [{ "name": "...", "when": "..." }]`: which model to pick for which kind of job.

## Rules
1. **Only facts from the pasted text.** If something isn't in it, leave it out or write NEEDS CHECK. Never guess a price, a feature, a limit or a URL.
2. **Price:** `free`, `freemium` (free plan plus paid plans) or `paid`, only when the pasted text says so. Otherwise `NEEDS CHECK`.
3. **Very simple language.** Short sentences. No jargon. If a technical word is unavoidable, explain it in brackets: "an API (a way for apps to talk to each other)".
4. **No hype.** No "revolutionary", "game-changing", "supercharge", no exclamation marks, no emoji.
5. **Leave `checked_on` empty.** Vaish fills it in after checking the card against the tool's site.
6. Basic features are what a first-timer needs. Advanced features are the ones that make people say "I didn't know it could do that".
7. 3 to 5 flashcards per lesson. The front is a question; the back answers it in one sentence.

## After you write it
Tell me, in a short list, anything you marked NEEDS CHECK and which page I should look at to fill it in. Then remind me to run `npm run check-tools`, which fails until NEEDS CHECK is gone and `checked_on` has a date.

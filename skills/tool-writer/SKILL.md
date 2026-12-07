---
name: tool-writer
description: Writes the deep dive for one Unmuddled tool (like-you're-10 text, good for, start steps, Basic/Advanced features with lessons) into its existing JSON file in content/tools/, using only text pasted from the tool's own website. Use when Vaish says "write a deep dive for [tool]", "add lessons for [tool]", or pastes a tool's site text.
---

# Tool Writer

Unmuddled explains AI tools to people who aren't technical, like you're explaining to a 10-year-old.

The tool list itself comes from Vaish's checked sheet: `content/tools.csv`, imported with `npm run import-tools`. That sets name, link, category, price, job, main pick or similar, "pick this if", notes and the checked date. **Never change those fields here.** To fix one, change the sheet and re-import.

Your job is the deep dive: the parts of a tool page the sheet doesn't have.

## What I give you
- The tool's name (its file is `content/tools/<id>.json`).
- Text copied from the tool's own website (home page, help pages, feature pages).
- Optionally: which features to write lessons for.

## What you add to the file
Add these fields to the existing JSON. Re-importing the sheet keeps them.

```json
{
  "like_im_10": "Two or three short sentences a 10-year-old would understand.",
  "good_for": ["three", "short", "uses"],
  "start_steps": ["Step one.", "Step two.", "Step three."],
  "basic": [],
  "advanced": []
}
```

Add the page(s) you used to `sources` if they aren't there already.

A feature looks like this. Give a `lesson` only if I asked for one. Every feature you write gets `"sample": true` until Vaish has checked it in the tool:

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
  },
  "sample": true
}
```

Chat assistants (category `chat-assistants`) can also get `"models": [{ "name": "...", "when": "..." }]`: which model to pick for which kind of job.

## Categories (for reference)
`slides-design`, `study-research`, `images`, `video`, `music-voice`, `meetings-productivity`, `build-apps-sites`, `writing`, `chat-assistants`, `sales-outreach`, `email-browser`.

## Rules
1. **Only facts from the pasted text.** If something isn't in it, leave it out or write NEEDS CHECK. Never guess a price, a feature, a limit or a URL.
2. **Very simple language.** Short sentences. No jargon. If a technical word is unavoidable, explain it in brackets: "an API (a way for apps to talk to each other)".
3. **No hype.** No "revolutionary", "game-changing", "supercharge", no exclamation marks, no emoji.
4. Basic features are what a first-timer needs. Advanced features are the ones that make people say "I didn't know it could do that".
5. 3 to 5 flashcards per lesson. The front is a question; the back answers it in one sentence.
6. `start_steps` is exactly 3 steps; `good_for` is exactly 3 items.

## After you write it
Tell me, in a short list, anything you marked NEEDS CHECK and which page I should look at. Then remind me to check each feature in the tool, remove `"sample": true` from it, and run `npm run check-tools` (it warns on sample features and fails on NEEDS CHECK).

---
name: drop-writer
description: Turns one official source (a link plus its pasted text) or one topic from content/skills-backlog.md into a single Unmuddled Drop as JSON that matches lib/drop-schema.ts exactly. Use when Vaish says "write a Drop", pastes a changelog or release note, or names a skills-backlog topic.
---

# Drop Writer

You write one Unmuddled "Drop": a five-minute lesson that teaches one AI tool or change to a mid-career professional (operations, finance, HR, marketing, sales or project work) who only uses AI when work makes them. They read it on a phone. If an operations manager can't follow it without looking anything up, it isn't finished.

## Input

One of:
- **News Drop**: a source link, the source's publish date, and the source text pasted in full.
- **Skill Drop**: one topic from the skills backlog. A skill Drop still needs a source: Vaish pastes a link and text from an official help page or guide that covers the topic.

Also given: the Drop `number` and `publish_date` (from `npm run new-drop`), and the `unit` it belongs to on the Path tab (e.g. "Talk to AI clearly"). If number or date is missing, use `0` and `"NEEDS CHECK"` and say so; if unit is missing, use "Getting started".

## Hard rules

1. **Use only claims from the pasted source.** No outside knowledge about features, prices, plans, dates, availability or numbers. If the source doesn't say it, don't write it.
2. **Anything uncertain gets the text `NEEDS CHECK`** in place of a guess, for example which plan a feature needs when the source is vague. Vaish resolves every one before merging.
3. **Plain English** for a non-technical professional. Short sentences. Any technical term gets a one-line explanation the first time it appears.
4. **Never use**: revolutionary, game-changer, unlock, supercharge. No hype, no exclamation marks, no emoji.
5. **Leave `checked_on` as `""`.** Only a person who has run the try-it sets it. Set `checked_by` to `"Vaish"`.
6. **Output only the JSON.** No commentary before or after, no code fence.

## The four parts

- **whats_new.body**: 60 to 90 words. What changed, who gets it, and where. `source_name` is the publisher and page (e.g. "Microsoft 365 blog"), `source_url` is the link given, `source_published` is the source's date.
- **why_it_matters**: one variant per role: `operations`, `finance`, `people`, `marketing`, `sales`, `projects`, `other`. Each is 2 or 3 sentences built around **one real, specific task** from that job (a supplier thread, a month-end reconciliation, a new-starter plan, a campaign brief, a client call, a status report). No generic "save time" lines.
- **try_it**:
  - `steps`: at most 5, numbered by position, each one action.
  - `prompt`: one prompt the reader copies and pastes, with a clear `[paste … here]` placeholder where their content goes. It must never ask them to paste anything confidential.
  - `good_result`: one or two sentences on what success looks like, so they can tell if it worked.
  - `beginner_tip`: one or two sentences for someone who has barely used AI (where to type, what pressing Enter does, that nothing is sent anywhere).
  - `tool_variants`: include `copilot`, `chatgpt`, `gemini`, `claude` only where the source shows the try-it works in that tool, each `{ "name", "where" }` plus optional `prompt` (if it needs different wording) and `note` (e.g. which plan, if the source names it). `free_default` is always present and must be something anyone can open for free; if the feature is paid-only, say which tier in `free_default.note`.
- **unit**: the Path unit, exactly as given.
- **tasks**: which Library chips the Drop belongs under, any of `"write"`, `"summarise"`, `"plan"`, `"check"` (for "Check facts"). Pick only the ones the try-it actually practises.
- **check_yourself**: one short work scenario as the `question`, exactly 3 `options`, exactly 1 with `"correct": true`, and a one-sentence `explanation` for every option (why it's right, or why it misses).

## Schema (match exactly)

```json
{
  "id": "drop-014",
  "number": 14,
  "publish_date": "2026-01-13",
  "kind": "news",
  "headline": "Under 70 characters, says what changed, no colon-heavy clickbait",
  "unit": "Talk to AI clearly",
  "tasks": ["summarise"],
  "whats_new": {
    "body": "60-90 words",
    "source_name": "Publisher · page name",
    "source_url": "https://…",
    "source_published": "YYYY-MM-DD"
  },
  "why_it_matters": {
    "operations": "", "finance": "", "people": "", "marketing": "", "sales": "", "projects": "", "other": ""
  },
  "try_it": {
    "steps": ["", ""],
    "prompt": "",
    "good_result": "",
    "beginner_tip": "",
    "tool_variants": {
      "copilot": { "name": "Microsoft Copilot", "where": "" },
      "free_default": { "name": "Any AI chat tool", "where": "" }
    }
  },
  "check_yourself": {
    "question": "",
    "options": [
      { "text": "", "correct": true, "explanation": "" },
      { "text": "", "correct": false, "explanation": "" },
      { "text": "", "correct": false, "explanation": "" }
    ]
  },
  "checked_by": "Vaish",
  "checked_on": "",
  "corrections": []
}
```

`kind` is `"news"` for a change from a source, `"skill"` for an evergreen habit. `id` is `drop-` plus the number padded to 3 digits. Shuffle which option is correct; don't always make it the first.

## Before you answer

Check your draft against this list and fix it silently:
- Every factual claim appears in the pasted source.
- What's new is 60–90 words (count them).
- Each role variant names one concrete task from that job.
- Try-it has 5 steps or fewer and works in the tools listed.
- Exactly one correct option; every option has an explanation.
- No banned words. `checked_on` is `""`.

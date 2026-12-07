import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { lintGuide } from "./guide-lint.ts";
import { lessonId } from "../lib/guide-schema.ts";

const lesson = { name: "Notes", line: "l", plainWords: "p", why: "w", steps: ["s"], tryThis: "t", watchOut: "o", cards: [["q", "a"]] };
const base = {
  toolId: "demo",
  checkedOn: "2026-12-07",
  glance: [{ k: "Price", v: "Free" }],
  levels: [{ key: "basics", label: "Basics", blurb: "b", lessons: [lesson] }],
  sources: [{ label: "Help", url: "https://demo.example/help" }],
};
const tools = new Set(["demo"]);
const errors = (over: object, file = "demo.json") => lintGuide(file, JSON.stringify({ ...base, ...over }), tools).filter((x) => x.level === "error");

test("a good guide passes", () => assert.deepEqual(errors({}), []));
test("toolId must match the file and an existing tool", () => {
  assert.equal(errors({}, "other.json").length, 1);
  assert.equal(lintGuide("x.json", JSON.stringify({ ...base, toolId: "x" }), tools).length, 1);
});
test("level key must be basics, advanced or notch", () => assert.ok(errors({ levels: [{ ...base.levels[0], key: "expert" }] }).length > 0));
test("two lessons with the same name fail", () => assert.ok(errors({ levels: [{ ...base.levels[0], lessons: [lesson, lesson] }] }).length > 0));
test("cards are [question, answer] pairs", () => assert.ok(errors({ levels: [{ ...base.levels[0], lessons: [{ ...lesson, cards: [["q"]] }] }] }).length > 0));
test("http source links fail", () => assert.ok(errors({ sources: [{ label: "x", url: "http://demo.example" }] }).length > 0));
test("like10 and aka are allowed; unknown fields fail", () => {
  assert.deepEqual(errors({ like10: "Simple.", aka: "an editor" }), []);
  assert.ok(errors({ like_10: "typo" }).length > 0);
  assert.ok(errors({ levels: [{ ...base.levels[0], lessons: [{ ...lesson, watchout: "typo" }] }] }).length > 0);
});
test("lesson ids are readable slugs", () => assert.equal(lessonId("Flashcards, quizzes and mind maps"), "flashcards-quizzes-and-mind-maps"));
for (const id of ["gemini-notebook", "descript", "gamma", "otter"]) {
  test(`the ${id} guide is valid`, () => {
    const raw = readFileSync(join(import.meta.dirname, `../content/guides/${id}.json`), "utf8");
    assert.deepEqual(lintGuide(`${id}.json`, raw, new Set([id])), []);
  });
}

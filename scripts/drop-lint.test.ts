// npm test — checks the content rules catch what they should.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { lintDrop } from "./drop-lint.ts";

const sample = () => JSON.parse(readFileSync(join(import.meta.dirname, "..", "content", "drops", "002.json"), "utf8"));
const errors = (raw: unknown) => lintDrop(raw).findings.filter((f) => f.level === "error").map((f) => f.message);

test("the sample skill Drop passes", () => {
  assert.deepEqual(errors(sample()), []);
});

test("banned hype words fail", () => {
  const d = sample();
  d.headline = "Supercharge your inbox";
  assert.match(errors(d).join("\n"), /supercharge/);
});

test("NEEDS CHECK left in fails", () => {
  const d = sample();
  d.try_it.good_result = "NEEDS CHECK";
  assert.match(errors(d).join("\n"), /NEEDS CHECK/);
});

test("an empty checked_on fails", () => {
  const d = sample();
  d.checked_on = "";
  assert.match(errors(d).join("\n"), /checked_on is empty/);
});

test("What's new outside 60-90 words fails", () => {
  const d = sample();
  d.whats_new.body = "Too short.";
  assert.match(errors(d).join("\n"), /2 words/);
});

test("two correct answers fail the schema", () => {
  const d = sample();
  d.check_yourself.options[0].correct = true;
  assert.match(errors(d).join("\n"), /exactly 1 correct/);
});

test("more than 5 try-it steps fail the schema", () => {
  const d = sample();
  d.try_it.steps = ["a", "b", "c", "d", "e", "f"];
  assert.match(errors(d).join("\n"), /at most 5/);
});

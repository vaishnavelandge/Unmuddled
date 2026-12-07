import { test } from "node:test";
import assert from "node:assert/strict";
import { csvRecords, parseCsv } from "./csv.ts";
import { rowToTool, slugify, splitName } from "./import-lib.ts";

test("csv: quotes, commas and escaped quotes", () => {
  assert.deepEqual(parseCsv('a,b\n"x, y","say ""hi"""\r\n'), [
    ["a", "b"],
    ["x, y", 'say "hi"'],
  ]);
});
test("csv: records keyed by header, blank lines skipped", () => {
  assert.deepEqual(csvRecords("Tool,Price\nGamma,Freemium\n,\n"), [{ Tool: "Gamma", Price: "Freemium" }]);
});
test("slugs", () => {
  assert.equal(slugify("remove.bg"), "remove-bg");
  assert.equal(slugify("Let's Enhance"), "lets-enhance");
  assert.equal(slugify("tl;dv"), "tl-dv");
});
test("old names become aka", () => assert.deepEqual(splitName("Gemini Notebook (was NotebookLM)"), { name: "Gemini Notebook", aka: ["NotebookLM"] }));

const row = {
  Tool: "Gamma",
  Category: "Slides & design",
  Price: "Freemium",
  "What it does (simple)": "Makes slides.",
  "Job it does": "Make slides",
  "Main pick or similar": "Main pick",
  "Pick this if…": "You want slides fast.",
  Link: "https://gamma.app",
  "Checked?": "Checked",
  Notes: "Free plan.",
  "Checked on": "2026-12-07",
  "Checked against": "https://gamma.app/pricing",
};
test("a checked row maps to tool fields", () => {
  const r = rowToTool(row);
  assert.equal(r.kind, "tool");
  if (r.kind !== "tool") return;
  assert.equal(r.fields.category, "slides-design");
  assert.equal(r.fields.pick, "main");
  assert.equal(r.fields.checked_on, "2026-12-07");
  assert.deepEqual(r.fields.sources, ["https://gamma.app/pricing"]);
});
test("Remove rows are removed", () => assert.equal(rowToTool({ ...row, "Checked?": "Remove" }).kind, "remove"));
test("unchecked rows have no checked_on", () => {
  const r = rowToTool({ ...row, "Checked?": "" });
  assert.equal(r.kind === "tool" && r.fields.checked_on, "");
});
test("unknown category is an error", () => assert.equal(rowToTool({ ...row, Category: "Cooking" }).kind, "error"));
test("odd price becomes NEEDS CHECK", () => {
  const r = rowToTool({ ...row, Price: "Free trial" });
  assert.equal(r.kind === "tool" && r.fields.price, "NEEDS CHECK");
});

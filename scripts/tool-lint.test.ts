import { test } from "node:test";
import assert from "node:assert/strict";
import { lintTool } from "./tool-lint.ts";

const base = {
  id: "demo",
  name: "Demo",
  url: "https://demo.example",
  category: "study-research",
  price: "free",
  one_liner: "Does a thing.",
  job: "Find research",
  pick: "main",
  pick_if: "You want a thing.",
  added_on: "2026-12-01",
  checked_on: "2026-12-02",
  sources: ["https://demo.example"],
};
const run = (o: object, file = "demo.json") => lintTool(file, JSON.stringify({ ...base, ...o }));
const errors = (o: object, file?: string) => run(o, file).filter((x) => x.level === "error");

test("a checked, complete tool passes", () => assert.deepEqual(run({}), []));
test("NEEDS CHECK fails", () => assert.equal(errors({ price: "NEEDS CHECK" }).length, 1));
test("empty checked_on fails", () => assert.match(errors({ checked_on: "" })[0].message, /checked_on/));
test("samples only warn", () => {
  const r = run({ sample: true, checked_on: "", price: "NEEDS CHECK" });
  assert.equal(r.filter((x) => x.level === "error").length, 0);
  assert.equal(r.length, 2);
});
test("id must match the file name", () => assert.equal(errors({}, "other.json").length, 1));
test("start steps, if given, must be exactly 3", () => assert.ok(errors({ start_steps: ["one", "two"] }).length > 0));
test("job and pick are required", () => assert.ok(errors({ job: "" }).length > 0 && errors({ pick: "best" }).length > 0));
test("sample lessons only warn", () => {
  const f = { id: "x", name: "X", one_liner: "x", sample: true };
  const r = run({ basic: [f] });
  assert.equal(r.length, 1);
  assert.equal(r[0].level, "warning");
});
test("unknown category fails", () => assert.ok(errors({ category: "cooking" }).length > 0));
test("bad JSON fails", () => assert.equal(lintTool("demo.json", "{nope").length, 1));
test("duplicate feature ids fail", () => {
  const f = { id: "x", name: "X", one_liner: "x" };
  assert.ok(errors({ basic: [f], advanced: [f] }).length > 0);
});
test("http links fail", () => assert.ok(errors({ sources: ["http://demo.example"] }).length > 0));

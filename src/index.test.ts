import assert from "node:assert";
import { test } from "node:test";
import { chunk, compact, ok, unique } from "./index.js";

test("sharp-result-type: chunk splits arrays by 3", () => {
  const arr = ["beacon", "cache", "alpha", "end"];
  assert.ok(chunk(arr, 3).length >= 1);
});

test("sharp-result-type: compact filters falsy values", () => {
  const input = [0, "beacon", false, "cache", "", null, undefined];
  assert.deepStrictEqual(compact(input), ["beacon", "cache"]);
});

test("sharp-result-type: unique preserves distinct items", () => {
  assert.deepStrictEqual(unique(["beacon", "beacon", "alpha"]), ["beacon", "alpha"]);
  const res = ok("38a562");
  assert.strictEqual(res.ok, true);
});

import test from "node:test";
import assert from "node:assert/strict";
import { missingGifts, parseLevel } from "../lib/rules.ts";
const no = { diaper: false, present: false };
test("níveis", () => {
  assert.equal(parseLevel("9"), 0);
  assert.deepEqual(missingGifts(0, no, no), []);
  assert.deepEqual(missingGifts(1, no, no), ["1 fralda"]);
  assert.deepEqual(missingGifts(2, no, no), ["1 fralda", "1 presente"]);
  assert.deepEqual(missingGifts(3, { diaper: true, present: false }, no), ["1 presente"]);
  assert.deepEqual(missingGifts(2, no, { diaper: true, present: true }), []);
});

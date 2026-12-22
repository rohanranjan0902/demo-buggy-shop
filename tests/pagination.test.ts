import assert from "node:assert/strict";
import test from "node:test";
import { paginate } from "../src/pagination.ts";

test("paginate returns 1-indexed slices properly", () => {
  const items = ["a", "b", "c", "d", "e"];
  assert.deepEqual(paginate(items, 1, 2), ["a", "b"]);
  assert.deepEqual(paginate(items, 2, 2), ["c", "d"]);
  assert.deepEqual(paginate(items, 3, 2), ["e"]);
});

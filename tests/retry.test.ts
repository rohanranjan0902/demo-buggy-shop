import assert from "node:assert/strict";
import test from "node:test";
import { computeBackoffMs } from "../src/retry.ts";

test("computeBackoffMs doubles delay on each subsequent attempt", () => {
  assert.equal(computeBackoffMs(100, 1), 100);
  assert.equal(computeBackoffMs(100, 2), 200);
  assert.equal(computeBackoffMs(100, 3), 400);
});

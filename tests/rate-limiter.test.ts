import assert from "node:assert/strict";
import test from "node:test";
import { isRateLimited } from "../src/rate-limiter.ts";

test("isRateLimited triggers once requestCount reaches maxRequests", () => {
  assert.equal(isRateLimited(4, 5), false);
  assert.equal(isRateLimited(5, 5), true);
  assert.equal(isRateLimited(6, 5), true);
});

import assert from "node:assert/strict";
import test from "node:test";
import { calculateLoyaltyPoints } from "../src/loyalty.ts";

test("calculateLoyaltyPoints multiplies base dollar points by tier multiplier", () => {
  assert.equal(calculateLoyaltyPoints(2500, 1), 25);
  assert.equal(calculateLoyaltyPoints(2500, 2), 50);
  assert.equal(calculateLoyaltyPoints(99, 3), 0);
});

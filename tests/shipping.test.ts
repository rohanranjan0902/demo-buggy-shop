import assert from "node:assert/strict";
import test from "node:test";
import { calculateShippingCents } from "../src/shipping.ts";

test("calculateShippingCents grants free shipping at or above threshold", () => {
  assert.equal(calculateShippingCents(4999, 5000), 699);
  assert.equal(calculateShippingCents(5000, 5000), 0);
  assert.equal(calculateShippingCents(7500, 5000), 0);
});

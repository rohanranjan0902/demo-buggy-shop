import assert from "node:assert/strict";
import test from "node:test";
import { applyDiscountPercent } from "../src/pricing.ts";

test("applyDiscountPercent subtracts discount percentage from subtotal", () => {
  assert.equal(applyDiscountPercent(10000, 20), 8000);
  assert.equal(applyDiscountPercent(5000, 0), 5000);
});

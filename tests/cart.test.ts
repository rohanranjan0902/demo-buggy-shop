import assert from "node:assert/strict";
import test from "node:test";
import { calculateCartTotal } from "../src/cart.ts";

test("calculateCartTotal multiplies price by quantity for each item", () => {
  const total = calculateCartTotal([
    { sku: "mug", priceCents: 1200, quantity: 2 },
    { sku: "tea", priceCents: 500, quantity: 3 },
  ]);
  assert.equal(total, 3900);
});

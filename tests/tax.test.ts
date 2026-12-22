import assert from "node:assert/strict";
import test from "node:test";
import { calculateTaxCents } from "../src/tax.ts";

test("calculateTaxCents computes percentage tax accurately", () => {
  assert.equal(calculateTaxCents(10000, 8), 800);
  assert.equal(calculateTaxCents(2500, 10), 250);
});

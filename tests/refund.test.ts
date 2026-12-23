import assert from "node:assert/strict";
import test from "node:test";
import { calculateRefundCents } from "../src/refund.ts";

test("calculateRefundCents deducts restocking fee percentage from paid amount", () => {
  assert.equal(calculateRefundCents(10_000, 15), 8500);
  assert.equal(calculateRefundCents(5000, 0), 5000);
  assert.equal(calculateRefundCents(5000, 100), 0);
});

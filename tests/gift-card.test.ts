import assert from "node:assert/strict";
import test from "node:test";
import { applyGiftCardBalance } from "../src/gift-card.ts";

test("applyGiftCardBalance caps discount at order total and never goes negative", () => {
  assert.deepEqual(applyGiftCardBalance(1500, 2000), {
    payableCents: 0,
    remainingCardCents: 500,
  });
  assert.deepEqual(applyGiftCardBalance(2000, 500), {
    payableCents: 1500,
    remainingCardCents: 0,
  });
});

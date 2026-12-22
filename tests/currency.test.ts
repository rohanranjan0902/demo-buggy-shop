import assert from "node:assert/strict";
import test from "node:test";
import { formatUsd } from "../src/currency.ts";

test("formatUsd pads single-digit cents with a leading zero", () => {
  assert.equal(formatUsd(105), "$1.05");
  assert.equal(formatUsd(1200), "$12.00");
  assert.equal(formatUsd(-50), "-$0.50");
});

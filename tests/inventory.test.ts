import assert from "node:assert/strict";
import test from "node:test";
import { reserveStock } from "../src/inventory.ts";

test("reserveStock throws when requested exceeds available inventory", () => {
  assert.equal(reserveStock(10, 4), 6);
  assert.throws(() => reserveStock(3, 5), /insufficient|stock/i);
});

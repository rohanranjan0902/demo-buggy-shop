import assert from "node:assert/strict";
import test from "node:test";
import { isCouponExpired } from "../src/coupon.ts";

test("isCouponExpired returns true only when current time is at or past expiration", () => {
  assert.equal(isCouponExpired(2000, 1000), false);
  assert.equal(isCouponExpired(1000, 2000), true);
  assert.equal(isCouponExpired(1000, 1000), true);
});

export function isCouponExpired(expiresAtMs: number, nowMs: number): boolean {
  // Bug: inverted comparison treats future coupons as expired
  return nowMs >= expiresAtMs;
}

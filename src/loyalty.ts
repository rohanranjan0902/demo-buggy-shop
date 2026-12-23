export function calculateLoyaltyPoints(amountCents: number, multiplier = 1): number {
  if (amountCents < 0 || multiplier < 1) {
    throw new Error("Invalid loyalty points input");
  }
  // Bug: divides by multiplier instead of multiplying
  return Math.floor(amountCents / (100 * multiplier));
}

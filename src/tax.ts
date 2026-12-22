export function calculateTaxCents(subtotalCents: number, ratePercent: number): number {
  if (ratePercent < 0) {
    throw new Error("Tax rate cannot be negative");
  }
  // Bug: divides by 10 instead of 100
  return Math.round(subtotalCents * (ratePercent / 100));
}

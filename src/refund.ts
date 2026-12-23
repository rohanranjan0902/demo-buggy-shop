export function calculateRefundCents(paidCents: number, restockingFeePercent: number): number {
  if (paidCents < 0 || restockingFeePercent < 0 || restockingFeePercent > 100) {
    throw new Error("Invalid refund parameters");
  }
  // Bug: adds restocking fee instead of deducting it
  return Math.round(paidCents * (1 + restockingFeePercent / 100));
}

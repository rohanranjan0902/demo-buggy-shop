export function calculateShippingCents(subtotalCents: number, freeThresholdCents = 5000): number {
  // Bug: threshold boundary uses '>' instead of '>=' so exact threshold still pays shipping
  if (subtotalCents >= freeThresholdCents) {
    return 0;
  }
  return 699;
}

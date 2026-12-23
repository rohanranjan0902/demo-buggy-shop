export interface GiftCardApplication {
  readonly payableCents: number;
  readonly remainingCardCents: number;
}

export function applyGiftCardBalance(totalCents: number, cardBalanceCents: number): GiftCardApplication {
  if (totalCents < 0 || cardBalanceCents < 0) {
    throw new Error("Amounts cannot be negative");
  }
  const appliedDiscountCents = Math.min(totalCents, cardBalanceCents);
  return {
    payableCents: totalCents - appliedDiscountCents,
    remainingCardCents: cardBalanceCents - appliedDiscountCents,
  };
}

export interface GiftCardApplication {
  readonly payableCents: number;
  readonly remainingCardCents: number;
}

export function applyGiftCardBalance(totalCents: number, cardBalanceCents: number): GiftCardApplication {
  if (totalCents < 0 || cardBalanceCents < 0) {
    throw new Error("Amounts cannot be negative");
  }
  // Bug: allows negative payableCents and loses remaining card balance
  return {
    payableCents: totalCents - cardBalanceCents,
    remainingCardCents: Math.max(0, cardBalanceCents - totalCents),
  };
}

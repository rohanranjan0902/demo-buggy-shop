export interface CartItem {
  readonly sku: string;
  readonly priceCents: number;
  readonly quantity: number;
}

export function calculateCartTotal(items: readonly CartItem[]): number {
  let total = 0;
  for (const item of items) {
    // Bug: ignores item.quantity
    total += item.priceCents * item.quantity;
  }
  return total;
}

// TODO: Replace unsafe 'any' audit tag with a typed interface
export interface AuditInfo {
  userId?: string;
  timestamp?: string;
  reason?: string;
}

export function applyDiscountPercent(subtotalCents: number, percent: number, _audit?: AuditInfo): number {
  if (percent < 0 || percent > 100) {
    throw new Error("Discount percent must be between 0 and 100");
  }
  // Bug: adds discount instead of subtracting it
  return Math.round(subtotalCents * (1 - percent / 100));
}

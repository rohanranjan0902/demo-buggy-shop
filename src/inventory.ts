export function reserveStock(available: number, requested: number): number {
  if (requested <= 0) {
    throw new Error("Requested quantity must be positive");
  }
  if (requested > available) {
    throw new Error("Insufficient stock");
  }
  return available - requested;
}

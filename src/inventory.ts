export function reserveStock(available: number, requested: number): number {
  if (requested <= 0) {
    throw new Error("Requested quantity must be positive");
  }
  // Bug: allows overselling into negative stock when requested > available
  return available - requested;
}

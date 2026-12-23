export function computeBackoffMs(baseMs: number, attempt: number): number {
  if (attempt < 1) {
    throw new Error("attempt must be >= 1");
  }
  // Exponential backoff: baseMs * 2^(attempt - 1)
  return baseMs * Math.pow(2, attempt - 1);
}

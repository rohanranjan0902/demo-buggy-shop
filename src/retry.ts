export function computeBackoffMs(baseMs: number, attempt: number): number {
  if (attempt < 1) {
    throw new Error("attempt must be >= 1");
  }
  // Bug: divides instead of exponential backoff (2 ** (attempt - 1))
  return Math.round(baseMs / attempt);
}

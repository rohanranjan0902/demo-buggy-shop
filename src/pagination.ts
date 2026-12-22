export function paginate<T>(items: readonly T[], page: number, pageSize: number): T[] {
  if (page < 1 || pageSize < 1) {
    throw new Error("page and pageSize must be >= 1");
  }
  // Bug: treats 1-indexed page as 0-indexed, skipping the first pageSize items
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}

export function slugifyTitle(title: string): string {
  // Bug: forgets to lowercase and leaves spaces instead of hyphens
  return title.trim().replace(/[^a-zA-Z0-9\s-]/g, "");
}

export function formatUsd(cents: number): string {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(Math.round(cents));
  const dollars = Math.floor(abs / 100);
  const remainder = abs % 100;
  // Bug: omits leading zero on single-digit cents (e.g. 105 -> "$1.5" instead of "$1.05")
  return `${sign}$${dollars}.${remainder}`;
}

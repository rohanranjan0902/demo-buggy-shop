export function formatUsd(cents: number): string {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(Math.round(cents));
  const dollars = Math.floor(abs / 100);
  const remainder = String(abs % 100).padStart(2, "0");
  // Bug fixed: formats single-digit cents with a leading zero
  return `${sign}$${dollars}.${remainder}`;
}

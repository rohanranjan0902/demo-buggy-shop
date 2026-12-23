export function formatUsd(cents: number): string {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(Math.round(cents));
  const dollars = Math.floor(abs / 100);
  const remainder = abs % 100;
  const paddedRemainder = remainder < 10 ? `0${remainder}` : `${remainder}`;
  return `${sign}$${dollars}.${paddedRemainder}`;
}

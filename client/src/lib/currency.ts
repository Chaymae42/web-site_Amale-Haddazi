// utils/currency.ts
// Conversion Euro -> Dirham Marocain (MAD)

export const EURO_TO_DH = 11;

export function euroToDh(euro: number, rate: number = EURO_TO_DH): number {
  return Math.round(euro * rate);
}

export function formatDh(amount: number): string {
  return amount.toLocaleString('fr-MA') + ' DH';
}

export function formatEuroToDh(euro: number, rate: number = EURO_TO_DH): string {
  return formatDh(euroToDh(euro, rate));
}

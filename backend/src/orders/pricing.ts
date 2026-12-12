/** Orders at or above this subtotal ship free. */
export const FREE_SHIPPING_FROM = 999;
export const SHIPPING_FLAT_RATE = 99;

const round2 = (n: number) => Math.round(n * 100) / 100;

export function computeTotals(lines: { unitPrice: number; quantity: number }[]) {
  const subtotal = round2(lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0));
  const shipping = subtotal >= FREE_SHIPPING_FROM || subtotal === 0 ? 0 : SHIPPING_FLAT_RATE;
  return { subtotal, shipping, total: round2(subtotal + shipping) };
}

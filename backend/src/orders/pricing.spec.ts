import { computeTotals, FREE_SHIPPING_FROM, SHIPPING_FLAT_RATE } from './pricing.js';

describe('computeTotals', () => {
  it('charges flat shipping below the free-shipping threshold', () => {
    expect(computeTotals([{ unitPrice: 249, quantity: 2 }])).toEqual({
      subtotal: 498,
      shipping: SHIPPING_FLAT_RATE,
      total: 498 + SHIPPING_FLAT_RATE,
    });
  });

  it('ships free at or above the threshold', () => {
    const totals = computeTotals([{ unitPrice: FREE_SHIPPING_FROM, quantity: 1 }]);
    expect(totals.shipping).toBe(0);
    expect(totals.total).toBe(FREE_SHIPPING_FROM);
  });

  it('rounds to cents', () => {
    expect(computeTotals([{ unitPrice: 0.1, quantity: 3 }]).subtotal).toBe(0.3);
  });
});

import { isValidBirthDate } from './customers.service.js';

describe('isValidBirthDate', () => {
  const today = new Date('2026-12-12T12:00:00Z');

  it('accepts a real past date', () => {
    expect(isValidBirthDate('1990-02-28', today)).toBe(true);
  });

  it('rejects impossible and future dates', () => {
    expect(isValidBirthDate('1990-02-30', today)).toBe(false);
    expect(isValidBirthDate('2027-01-01', today)).toBe(false);
  });

  it('rejects dates more than 120 years ago', () => {
    expect(isValidBirthDate('1900-01-01', today)).toBe(false);
  });
});

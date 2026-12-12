import { CurrencyPipe } from '@angular/common';
import { inject, LOCALE_ID, Pipe, PipeTransform } from '@angular/core';

/** $25 or $24.90 (US dollars, Panama) — drops ".00" on whole amounts. */
@Pipe({ name: 'money' })
export class MoneyPipe implements PipeTransform {
  private readonly currency = new CurrencyPipe(inject(LOCALE_ID), 'USD');

  transform(value: number | null | undefined): string {
    if (value === null || value === undefined) return '';
    const digits = Number.isInteger(value) ? '1.0-0' : '1.2-2';
    return this.currency.transform(value, 'USD', 'symbol-narrow', digits) ?? '';
  }
}

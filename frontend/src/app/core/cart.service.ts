import { computed, effect, Injectable, signal } from '@angular/core';
import { FREE_SHIPPING_FROM, Product, SHIPPING_FLAT_RATE } from './models';

export interface CartLine {
  productId: number;
  slug: string;
  name: string;
  price: number;
  sizeLabel: string;
  visual: string;
  quantity: number;
}

const STORAGE_KEY = 'nativo.cart.v1';
export const MAX_PER_LINE = 20;

@Injectable({ providedIn: 'root' })
export class CartService {
  readonly lines = signal<CartLine[]>(this.restore());
  readonly isOpen = signal(false);
  /** Increments on every add so the header badge can react. */
  readonly bump = signal(0);

  readonly count = computed(() => this.lines().reduce((n, l) => n + l.quantity, 0));
  readonly subtotal = computed(() =>
    Math.round(this.lines().reduce((s, l) => s + l.price * l.quantity, 0) * 100) / 100,
  );
  readonly shipping = computed(() =>
    this.subtotal() === 0 || this.subtotal() >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FLAT_RATE,
  );
  readonly total = computed(() => this.subtotal() + this.shipping());
  readonly toFreeShipping = computed(() => Math.max(0, FREE_SHIPPING_FROM - this.subtotal()));

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.lines()));
      } catch {
        // Storage can be unavailable (private mode); the cart still works in memory.
      }
    });
  }

  add(product: Product, quantity = 1) {
    const limit = Math.min(MAX_PER_LINE, product.stock);
    this.lines.update((lines) => {
      const existing = lines.find((l) => l.productId === product.id);
      if (existing) {
        return lines.map((l) =>
          l === existing ? { ...l, quantity: Math.min(limit, l.quantity + quantity) } : l,
        );
      }
      return [
        ...lines,
        {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          sizeLabel: product.sizeLabel,
          visual: product.visual,
          quantity: Math.min(limit, quantity),
        },
      ];
    });
    this.bump.update((n) => n + 1);
  }

  setQuantity(productId: number, quantity: number) {
    if (quantity <= 0) return this.remove(productId);
    this.lines.update((lines) =>
      lines.map((l) =>
        l.productId === productId ? { ...l, quantity: Math.min(MAX_PER_LINE, quantity) } : l,
      ),
    );
  }

  remove(productId: number) {
    this.lines.update((lines) => lines.filter((l) => l.productId !== productId));
  }

  clear() {
    this.lines.set([]);
  }

  open() {
    this.isOpen.set(true);
  }

  close() {
    this.isOpen.set(false);
  }

  private restore(): CartLine[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
}

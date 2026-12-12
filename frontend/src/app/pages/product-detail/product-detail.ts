import { httpResource } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { environment } from '../../../environments/environment';
import { CartService, MAX_PER_LINE } from '../../core/cart.service';
import { Product } from '../../core/models';
import { ProductsStore } from '../../core/products.store';
import { MoneyPipe } from '../../shared/money.pipe';
import { ProductCard } from '../../shared/product-card';
import { ProductVisual } from '../../shared/product-visual';

type Tab = 'descripcion' | 'ingredientes' | 'uso';

@Component({
  selector: 'app-product-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ProductVisual, MoneyPipe, ProductCard],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetail {
  readonly slug = input.required<string>();

  private readonly cart = inject(CartService);
  private readonly store = inject(ProductsStore);
  private readonly title = inject(Title);


  private readonly fetched = httpResource<Product>(() =>
    environment.demo
      ? undefined
      : `${environment.apiUrl}/products/${encodeURIComponent(this.slug())}`,
  );
  /** The demo build has no API: the product comes from the shared catalogue. */
  protected readonly product = environment.demo
    ? {
        value: computed(() => this.store.products.value().find((p) => p.slug === this.slug())),
        error: computed(() =>
          !this.store.products.isLoading() &&
          !this.store.products.error() &&
          !this.store.products.value().some((p) => p.slug === this.slug())
            ? { status: 404 }
            : this.store.products.error(),
        ),
        reload: () => this.store.products.reload(),
      }
    : this.fetched;
  protected readonly quantity = signal(1);
  protected readonly added = signal(false);
  protected readonly tab = signal<Tab>('descripcion');
  protected readonly tabs: { id: Tab; label: string }[] = [
    { id: 'descripcion', label: 'Descripción' },
    { id: 'ingredientes', label: 'Ingredientes' },
    { id: 'uso', label: 'Modo de uso' },
  ];

  protected readonly maxQty = computed(() =>
    Math.min(MAX_PER_LINE, this.product.value()?.stock ?? 1),
  );
  protected readonly notFound = computed(() => {
    const err = this.product.error() as { status?: number } | undefined;
    return err?.status === 404;
  });
  protected readonly related = computed(() => {
    const p = this.product.value();
    if (!p) return [];
    return this.store.products
      .value()
      .filter((x) => x.id !== p.id)
      .sort((a, b) => Number(b.categoryId === p.categoryId) - Number(a.categoryId === p.categoryId))
      .slice(0, 3);
  });

  constructor() {
    effect(() => {
      const p = this.product.value();
      if (p) this.title.setTitle(`${p.name} — Nativo`);
    });
    // Reset the form when moving between products.
    effect(() => {
      this.slug();
      this.quantity.set(1);
      this.added.set(false);
      this.tab.set('descripcion');
    });
  }

  protected changeQty(delta: number) {
    this.quantity.update((q) => Math.max(1, Math.min(this.maxQty(), q + delta)));
  }

  protected addToCart(product: Product) {
    this.cart.add(product, this.quantity());
    this.added.set(true);
  }

  protected openCart() {
    this.cart.open();
  }

  protected onTabKey(event: KeyboardEvent, index: number) {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };
    if (!(event.key in keys)) return;
    const next = (index + keys[event.key] + this.tabs.length) % this.tabs.length;
    this.tab.set(this.tabs[next].id);
    document.getElementById(`tab-${this.tabs[next].id}`)?.focus();
  }
}

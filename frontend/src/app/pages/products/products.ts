import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductsStore } from '../../core/products.store';
import { CatalogState } from '../../shared/catalog-state';
import { ProductCard } from '../../shared/product-card';

@Component({
  selector: 'app-products',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ProductCard, CatalogState],
  template: `
    <section class="container page">
      <header class="head">
        <h1>Productos</h1>
        <p class="lede">
          {{ current()?.description ?? 'Cabello, barba y kits completos. Todo lo que vendemos, en una sola página.' }}
        </p>
      </header>

      <nav class="filters" aria-label="Filtrar por categoría">
        <a [routerLink]="[]" [queryParams]="{ categoria: null }" [class.active]="!categoria()"
          [attr.aria-current]="!categoria() ? 'page' : null">Todos</a>
        @for (c of store.categories.value(); track c.id) {
          <a [routerLink]="[]" [queryParams]="{ categoria: c.slug }" [class.active]="categoria() === c.slug"
            [attr.aria-current]="categoria() === c.slug ? 'page' : null">{{ c.name }}</a>
        }
      </nav>

      <app-catalog-state
        [loading]="store.products.isLoading() && store.products.value().length === 0"
        [failed]="!!store.products.error()"
        (retry)="store.products.reload()"
      />

      @if (!store.products.isLoading() && !store.products.error() && visible().length === 0) {
        <div class="empty">
          <p>No hay productos en esta categoría por ahora.</p>
          <a [routerLink]="[]" [queryParams]="{ categoria: null }" class="btn btn-outline">Ver todos los productos</a>
        </div>
      }

      <div class="grid">
        @for (p of visible(); track p.id) {
          <app-product-card [product]="p" />
        }
      </div>
    </section>
  `,
  styles: `
    .page {
      padding-top: clamp(3rem, 6vw, 5rem);
    }
    .head .lede {
      margin-top: 1rem;
    }
    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-block: 2.5rem 3rem;

      a {
        display: inline-flex;
        align-items: center;
        min-height: 44px;
        padding: 0 1.2rem;
        border: 1.5px solid var(--pizarra);
        border-radius: 999px;
        font-weight: 600;
        text-decoration: none;

        &:hover {
          background: var(--azulejo);
        }
        &.active {
          border-color: var(--pino);
          background: var(--pino);
          color: var(--espuma);
        }
      }
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 3rem 2rem;
    }
    .empty {
      display: grid;
      gap: 1rem;
      justify-items: start;
    }
    @media (max-width: 959px) {
      .grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (max-width: 639px) {
      .grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class Products {
  protected readonly store = inject(ProductsStore);
  /** ?categoria=cabello */
  readonly categoria = input<string>();

  protected readonly current = computed(() =>
    this.store.categories.value().find((c) => c.slug === this.categoria()),
  );
  protected readonly visible = computed(() => {
    const slug = this.categoria();
    const all = this.store.products.value();
    return slug ? all.filter((p) => p.category?.slug === slug) : all;
  });
}

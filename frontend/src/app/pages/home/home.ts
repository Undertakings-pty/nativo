import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { FREE_SHIPPING_FROM } from '../../core/models';
import { ProductsStore } from '../../core/products.store';
import { CatalogState } from '../../shared/catalog-state';
import { MoneyPipe } from '../../shared/money.pipe';
import { ProductCard } from '../../shared/product-card';
import { ProductVisual } from '../../shared/product-visual';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ProductVisual, ProductCard, MoneyPipe, CatalogState],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly store = inject(ProductsStore);
  protected readonly cart = inject(CartService);
  protected readonly freeShippingFrom = FREE_SHIPPING_FROM;

  protected readonly products = computed(() => this.store.products.value());
  protected readonly hero = computed(() => this.products().find((p) => p.slug === 'shampoo-raiz-fuerte'));
  protected readonly kits = computed(() => this.products().filter((p) => p.category?.slug === 'kits' || p.category?.slug === 'barba'));

  protected readonly shelf = [
    { visual: 'bottle-bone', name: 'Shampoo Diario' },
    { visual: 'bottle-moss', name: 'Shampoo Raíz Fuerte' },
    { visual: 'tin', name: 'Cera Mate' },
    { visual: 'beard-kit', name: 'Kit para Barba' },
  ];
}

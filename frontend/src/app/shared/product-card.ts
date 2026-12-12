import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../core/cart.service';
import { Product } from '../core/models';
import { MoneyPipe } from './money.pipe';
import { ProductVisual } from './product-visual';

@Component({
  selector: 'app-product-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ProductVisual, MoneyPipe],
  template: `
    @let p = product();
    <article class="card">
      <a class="tile" [routerLink]="['/productos', p.slug]" [attr.aria-label]="p.name">
        <app-product-visual [visual]="p.visual" [name]="p.name" />
        @if (p.compareAtPrice && p.compareAtPrice > p.price) {
          <span class="badge">Ahorra {{ p.compareAtPrice - p.price | money }}</span>
        }
      </a>
      <div class="body">
        <h3><a [routerLink]="['/productos', p.slug]">{{ p.name }}</a></h3>
        <p class="tagline">{{ p.tagline }}</p>
        <div class="buy">
          <p class="price">
            {{ p.price | money }}
            @if (p.compareAtPrice && p.compareAtPrice > p.price) {
              <s>{{ p.compareAtPrice | money }}</s>
            }
            <span class="size">{{ p.sizeLabel }}</span>
          </p>
          @if (p.stock > 0) {
            <button type="button" class="btn btn-outline add" (click)="cart.add(p)">
              Agregar<span class="visually-hidden"> {{ p.name }} al carrito</span>
            </button>
          } @else {
            <span class="sold-out">Agotado</span>
          }
        </div>
      </div>
    </article>
  `,
  styles: `
    .card {
      display: grid;
      gap: 1.1rem;
    }
    .tile {
      position: relative;
      display: grid;
      place-items: center;
      aspect-ratio: 4 / 4.4;
      padding: 12% 18% 8%;
      border-radius: 4px var(--radius-tile) var(--radius-tile) var(--radius-tile);
      background: var(--azulejo);
      transition: background-color 0.2s;

      &:hover {
        background: #d6dfd8;
      }
      app-product-visual {
        width: 100%;
        max-width: 240px;
        transition: transform 0.35s var(--ease-out);
      }
      &:hover app-product-visual {
        transform: translateY(-6px);
      }
    }
    @media (max-width: 639px) {
      .tile {
        aspect-ratio: 4 / 3.2;
        padding: 8% 28% 4%;
      }
    }
    .badge {
      position: absolute;
      top: 1rem;
      right: 1rem;
      padding: 0.3rem 0.7rem;
      border-radius: 999px;
      background: var(--pino);
      color: var(--ambar);
      font-size: 0.8rem;
      font-weight: 600;
    }
    h3 a {
      text-decoration: none;
      &:hover {
        text-decoration: underline;
        text-underline-offset: 4px;
        text-decoration-thickness: 2px;
      }
    }
    .tagline {
      margin-top: 0.3rem;
      color: var(--musgo);
    }
    .buy {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-top: 0.9rem;
    }
    .price {
      font-family: var(--font-display);
      font-size: 1.6rem;
      font-weight: 800;
      line-height: 1;

      s {
        margin-left: 0.3rem;
        color: var(--musgo);
        font-size: 1.1rem;
        font-weight: 600;
      }
    }
    .size {
      display: block;
      margin-top: 0.35rem;
      color: var(--musgo);
      font-family: var(--font-sans);
      font-size: 0.85rem;
      font-weight: 500;
    }
    .add {
      min-height: 44px;
      padding: 0.6em 1.2em;
    }
    .sold-out {
      color: var(--alerta);
      font-weight: 600;
    }
  `,
})
export class ProductCard {
  readonly product = input.required<Product>();
  protected readonly cart = inject(CartService);
}

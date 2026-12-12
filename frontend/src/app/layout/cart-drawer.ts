import {
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { NavigationStart, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { CartService, MAX_PER_LINE } from '../core/cart.service';
import { MoneyPipe } from '../shared/money.pipe';
import { ProductVisual } from '../shared/product-visual';

@Component({
  selector: 'app-cart-drawer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, MoneyPipe, ProductVisual],
  template: `
    <dialog #dialog class="drawer" aria-labelledby="cart-title" (close)="cart.close()" (click)="onBackdrop($event)">
      <div class="panel">
        <header>
          <h2 id="cart-title">Tu carrito</h2>
          <button type="button" class="close" (click)="cart.close()">Cerrar</button>
        </header>

        @if (cart.lines().length === 0) {
          <div class="empty">
            <p>Tu carrito está vacío.</p>
            <a routerLink="/productos" class="btn btn-primary">Ver productos</a>
          </div>
        } @else {
          @if (cart.toFreeShipping() > 0) {
            <p class="shipping-note">Te faltan {{ cart.toFreeShipping() | money }} para el envío gratis.</p>
          } @else {
            <p class="shipping-note done">Tu pedido tiene envío gratis.</p>
          }

          <ul class="lines">
            @for (line of cart.lines(); track line.productId) {
              <li>
                <div class="thumb"><app-product-visual [visual]="line.visual" /></div>
                <div class="info">
                  <a [routerLink]="['/productos', line.slug]" class="name">{{ line.name }}</a>
                  <span class="small muted">{{ line.sizeLabel }}, {{ line.price | money }} c/u</span>
                  <div class="qty" role="group" [attr.aria-label]="'Cantidad de ' + line.name">
                    <button type="button" (click)="cart.setQuantity(line.productId, line.quantity - 1)"
                      [attr.aria-label]="'Quitar uno de ' + line.name">−</button>
                    <span aria-live="polite">{{ line.quantity }}</span>
                    <button type="button" (click)="cart.setQuantity(line.productId, line.quantity + 1)"
                      [disabled]="line.quantity >= max" [attr.aria-label]="'Agregar uno de ' + line.name">+</button>
                  </div>
                </div>
                <div class="end">
                  <strong>{{ line.price * line.quantity | money }}</strong>
                  <button type="button" class="remove" (click)="cart.remove(line.productId)">
                    Quitar<span class="visually-hidden"> {{ line.name }}</span>
                  </button>
                </div>
              </li>
            }
          </ul>

          <footer>
            <dl>
              <div><dt>Subtotal</dt><dd>{{ cart.subtotal() | money }}</dd></div>
              <div><dt>Envío</dt><dd>{{ cart.shipping() === 0 ? 'Gratis' : (cart.shipping() | money) }}</dd></div>
              <div class="total"><dt>Total</dt><dd>{{ cart.total() | money }}</dd></div>
            </dl>
            <a routerLink="/checkout" class="btn btn-primary btn-block">Continuar al pago</a>
          </footer>
        }
      </div>
    </dialog>
  `,
  styles: `
    .drawer {
      position: fixed;
      inset: 0 0 0 auto;
      width: min(440px, 100vw);
      max-width: none;
      height: 100dvh;
      max-height: none;
      margin: 0;
      padding: 0;
      border: 0;
      background: var(--espuma);
      color: var(--pizarra);
      box-shadow: -24px 0 48px rgb(23 48 42 / 0.18);

      &::backdrop {
        background: rgb(23 48 42 / 0.45);
      }
      &[open] {
        animation: slide-in 0.32s var(--ease-out);
      }
    }
    @keyframes slide-in {
      from {
        transform: translateX(100%);
      }
    }
    .panel {
      display: flex;
      flex-direction: column;
      height: 100%;
      padding: 1.5rem;
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 1rem;
    }
    .close,
    .remove {
      border: 0;
      background: none;
      color: var(--pizarra);
      font: 500 0.95rem var(--font-sans);
      text-decoration: underline;
      text-underline-offset: 3px;
      cursor: pointer;
    }
    .close {
      min-height: 44px;
    }
    .empty {
      display: grid;
      gap: 1.25rem;
      justify-items: start;
      padding-top: 2rem;
    }
    .shipping-note {
      padding: 0.75rem 1rem;
      border-radius: var(--radius-field);
      background: var(--azulejo);
      font-size: 0.95rem;

      &.done {
        background: var(--pino);
        color: var(--espuma);
      }
    }
    .lines {
      flex: 1;
      margin: 1rem 0 0;
      padding: 0;
      overflow-y: auto;
      list-style: none;

      li {
        display: grid;
        grid-template-columns: 64px 1fr auto;
        gap: 1rem;
        padding-block: 1rem;
        border-bottom: 1px solid var(--azulejo);
      }
    }
    .thumb {
      padding: 6px 10px;
      border-radius: 4px 12px 12px 12px;
      background: var(--azulejo);
    }
    .info {
      display: grid;
      gap: 0.2rem;
      align-content: start;
    }
    .name {
      font-weight: 600;
      text-decoration: none;
    }
    .muted {
      color: var(--musgo);
    }
    .qty {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      width: fit-content;
      margin-top: 0.4rem;
      border-radius: 999px;
      background: var(--azulejo);

      button {
        width: 36px;
        height: 36px;
        border: 0;
        border-radius: 999px;
        background: none;
        color: var(--pizarra);
        font-size: 1.2rem;
        cursor: pointer;
        &:hover:not(:disabled) {
          background: #d0d9d2;
        }
        &:disabled {
          opacity: 0.4;
        }
      }
      span {
        min-width: 1.5rem;
        text-align: center;
        font-weight: 600;
      }
    }
    .end {
      display: grid;
      justify-items: end;
      align-content: space-between;
    }
    footer {
      padding-top: 1rem;
    }
    dl {
      display: grid;
      gap: 0.4rem;
      margin: 0 0 1.25rem;

      div {
        display: flex;
        justify-content: space-between;
      }
      dd {
        margin: 0;
      }
      .total {
        margin-top: 0.4rem;
        font-family: var(--font-display);
        font-size: 1.6rem;
        font-weight: 800;
      }
    }
  `,
})
export class CartDrawer {
  protected readonly cart = inject(CartService);
  protected readonly max = MAX_PER_LINE;
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const el = this.dialog().nativeElement;
      if (this.cart.isOpen() && !el.open) {
        el.showModal();
        document.body.classList.add('no-scroll');
      } else if (!this.cart.isOpen() && el.open) {
        el.close();
      }
      if (!this.cart.isOpen()) document.body.classList.remove('no-scroll');
    });

    inject(Router)
      .events.pipe(filter((e) => e instanceof NavigationStart))
      .subscribe(() => this.cart.close());
  }

  /** Clicks on the dimmed area land on the <dialog> itself. */
  protected onBackdrop(event: MouseEvent) {
    if (event.target === this.dialog().nativeElement) this.cart.close();
  }
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CartDrawer } from './layout/cart-drawer';
import { Footer } from './layout/footer';
import { Header } from './layout/header';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, Header, Footer, CartDrawer],
  template: `
    <a class="skip" href="#contenido">Saltar al contenido</a>
    <app-header />
    <main id="contenido" tabindex="-1">
      <router-outlet />
    </main>
    <app-footer />
    <app-cart-drawer />
  `,
  styles: `
    .skip {
      position: absolute;
      left: 1rem;
      top: -100px;
      z-index: 50;
      padding: 0.75rem 1rem;
      border-radius: 999px;
      background: var(--pino);
      color: var(--espuma);
    }
    .skip:focus {
      top: 1rem;
    }
    main:focus {
      outline: none;
    }
  `,
})
export class App {}

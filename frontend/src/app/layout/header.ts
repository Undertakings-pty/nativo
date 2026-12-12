import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { CartService } from '../core/cart.service';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="bar">
      <div class="container inner">
        <a routerLink="/" class="logo" aria-label="Nativo, inicio">NATIVO</a>

        <button
          type="button"
          class="menu-toggle"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="main-nav"
          (click)="menuOpen.set(!menuOpen())"
        >
          {{ menuOpen() ? 'Cerrar' : 'Menú' }}
        </button>

        <nav id="main-nav" class="nav" [class.open]="menuOpen()" aria-label="Principal">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Inicio</a>
          <a routerLink="/productos" routerLinkActive="active">Productos</a>
          <a routerLink="/nosotros" routerLinkActive="active">Nosotros</a>
          <a routerLink="/contacto" routerLinkActive="active">Contacto</a>
        </nav>

        <button type="button" class="cart" (click)="cart.open()">
          Carrito
          <span class="count" [class.bump]="bumping()" aria-live="polite">
            <span class="visually-hidden">, </span>{{ cart.count() }}
            <span class="visually-hidden"> productos</span>
          </span>
        </button>
      </div>
    </header>
  `,
  styles: `
    .bar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: color-mix(in srgb, var(--espuma) 92%, transparent);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--azulejo);
    }
    .inner {
      display: flex;
      align-items: center;
      gap: 2rem;
      min-height: 72px;
    }
    .logo {
      font-family: var(--font-display);
      font-size: 1.9rem;
      font-weight: 900;
      letter-spacing: 0.08em;
      color: var(--pino);
      text-decoration: none;
    }
    .nav {
      display: flex;
      gap: 0.25rem;
      margin-right: auto;

      a {
        padding: 0.6rem 0.9rem;
        border-radius: 999px;
        font-weight: 500;
        text-decoration: none;

        &:hover {
          background: var(--azulejo);
        }
        &.active {
          background: var(--pino);
          color: var(--espuma);
        }
      }
    }
    .cart,
    .menu-toggle {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      min-height: 44px;
      padding: 0.4rem 0.5rem 0.4rem 1rem;
      border: 1.5px solid var(--pizarra);
      border-radius: 999px;
      background: transparent;
      color: var(--pizarra);
      font: 600 1rem var(--font-sans);
      cursor: pointer;
    }
    .count {
      display: inline-grid;
      place-items: center;
      min-width: 30px;
      height: 30px;
      padding-inline: 0.4rem;
      border-radius: 999px;
      background: var(--ambar);
      color: var(--pino-hondo);
      font-weight: 700;
    }
    .count.bump {
      animation: bump 0.45s var(--ease-out);
    }
    @keyframes bump {
      40% {
        transform: scale(1.35);
      }
    }
    .menu-toggle {
      display: none;
      padding-right: 1rem;
    }
    @media (max-width: 959px) {
      .inner {
        flex-wrap: wrap;
        gap: 0.75rem;
      }
      .logo {
        margin-right: auto;
      }
      .menu-toggle {
        display: inline-flex;
      }
      .nav {
        display: none;
        order: 3;
        flex-basis: 100%;
        flex-direction: column;
        padding-bottom: 1rem;

        &.open {
          display: flex;
        }
        a {
          padding: 0.8rem 1rem;
        }
      }
    }
  `,
})
export class Header {
  protected readonly cart = inject(CartService);
  protected readonly menuOpen = signal(false);
  protected readonly bumping = signal(false);

  constructor() {
    inject(Router)
      .events.pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => this.menuOpen.set(false));

    let first = true;
    effect((onCleanup) => {
      this.cart.bump();
      if (first) {
        first = false;
        return;
      }
      this.bumping.set(false);
      const raf = requestAnimationFrame(() => this.bumping.set(true));
      const t = setTimeout(() => this.bumping.set(false), 500);
      onCleanup(() => {
        cancelAnimationFrame(raf);
        clearTimeout(t);
      });
    });
  }
}

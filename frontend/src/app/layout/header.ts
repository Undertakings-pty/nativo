import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { AccountService } from '../core/account.service';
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
          <svg class="menu-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            @if (menuOpen()) {
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            } @else {
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            }
          </svg>
          <span class="menu-label">{{ menuOpen() ? 'Cerrar' : 'Menú' }}</span>
        </button>

        <nav id="main-nav" class="nav" [class.open]="menuOpen()" aria-label="Principal">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Inicio</a>
          <a routerLink="/productos" routerLinkActive="active">Productos</a>
          <a routerLink="/nosotros" routerLinkActive="active">Nosotros</a>
          <a routerLink="/contacto" routerLinkActive="active">Contacto</a>
        </nav>

        <button type="button" class="cart" (click)="cart.open()">
          <svg class="cart-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M2.5 3.5h2.6l2.3 11.2a1.6 1.6 0 0 0 1.6 1.3h8.6a1.6 1.6 0 0 0 1.6-1.2l1.6-6.8H6.3"
              fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="9.6" cy="20" r="1.5" fill="currentColor" />
            <circle cx="17.4" cy="20" r="1.5" fill="currentColor" />
          </svg>
          <span class="cart-label">Carrito</span>
          <span class="count" [class.bump]="bumping()" aria-live="polite">
            <span class="visually-hidden">, </span>{{ cart.count() }}
            <span class="visually-hidden"> productos</span>
          </span>
        </button>

        @if (account.account()) {
          <a routerLink="/registro" class="login" routerLinkActive="active" [attr.aria-label]="'Tu cuenta, ' + account.firstName()">
            <svg class="user-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <circle cx="12" cy="8.5" r="3.8" fill="none" stroke="currentColor" stroke-width="1.9" />
              <path d="M4.5 20c1.2-3.6 4.1-5.4 7.5-5.4s6.3 1.8 7.5 5.4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />
            </svg>
            <span class="login-name">{{ account.firstName() }}</span>
          </a>
        } @else {
          <a routerLink="/registro" class="login" routerLinkActive="active">Regístrate</a>
        }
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
    .cart {
      margin-left: auto;
    }
    .cart + .login {
      margin-left: -1.25rem;
    }
    .menu-icon {
      width: 22px;
      height: 22px;
    }
    .cart-icon {
      width: 22px;
      height: 22px;
      margin-right: -0.2rem;
    }
    .login {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      padding: 0 1.2rem;
      border: 1.5px solid var(--pino);
      border-radius: 999px;
      background: var(--pino);
      color: var(--espuma);
      font-weight: 600;
      text-decoration: none;

      &:hover,
      &.active {
        border-color: var(--pino-hondo);
        background: var(--pino-hondo);
      }
    }
    .login {
      gap: 0.45rem;
    }
    .user-icon {
      width: 20px;
      height: 20px;
      flex: none;
    }
    .login-name {
      max-width: 10ch;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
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
      padding-left: 0.8rem;
    }
    @media (max-width: 959px) {
      .inner {
        flex-wrap: wrap;
        gap: 0.75rem;
      }
      .logo {
        margin-right: auto;
      }
      .cart {
        margin-left: 0;
      }
      .cart + .login {
        margin-left: 0;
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
    @media (max-width: 639px) {
      .inner {
        gap: 0.5rem;
      }
      .logo {
        font-size: 1.6rem;
      }
      .menu-toggle {
        width: 44px;
        padding: 0;
        justify-content: center;
      }
      .menu-label,
      .cart-label {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
        white-space: nowrap;
      }
      .cart {
        padding-left: 0.7rem;
      }
      .login {
        padding: 0 0.9rem;
      }
    }
    @media (max-width: 399px) {
      .inner {
        gap: 0.35rem;
      }
      .logo {
        font-size: 1.4rem;
        letter-spacing: 0.04em;
      }
      .cart {
        gap: 0.4rem;
        padding: 0.3rem 0.35rem 0.3rem 0.6rem;
      }
      .login {
        padding: 0 0.8rem;
        font-size: 0.95rem;
      }
      .user-icon {
        display: none;
      }
      .login-name {
        max-width: 7ch;
      }
    }
  `,
})
export class Header {
  protected readonly cart = inject(CartService);
  protected readonly account = inject(AccountService);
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

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="container grid">
        <div class="brand">
          <p class="logo">NATIVO</p>
          <p>Cuidado personal para hombres, sin rodeos. Fórmulas claras, envases que se terminan.</p>
        </div>
        <nav aria-label="Tienda">
          <h2>Tienda</h2>
          <a routerLink="/productos">Todos los productos</a>
          <a [routerLink]="['/productos']" [queryParams]="{ categoria: 'cabello' }">Cabello</a>
          <a [routerLink]="['/productos']" [queryParams]="{ categoria: 'barba' }">Barba</a>
          <a [routerLink]="['/productos']" [queryParams]="{ categoria: 'kits' }">Kits</a>
        </nav>
        <nav aria-label="Nativo">
          <h2>Nativo</h2>
          <a routerLink="/nosotros">Nosotros</a>
          <a routerLink="/contacto">Contacto</a>
        </nav>
        <div>
          <h2>Atención</h2>
          <p>Lunes a viernes, 9:00 a 18:00</p>
          <a href="mailto:hola@nativo.com.pa">hola&#64;nativo.com.pa</a>
        </div>
      </div>
      <div class="container legal">
        <p>© {{ year }} Nativo. Todos los derechos reservados.</p>
      </div>
    </footer>
  `,
  styles: `
    .footer {
      margin-top: var(--section);
      padding-block: 4rem 2rem;
      background: var(--pino-hondo);
      color: var(--azulejo);
    }
    .grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1.3fr;
      gap: 2.5rem;
    }
    .logo {
      margin-bottom: 0.75rem;
      font-family: var(--font-display);
      font-size: 3.5rem;
      font-weight: 900;
      letter-spacing: 0.06em;
      line-height: 1;
      color: var(--espuma);
    }
    .brand p:last-child {
      max-width: 24em;
    }
    h2 {
      margin-bottom: 0.9rem;
      font-size: 1.3rem;
      color: var(--espuma);
    }
    nav,
    .grid > div:last-child {
      display: grid;
      align-content: start;
      gap: 0.45rem;
    }
    a {
      width: fit-content;
      text-decoration: none;
      &:hover {
        color: var(--ambar);
      }
    }
    .legal {
      margin-top: 3.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid rgb(255 255 255 / 0.12);
      font-size: 0.875rem;
      color: #a9bbae;
    }
    @media (max-width: 959px) {
      .grid {
        grid-template-columns: 1fr 1fr;
      }
      .brand {
        grid-column: 1 / -1;
      }
    }
  `,
})
export class Footer {
  protected readonly year = new Date().getFullYear();
}

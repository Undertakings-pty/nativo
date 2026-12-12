import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section class="container state">
      <h1>Esta página no existe</h1>
      <p class="lede">Revisa la dirección o vuelve a la tienda.</p>
      <a routerLink="/productos" class="btn btn-primary">Ver productos</a>
    </section>
  `,
  styles: `
    .state {
      display: grid;
      gap: 1.25rem;
      justify-items: start;
      padding-top: clamp(3rem, 8vw, 6rem);
    }
  `,
})
export class NotFound {}

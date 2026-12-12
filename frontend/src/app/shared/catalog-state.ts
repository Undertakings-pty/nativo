import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/** Loading and error states for anything that reads the catalogue. */
@Component({
  selector: 'app-catalog-state',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (loading()) {
      <div class="skeletons" aria-busy="true" aria-label="Cargando productos">
        @for (i of [1, 2, 3]; track i) {
          <div class="skeleton"></div>
        }
      </div>
    } @else if (failed()) {
      <div class="form-status is-error" role="alert">
        <p>No pudimos cargar los productos. Revisa tu conexión y vuelve a intentarlo.</p>
        <button type="button" class="btn btn-outline retry" (click)="retry.emit()">Reintentar</button>
      </div>
    }
  `,
  styles: `
    .skeletons {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 2rem;
    }
    .skeleton {
      aspect-ratio: 4 / 5.4;
      border-radius: 4px var(--radius-tile) var(--radius-tile) var(--radius-tile);
      background: var(--azulejo);
      animation: pulse 1.4s ease-in-out infinite;
    }
    @keyframes pulse {
      50% {
        opacity: 0.55;
      }
    }
    .retry {
      margin-top: 1rem;
    }
  `,
})
export class CatalogState {
  readonly loading = input(false);
  readonly failed = input(false);
  readonly retry = output();
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductVisual } from '../../shared/product-visual';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ProductVisual],
  template: `
    <section class="container intro">
      <h1>Hacemos pocos productos, y los hacemos bien</h1>
      <p class="lede">
        Nativo empezó con una molestia: estantes llenos de envases negros con promesas enormes y etiquetas
        imposibles de leer. Queríamos lo contrario: lo necesario para el cabello, la barba y la piel, con
        ingredientes que se entienden y precios que se justifican.
      </p>
    </section>

    <section class="band">
      <div class="container band-inner">
        <div class="band-visuals" aria-hidden="true">
          <app-product-visual visual="bottle-moss" />
          <app-product-visual visual="bottle-bone" />
        </div>
        <blockquote>
          <p>“Si no podemos explicar para qué sirve un ingrediente, no va en la fórmula.”</p>
        </blockquote>
      </div>
    </section>

    <section class="container values" aria-labelledby="values-title">
      <h2 id="values-title">Cómo trabajamos</h2>
      <div class="values-grid">
        <div>
          <h3>Etiquetas completas</h3>
          <p>Publicamos la lista entera de ingredientes de cada producto, en la tienda y en el envase.</p>
        </div>
        <div>
          <h3>Formulado en México</h3>
          <p>Trabajamos con un laboratorio local certificado y lotes pequeños, para que el producto llegue fresco.</p>
        </div>
        <div>
          <h3>Sin pruebas en animales</h3>
          <p>Ninguna de nuestras fórmulas ni de sus ingredientes se prueba en animales.</p>
        </div>
        <div>
          <h3>Promesas medibles</h3>
          <p>Decimos cuánto contiene cada activo y cuánto tiempo hay que usarlo. Nada de "resultados milagrosos".</p>
        </div>
      </div>
    </section>

    <section class="container closing">
      <h2>¿Tienes una pregunta sobre un ingrediente?</h2>
      <p class="lede">Escríbenos. Contesta una persona del equipo, normalmente el mismo día.</p>
      <div class="actions">
        <a routerLink="/contacto" class="btn btn-primary">Escríbenos</a>
        <a routerLink="/productos" class="btn btn-outline">Ver productos</a>
      </div>
    </section>
  `,
  styles: `
    .intro {
      padding-block: clamp(3rem, 7vw, 6rem);

      h1 {
        max-width: 12em;
        font-size: clamp(2.8rem, 7vw, 5.6rem);
        font-weight: 900;
        line-height: 0.92;
      }
      .lede {
        margin-top: 1.75rem;
        font-size: 1.25rem;
      }
    }
    .band {
      overflow: hidden;
      background: var(--pino);
      color: var(--espuma);
    }
    .band-inner {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
      align-items: center;
      gap: 3rem;
      padding-block: 4rem;
    }
    .band-visuals {
      display: grid;
      grid-template-columns: 1fr 1.1fr;
      align-items: end;
      gap: 1rem;
      max-width: 340px;
    }
    blockquote {
      margin: 0;

      p {
        font-family: var(--font-display);
        font-size: clamp(2rem, 4.2vw, 3.4rem);
        font-weight: 800;
        line-height: 1.02;
        text-wrap: balance;
      }
    }
    .values {
      padding-top: var(--section);
    }
    .values-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 2.5rem 3rem;
      margin-top: 2.5rem;

      div {
        padding-top: 1.25rem;
        border-top: 3px solid var(--pino);
      }
      p {
        max-width: 28em;
        margin-top: 0.6rem;
        color: var(--musgo);
      }
    }
    .closing {
      padding-top: var(--section);

      .lede {
        margin-top: 1rem;
      }
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      margin-top: 2rem;
    }
    @media (max-width: 959px) {
      .band-inner,
      .values-grid {
        grid-template-columns: 1fr;
      }
      .band-visuals {
        max-width: 220px;
      }
    }
  `,
})
export class About {}

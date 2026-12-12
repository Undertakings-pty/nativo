import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Flat illustrations of each product until there is photography.
 * Each `visual` key comes from the products table (products.visual).
 */
@Component({
  selector: 'app-product-visual',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'img', '[attr.aria-label]': 'name()' },
  styles: `
    :host {
      display: block;
    }
    svg {
      width: 100%;
      height: auto;
      overflow: visible;
    }
    text {
      font-family: var(--font-display);
    }
  `,
  template: `
    <svg viewBox="0 0 200 260" aria-hidden="true" focusable="false">
      <ellipse cx="100" cy="246" [attr.rx]="shadowWidth()" ry="7" fill="#26302d" opacity=".12" />
      @switch (visual()) {
        @case ('bottle-moss') {
          <rect x="80" y="30" width="40" height="44" rx="6" fill="#26302d" />
          <rect x="74" y="64" width="52" height="14" rx="4" fill="#1b2421" />
          <rect x="58" y="74" width="84" height="170" rx="24" fill="#4f6b4a" />
          <rect x="68" y="88" width="8" height="140" rx="4" fill="#fff" opacity=".14" />
          <rect x="70" y="122" width="60" height="92" rx="4" fill="#e9e4d8" />
          <text x="100" y="140" text-anchor="middle" font-size="10" font-weight="800" letter-spacing="2" fill="#24453b">NATIVO</text>
          <rect x="80" y="147" width="40" height="1.5" fill="#24453b" />
          <text x="100" y="172" text-anchor="middle" font-size="21" font-weight="900" fill="#26302d">RAÍZ</text>
          <text x="100" y="192" text-anchor="middle" font-size="21" font-weight="900" fill="#26302d">FUERTE</text>
          <text x="100" y="207" text-anchor="middle" font-size="9" font-weight="600" fill="#5e6e67">250 ml</text>
        }
        @case ('bottle-bone') {
          <rect x="84" y="40" width="32" height="18" rx="4" fill="#17302a" />
          <rect x="70" y="54" width="60" height="16" rx="6" fill="#24453b" />
          <rect x="52" y="68" width="96" height="176" rx="32" fill="#e9e4d8" />
          <rect x="64" y="86" width="8" height="140" rx="4" fill="#fff" opacity=".5" />
          <rect x="52" y="132" width="96" height="70" fill="#24453b" />
          <text x="100" y="152" text-anchor="middle" font-size="10" font-weight="800" letter-spacing="2" fill="#e3a23b">NATIVO</text>
          <text x="100" y="178" text-anchor="middle" font-size="24" font-weight="900" fill="#f2f4f1">DIARIO</text>
          <text x="100" y="194" text-anchor="middle" font-size="9" font-weight="600" fill="#e1e7e2">350 ml</text>
        }
        @case ('tin') {
          <rect x="30" y="174" width="140" height="70" rx="10" fill="#b88a3e" />
          <rect x="30" y="174" width="140" height="10" fill="#000" opacity=".12" />
          <rect x="24" y="140" width="152" height="38" rx="10" fill="#9c7331" />
          <rect x="36" y="146" width="128" height="4" rx="2" fill="#fff" opacity=".2" />
          <text x="100" y="166" text-anchor="middle" font-size="10" font-weight="800" letter-spacing="2" fill="#f2f4f1">NATIVO</text>
          <text x="100" y="214" text-anchor="middle" font-size="24" font-weight="900" fill="#26302d">CERA MATE</text>
          <text x="100" y="232" text-anchor="middle" font-size="9" font-weight="600" fill="#3d2f1a">85 g</text>
        }
        @case ('beard-kit') {
          <rect x="128" y="106" width="20" height="138" rx="5" fill="#b88a3e" />
          @for (y of combTeeth; track y) {
            <rect x="146" [attr.y]="y" width="22" height="4" rx="2" fill="#b88a3e" />
          }
          <rect x="62" y="40" width="24" height="52" rx="12" fill="#26302d" />
          <rect x="58" y="86" width="32" height="16" rx="3" fill="#1b2421" />
          <rect x="62" y="100" width="24" height="18" fill="#5a3d29" />
          <rect x="36" y="114" width="76" height="130" rx="16" fill="#6b4a33" />
          <rect x="44" y="126" width="7" height="104" rx="3.5" fill="#fff" opacity=".14" />
          <rect x="46" y="150" width="56" height="70" rx="4" fill="#e9e4d8" />
          <text x="74" y="166" text-anchor="middle" font-size="9" font-weight="800" letter-spacing="1.5" fill="#24453b">NATIVO</text>
          <text x="74" y="190" text-anchor="middle" font-size="18" font-weight="900" fill="#26302d">ACEITE</text>
          <text x="74" y="207" text-anchor="middle" font-size="9" font-weight="600" fill="#5e6e67">para barba</text>
        }
        @case ('kit-box') {
          <rect x="54" y="62" width="34" height="70" rx="6" fill="#4f6b4a" />
          <rect x="60" y="48" width="22" height="16" rx="3" fill="#26302d" />
          <rect x="100" y="40" width="46" height="92" rx="14" fill="#e9e4d8" />
          <rect x="110" y="24" width="26" height="18" rx="4" fill="#24453b" />
          <path
            d="M24 128 Q24 114 38 114 H162 Q176 114 176 128 L168 236 Q167 244 158 244 H42 Q33 244 32 236 Z"
            fill="#3c4a52"
          />
          <line x1="34" y1="132" x2="166" y2="132" stroke="#26302d" stroke-width="3" stroke-dasharray="4 3" />
          <rect x="136" y="126" width="12" height="26" rx="3" fill="#e3a23b" />
          <rect x="62" y="168" width="76" height="46" rx="4" fill="#e1e7e2" />
          <text x="100" y="186" text-anchor="middle" font-size="9" font-weight="800" letter-spacing="2" fill="#24453b">NATIVO</text>
          <text x="100" y="206" text-anchor="middle" font-size="17" font-weight="900" fill="#26302d">ASEO</text>
        }
        @default {
          <rect x="60" y="60" width="80" height="184" rx="24" fill="#5e6e67" />
        }
      }
    </svg>
  `,
})
export class ProductVisual {
  readonly visual = input.required<string>();
  readonly name = input('');

  protected readonly combTeeth = Array.from({ length: 16 }, (_, i) => 112 + i * 8);

  protected shadowWidth() {
    return this.visual() === 'tin' || this.visual() === 'kit-box' ? 78 : 56;
  }
}

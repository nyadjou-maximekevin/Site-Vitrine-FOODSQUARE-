import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Bandeau jaune défilant (Tacos ★ Burgers ★ …). */
@Component({
  selector: 'fs-ticker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ticker" aria-hidden="true">
      <div class="ticker__track">
        @for (n of [0, 1]; track n) {
          <div class="ticker__group">
            @for (w of words; track w) { <span>{{ w }}</span><i>★</i> }
          </div>
        }
      </div>
    </div>
  `,
  styles: `
    .ticker { background: var(--jaune); overflow: hidden; padding: 12px 0; border-block: 3px solid var(--orange); }
    .ticker__track { display: flex; width: max-content; animation: defile 38s linear infinite; }
    .ticker__group { display: flex; align-items: center; gap: 22px; padding-right: 22px; }
    span { font-family: var(--font-titre); text-transform: uppercase; color: var(--bordeaux); font-size: 19px; letter-spacing: .03em; }
    i { color: var(--orange); font-style: normal; font-size: 16px; }
    @keyframes defile { to { transform: translateX(-50%); } }
  `,
})
export class Ticker {
  protected readonly words = ['Tacos', 'Burgers', 'Kebabs', 'Poulet pané', 'Boxes famille', 'Petit-déjeuner', 'Glaces', 'Cocktails', 'Certifié halal'];
}

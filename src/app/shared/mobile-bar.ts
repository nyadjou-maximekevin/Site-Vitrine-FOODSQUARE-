import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { Icon } from './icon';
import { Cart } from '../data/cart';
import { SITE, whatsappLink } from '../data/site';

/** Barre d'actions fixe en bas de l'écran, sur téléphone uniquement. */
@Component({
  selector: 'fs-mobile-bar',
  imports: [Icon, RouterLink],
  host: { '[class.vide]': "page() === 'commande'" },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bar">
      @if (cart.count()) {
        <a class="btn btn--orange wide" routerLink="/commande"><fs-icon name="bag" [size]="18" /> Ma commande ({{ cart.count() }}) : {{ cart.totalLabel() }}</a>
      } @else {
      @switch (page()) {
        @case ('menu') {
          <a class="btn btn--orange wide" [href]="'tel:' + site.phones.commande.tel">
            <fs-icon name="phone" [size]="16" /> Commander au {{ site.phones.commande.display }}
          </a>
        }
        @case ('contact') {
          <a class="btn btn--bordeaux" [href]="site.mapsUrl" target="_blank" rel="noopener"><fs-icon name="pin" [size]="16" /> Itinéraire</a>
          <a class="btn btn--orange" [href]="'tel:' + site.phones.commande.tel"><fs-icon name="phone" [size]="16" /> Appeler</a>
        }
        @default {
          <a class="btn btn--orange" [href]="'tel:' + site.phones.commande.tel"><fs-icon name="phone" [size]="16" /> Appeler</a>
          <a class="btn btn--whatsapp" [href]="wa" target="_blank" rel="noopener"><fs-icon name="whatsapp" [size]="16" /> WhatsApp</a>
        }
      }
      }
    </div>
  `,
  styles: `
    :host { display: none; }
    @media (max-width: 560px) {
      :host { display: block; position: fixed; left: 0; right: 0; bottom: 0; z-index: 60;
        padding: 10px 12px calc(10px + env(safe-area-inset-bottom)); background: linear-gradient(transparent, rgba(255,244,230,.96) 30%); }
    }
    @media (max-width: 560px) { :host(.vide) { display: none; } }
    .bar { display: flex; gap: 10px; }
    .btn { flex: 1; padding: 13px 12px; }
    .wide { flex: 1 1 100%; }
  `,
})
export class MobileBar {
  protected readonly site = SITE;
  protected readonly cart = inject(Cart);
  protected readonly wa = whatsappLink();
  private router = inject(Router);
  protected readonly page = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => this.router.url.split(/[?#]/)[0].replace('/', '') || 'accueil'),
    ),
    { initialValue: 'accueil' },
  );
}

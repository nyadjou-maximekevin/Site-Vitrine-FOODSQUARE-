import { ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { Header } from './shared/header';
import { Footer } from './shared/footer';
import { MobileBar } from './shared/mobile-bar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, MobileBar],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button type="button" class="evitement" (click)="contenu.focus()">Aller au contenu</button>
    <fs-header />
    <main #contenu tabindex="-1"><router-outlet /></main>
    <fs-footer />
    <fs-mobile-bar />
  `,
  styles: `
    main:focus { outline: none; }
    .evitement { position: fixed; top: 10px; left: 10px; z-index: 100; padding: 12px 18px; border: 0; border-radius: 8px; background: var(--bordeaux); color: #fff; transform: translateY(-200%); }
    .evitement:focus { transform: none; }
  `,
})
export class App {
  constructor() {
    // Les ancres (#tacos, #ecrire…) s'arrêtent sous l'en-tête et les onglets fixes.
    inject(ViewportScroller).setOffset(() => [0, parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 140]);

    // Description propre à chaque page, pour les moteurs de recherche.
    const router = inject(Router);
    const meta = inject(Meta);
    router.events.pipe(filter((e) => e instanceof NavigationEnd), takeUntilDestroyed()).subscribe(() => {
      const data = router.routerState.snapshot.root.firstChild?.data ?? {};
      if (data['description']) meta.updateTag({ name: 'description', content: data['description'] });
      if (data['noindex']) meta.updateTag({ name: 'robots', content: 'noindex' });
      else meta.removeTag('name="robots"');
    });
  }
}

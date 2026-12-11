import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Icon } from './icon';
import { Cart } from '../data/cart';
import { SITE } from '../data/site';

@Component({
  selector: 'fs-header',
  imports: [RouterLink, RouterLinkActive, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="header">
      <div class="container header__inner">
        <a routerLink="/" class="brand" (click)="open.set(false)" aria-label="FoodSquare, accueil">
          <img src="images/logo.png" alt="" width="44" height="44" />
          <span>FoodSquare</span>
        </a>

        <nav class="nav" [class.nav--open]="open()" aria-label="Navigation principale">
          @for (l of links; track l.path) {
            <a [routerLink]="l.path" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }"
               (click)="open.set(false)">{{ l.label }}</a>
          }
          <a class="nav__phone-mobile" [href]="'tel:' + site.phones.commande.tel">
            <fs-icon name="phone" [size]="16" /> {{ site.phones.commande.display }}
          </a>
        </nav>

        <div class="header__actions">
          <a class="header__phone" [href]="'tel:' + site.phones.commande.tel">
            <fs-icon name="phone" [size]="15" /> {{ site.phones.commande.display }}
          </a>
          <a class="btn btn--orange header__cta" [routerLink]="cart.count() ? '/commande' : '/menu'">
            {{ cart.count() ? 'Ma commande (' + cart.count() + ')' : 'Commander' }} <fs-icon name="arrow" [size]="15" />
          </a>
          <a class="panier" routerLink="/commande" (click)="open.set(false)" [attr.aria-label]="'Ma commande, articles : ' + cart.count()">
            <fs-icon name="bag" [size]="20" />
            @if (cart.count()) { <span>{{ cart.count() }}</span> }
          </a>
          <button class="burger" type="button" (click)="open.set(!open())"
                  [attr.aria-expanded]="open()" [attr.aria-label]="open() ? 'Fermer le menu' : 'Ouvrir le menu'">
            <fs-icon [name]="open() ? 'close' : 'menu'" [size]="20" />
          </button>
        </div>
      </div>
    </header>
  `,
  styles: `
    .header {
      position: sticky; top: 0; z-index: 50; background: var(--creme);
      border-bottom: 1px solid rgba(122, 31, 43, .08);
    }
    .header__inner { height: var(--header-h); display: flex; align-items: center; gap: 40px; }
    .brand {
      display: flex; align-items: center; gap: 10px; font-family: var(--font-titre);
      text-transform: uppercase; color: var(--bordeaux); font-size: 21px;
      img { width: 44px; height: 44px; border-radius: 50%; box-shadow: 0 2px 8px rgba(0,0,0,.12); }
    }
    .nav {
      display: flex; gap: 28px; font-weight: 500; font-size: 14px; color: var(--bordeaux-deep);
      a { position: relative; padding: 6px 0; transition: color .15s; }
      a:hover { color: var(--orange); }
      a.active { color: var(--orange); }
      a.active::after { content: ''; position: absolute; left: 0; right: 0; bottom: -2px; height: 2px; background: var(--orange); border-radius: 2px; }
    }
    .nav__phone-mobile { display: none; }
    .header__actions { margin-left: auto; display: flex; align-items: center; gap: 22px; }
    .header__phone { display: inline-flex; align-items: center; gap: 8px; padding: 10px 0; color: var(--bordeaux); font-weight: 600; font-size: 14px; fs-icon { color: var(--orange); } }
    .panier {
      display: none; position: relative; width: 44px; height: 44px; border-radius: 10px; place-items: center; color: var(--bordeaux);
      span { position: absolute; top: 0; right: 0; min-width: 20px; padding: 0 5px; border-radius: 999px; background: var(--orange); color: #fff; font-size: 12px; font-weight: 700; line-height: 20px; text-align: center; }
    }
    .burger {
      display: none; width: 44px; height: 44px; border-radius: 10px; border: 0;
      background: var(--bordeaux); color: #fff; align-items: center; justify-content: center;
    }
    @media (max-width: 960px) {
      .header__phone { display: none; }
    }
    @media (max-width: 820px) {
      .header__cta { display: none; }
      .burger { display: inline-flex; }
      .header__actions { gap: 8px; }
      .panier { display: grid; }
      .brand { font-size: 18px; img { width: 38px; height: 38px; } }
      .nav {
        position: absolute; top: 100%; left: 0; right: 0; flex-direction: column; gap: 0;
        background: var(--creme); padding: 8px 24px 20px; border-bottom: 3px solid var(--orange);
        box-shadow: 0 16px 30px rgba(0,0,0,.12);
        transform: translateY(-8px); opacity: 0; visibility: hidden; transition: .2s ease;
        a { padding: 14px 0; border-bottom: 1px solid rgba(122,31,43,.08); font-size: 16px; }
        a.active::after { display: none; }
      }
      .nav--open { transform: none; opacity: 1; visibility: visible; }
      .nav__phone-mobile { display: flex; align-items: center; gap: 8px; color: var(--orange); font-weight: 600; border-bottom: 0 !important; }
    }
  `,
})
export class Header {
  protected readonly site = SITE;
  protected readonly cart = inject(Cart);
  protected readonly open = signal(false);
  protected readonly links = [
    { path: '/', label: 'Accueil' },
    { path: '/menu', label: 'Menu' },
    { path: '/a-propos', label: 'À propos' },
    { path: '/contact', label: 'Contact' },
  ];
}

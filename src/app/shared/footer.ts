import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from './icon';
import { SITE, PHONE_LIST, whatsappLink } from '../data/site';

@Component({
  selector: 'fs-footer',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer__grid">
          <div class="footer__brand">
            <a routerLink="/" class="brand">
              <img src="images/logo.png" alt="" width="46" height="46" loading="lazy" />
              <span>FoodSquare</span>
            </a>
            <p>Tacos, burgers, kebabs, poulet pané et boxes à partager, dans l'espace restauration du
              Douala Grand Mall. Sur place, à emporter, en précommande ou en livraison.</p>
            <div class="socials">
              @for (fb of site.facebook; track fb.url) {
                <a [href]="fb.url" target="_blank" rel="noopener" [attr.aria-label]="fb.label"><fs-icon name="facebook" [size]="15" /></a>
              }
              <a [href]="site.instagramUrl" target="_blank" rel="noopener" aria-label="Instagram : @foodsquare237"><fs-icon name="instagram" [size]="15" /></a>
              <a [href]="wa" target="_blank" rel="noopener" aria-label="WhatsApp"><fs-icon name="whatsapp" [size]="15" /></a>
            </div>
          </div>
          <div>
            <h4>Le site</h4>
            <ul>
              <li><a routerLink="/">Accueil</a></li>
              <li><a routerLink="/menu">Menu</a></li>
              <li><a routerLink="/commande">Ma commande</a></li>
              <li><a routerLink="/a-propos">À propos</a></li>
              <li><a routerLink="/contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Commander</h4>
            <ul>
              @for (p of phones; track p.tel) {
                <li><a [href]="'tel:' + p.tel">{{ p.label }} : {{ p.display }}</a></li>
              }
              <li>{{ site.payment }}</li>
            </ul>
          </div>
          <div>
            <h4>Nous trouver</h4>
            <ul>
              <li>{{ site.address.line1 }}</li>
              <li>{{ site.address.line2 }}</li>
              <li>{{ site.hours.weekShort }} : {{ site.hours.week }}</li>
              <li>{{ site.hours.mondayLabel }} : {{ site.hours.monday }}</li>
            </ul>
          </div>
        </div>
        <div class="footer__bottom">
          <span>© {{ year }} FoodSquare · The real taste</span>
          <span>Tous nos produits sont certifiés halal</span>
        </div>
      </div>
    </footer>
  `,
  styles: `
    .footer { background: var(--bordeaux-deep); color: rgba(255,255,255,.78); padding: 70px 0 28px; font-size: 13px; }
    .footer__grid { display: grid; grid-template-columns: 1.4fr .8fr 1fr 1.2fr; gap: 40px; }
    .brand { display: flex; align-items: center; gap: 10px; font-family: var(--font-titre); text-transform: uppercase; color: #fff; font-size: 21px; margin-bottom: 16px;
      img { width: 46px; height: 46px; border-radius: 50%; } }
    .footer__brand p { max-width: 300px; }
    h4 { color: var(--jaune); font-size: 15px; letter-spacing: .04em; margin-bottom: 14px; }
    ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
    a:hover { color: var(--jaune); }
    :focus-visible { outline-color: var(--jaune); }
    .socials { display: flex; gap: 10px; margin-top: 18px;
      a { width: 40px; height: 40px; border-radius: 50%; background: rgba(255,255,255,.1); display: grid; place-items: center; color: #fff; }
      a:hover { background: var(--orange); color: #fff; } }
    .footer__bottom { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; border-top: 1px solid rgba(255,255,255,.12); margin-top: 50px; padding-top: 22px; font-size: 12px; color: rgba(255,255,255,.55); }
    @media (max-width: 900px) { .footer__grid { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 560px) { .footer__grid { grid-template-columns: 1fr; gap: 28px; } .footer { padding-bottom: 100px; } }
  `,
})
export class Footer {
  protected readonly site = SITE;
  protected readonly phones = PHONE_LIST;
  protected readonly wa = whatsappLink();
  protected readonly year = new Date().getFullYear();
}

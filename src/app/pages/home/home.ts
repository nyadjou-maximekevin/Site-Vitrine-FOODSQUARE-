import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../shared/icon';
import { Qty } from '../../shared/qty';
import { Ticker } from '../../shared/ticker';
import { productKey } from '../../data/cart';
import { SITE, todayHours } from '../../data/site';
import { BEST_DEALS, BOXES } from '../../data/menu';

@Component({
  selector: 'fs-home',
  imports: [RouterLink, Icon, Qty, Ticker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly site = SITE;
  protected readonly key = productKey;
  protected readonly today = todayHours();
  protected readonly deals = BEST_DEALS;
  protected readonly boxes = BOXES;

  protected readonly favoris = [
    { name: 'FoodSquare burger', desc: 'Steak, escalope de poulet pané, fromage, frites', price: '4 000', cat: 'burgers', image: 'burger', signature: true },
    { name: 'Tacos royal', desc: 'Fumé, cheddar et saucisse', price: '5 500', cat: 'tacos', image: 'tacos' },
    { name: 'Poulet pané classic', desc: '3 pièces croustillantes', price: '3 500', cat: 'poulet', image: 'poulet' },
    { name: 'Kebab poulet fumé', desc: 'Le kebab maison, généreux', price: '3 000', cat: 'kebabs', image: 'kebab' },
  ];

  protected readonly categories = [
    { label: 'Tacos', from: '3 500', image: 'tacos', id: 'tacos' },
    { label: 'Burgers', from: '2 500', image: 'burger', id: 'burgers' },
    { label: 'Kebabs', from: '2 000', image: 'kebab', id: 'kebabs' },
    { label: 'Poulet', from: '2 500', image: 'poulet', id: 'poulet' },
    { label: 'Plats', from: '2 500', image: 'assiette-kebab', id: 'plats' },
    { label: 'Glaces', from: '1 000', image: 'glaces', id: 'glaces' },
  ];
}

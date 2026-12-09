import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Cart } from '../data/cart';
import { Icon } from './icon';

/** Bouton « + » qui devient un compteur dès que le plat est dans la commande. */
@Component({
  selector: 'fs-qty',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (qty()) {
      <button type="button" (click)="cart.change(key(), -1)" [attr.aria-label]="'Retirer : ' + name()"><fs-icon name="minus" [size]="16" /></button>
      <span aria-live="polite">{{ qty() }}</span>
    }
    <button type="button" (click)="cart.change(key(), 1)" [attr.aria-label]="'Ajouter : ' + name()"><fs-icon name="plus" [size]="16" /></button>
  `,
  styles: `
    :host { display: inline-flex; align-items: center; flex-shrink: 0; gap: 2px; }
    button { position: relative; width: 36px; height: 36px; display: grid; place-items: center; padding: 0; border-radius: 50%; border: 2px solid var(--bordeaux); background: #fff; color: var(--bordeaux); transition: transform .15s, background .15s, color .15s; }
    button:last-child { border-color: var(--orange); background: var(--orange); color: #fff; box-shadow: 0 4px 10px rgba(217,83,12,.35); }
    button::after { content: ''; position: absolute; inset: -4px; }
    button:hover { transform: scale(1.08); }
    span { min-width: 30px; text-align: center; font-family: var(--font-titre); font-size: 20px; color: var(--bordeaux); }
  `,
})
export class Qty {
  protected readonly cart = inject(Cart);
  readonly key = input.required<string>();
  protected readonly qty = computed(() => this.cart.qty(this.key()));
  protected readonly name = computed(() => this.cart.name(this.key()));
}

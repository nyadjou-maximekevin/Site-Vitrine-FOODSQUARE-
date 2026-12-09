import { Injectable, computed, effect, signal } from '@angular/core';
import { MENU } from './menu';

export interface Product {
  key: string;
  name: string;
  desc?: string;
  price: string;
  /** Prix de départ en FCFA, utilisé pour le total. */
  from: number;
  /** Vrai si la carte indique plusieurs prix (« 500 / 1 000 »). */
  range: boolean;
}

export const productKey = (category: string, name: string) => `${category}|${name}`;

const PRODUCTS = new Map<string, Product>(
  MENU.flatMap((c) =>
    c.items.map((it): [string, Product] => {
      const key = productKey(c.id, it.name);
      return [key, {
        key,
        name: c.id === 'supplements' ? `Supplément : ${it.name}` : it.name,
        desc: it.desc,
        price: it.price,
        from: Number(it.price.split('/')[0].replace(/\D/g, '')),
        range: it.price.includes('/'),
      }];
    }),
  ),
);

const STORAGE = 'foodsquare-commande';
const MAX = 50;


@Injectable({ providedIn: 'root' })
export class Cart {
  private readonly quantities = signal<Record<string, number>>(load());

  readonly lines = computed(() =>
    Object.entries(this.quantities()).map(([key, qty]) => ({ ...PRODUCTS.get(key)!, qty })),
  );
  readonly count = computed(() => this.lines().reduce((n, l) => n + l.qty, 0));
  readonly total = computed(() => this.lines().reduce((n, l) => n + l.qty * l.from, 0));
  /** Le total est un minimum si un article a plusieurs prix. */
  readonly totalLabel = computed(() => `${this.lines().some((l) => l.range) ? 'dès ' : ''}${formatPrice(this.total())}`);

  constructor() {
    effect(() => {
      const value = JSON.stringify(this.quantities());
      try {
        localStorage.setItem(STORAGE, value);
      } catch {
      
      }
    });
  }

  qty(key: string): number {
    return this.quantities()[key] ?? 0;
  }

  name(key: string): string {
    return PRODUCTS.get(key)?.name ?? '';
  }

  change(key: string, delta: number) {
    this.quantities.update((q) => {
      const next = { ...q };
      const n = Math.min(MAX, (q[key] ?? 0) + delta);
      if (n > 0) next[key] = n;
      else delete next[key];
      return next;
    });
  }

  clear() {
    this.quantities.set({});
  }
}

export function formatPrice(n: number): string {
  return `${String(n).replace(/\B(?=(\d{3})+$)/g, ' ')} F`;
}


function load(): Record<string, number> {
  try {
    const saved = Object.entries(JSON.parse(localStorage.getItem(STORAGE) ?? '{}') as Record<string, number>);
    return Object.fromEntries(saved.filter(([key, n]) => PRODUCTS.has(key) && Number.isInteger(n) && n > 0 && n <= MAX));
  } catch {
    return {};
  }
}

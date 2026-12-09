import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../shared/icon';
import { Qty } from '../../shared/qty';
import { productKey } from '../../data/cart';
import { MENU } from '../../data/menu';
import { SITE } from '../../data/site';

/** Minuscules, sans accents : « Bœuf » devient « boeuf ». */
const normalize = (s: string) => s.toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/\p{M}/gu, '');

@Component({
  selector: 'fs-menu',
  imports: [RouterLink, Icon, Qty],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class MenuPage {
  protected readonly site = SITE;
  protected readonly categories = MENU;
  protected readonly key = productKey;
  protected readonly query = signal('');
  protected readonly filtered = computed(() => {
    const words = normalize(this.query()).split(/\s+/).filter(Boolean);
    if (!words.length) return MENU;
    return MENU.map((c) => ({
      ...c,
      items: c.items.filter((it) => {
        const text = normalize(`${c.title} ${it.name} ${it.desc ?? ''}`);
        return words.every((w) => text.includes(w));
      }),
    })).filter((c) => c.items.length);
  });
  protected readonly resultCount = computed(() => this.filtered().reduce((n, c) => n + c.items.length, 0));
  /** Deux colonnes équilibrées selon le nombre de plats, comme sur la maquette. */
  protected readonly columns = computed(() => {
    const cols: (typeof MENU)[] = [[], []];
    const h = [0, 0];
    for (const c of this.filtered()) {
      const i = h[0] <= h[1] ? 0 : 1;
      cols[i].push(c);
      h[i] += c.items.length + 4;
    }
    return cols.filter((c) => c.length);
  });
  protected readonly active = signal(MENU[0].id);

  private host = inject(ElementRef<HTMLElement>);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const root: HTMLElement = this.host.nativeElement;
      // Catégorie active : la dernière dont le haut est passé sous les onglets.
      const update = () => {
        const sections = Array.from(root.querySelectorAll<HTMLElement>('.cat-card'))
          .map((el) => ({ el, top: el.getBoundingClientRect().top }))
          .sort((a, b) => a.top - b.top);
        if (!sections.length) return;
        const current = (sections.filter((s) => s.top <= 200).at(-1) ?? sections[0]).el;
        if (current.id !== this.active()) this.setActive(current.id);
      };
      window.addEventListener('scroll', update, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', update));

      // Arrivée depuis l'accueil avec une catégorie (#tacos, #glaces…)
      const hash = location.hash.slice(1);
      if (hash) document.fonts.ready.then(() => setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' }), 50));
    });
  }

  private setActive(id: string) {
    this.active.set(id);
    const tab = this.host.nativeElement.querySelector(`[data-tab="${id}"]`) as HTMLElement | null;
    const bar = tab?.parentElement;
    if (tab && bar && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: tab.offsetLeft - bar.clientWidth / 2 + tab.clientWidth / 2, behavior: 'smooth' });
    }
  }
}

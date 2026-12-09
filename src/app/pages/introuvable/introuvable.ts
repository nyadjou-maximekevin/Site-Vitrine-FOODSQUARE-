import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'fs-introuvable',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page-hero">
      <div class="container">
        <div>
          <span class="eyebrow">Erreur 404</span>
          <h1>Page introuvable</h1>
        </div>
        <p>Le lien est peut-être ancien ou mal recopié. La carte, elle, est toujours là.</p>
      </div>
    </section>
    <section class="section">
      <div class="container actions">
        <a class="btn btn--orange" routerLink="/menu">Voir le menu</a>
        <a class="btn btn--outline" routerLink="/">Retour à l'accueil</a>
      </div>
    </section>
  `,
  styles: `
    .actions { display: flex; flex-wrap: wrap; gap: 12px; }
  `,
})
export class Introuvable {}

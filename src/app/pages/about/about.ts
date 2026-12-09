import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../shared/icon';
import { Ticker } from '../../shared/ticker';

@Component({
  selector: 'fs-about',
  imports: [RouterLink, Icon, Ticker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly valeurs = [
    { icon: 'check', title: 'Certifié halal', text: 'Tous nos produits sont certifiés halal, sans exception.' },
    { icon: 'heart', title: 'Généreux', text: 'Des portions pensées pour les vraies faims : tacos XL, Giga tacos, boxes.' },
    { icon: 'users', title: 'Pour tous', text: 'Du petit-déjeuner à 500 F aux boxes pour toute la famille.' },
    { icon: 'truck', title: 'Partout', text: 'Sur place, à emporter, en précommande ou livré chez vous.' },
  ];
  protected readonly journee = [
    { heure: '7h00', title: 'Petit-déjeuner', image: 'petit-dejeuner', text: 'Omelette garnie, pain et boisson chaude dès 500 F. Bulky milk et salade de crudités.' },
    { heure: '12h00', title: 'Pause déjeuner', image: 'tacos', text: 'Les Best deals : plat, boisson et dessert à partir de 3 500 F, servis rapidement.' },
    { heure: '19h00', title: 'Soirée en famille', image: 'box', text: 'Boxes à partager, cocktails et glaces pour finir la journée en beauté.' },
  ];
  protected readonly services = [
    { icon: 'store', title: 'Sur place', text: "Installez-vous dans l'espace restauration du Grand Mall." },
    { icon: 'bag', title: 'À emporter', text: 'Commandez au comptoir et repartez avec votre repas.' },
    { icon: 'timer', title: 'Précommande', text: 'Commandez avant de venir pour un retrait rapide.' },
    { icon: 'truck', title: 'Livraison', text: 'Appelez le +237 678 363 656 ou le +237 655 14 14 15.' },
  ];
}

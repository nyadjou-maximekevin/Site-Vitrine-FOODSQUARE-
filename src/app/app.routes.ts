import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '', title: 'FoodSquare · The real taste · Douala Grand Mall',
    data: { description: 'FoodSquare, espace restauration du Douala Grand Mall : tacos, burgers maison, kebabs, poulet pané et boxes à partager. Certifié halal, ouvert 7j/7 dès 7h.' },
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'menu', title: 'Le menu · FoodSquare',
    data: { description: 'La carte FoodSquare et ses prix : tacos, burgers, kebabs, poulet, plats, boxes, petit-déjeuner, boissons et glaces. Commande par WhatsApp.' },
    loadComponent: () => import('./pages/menu/menu').then((m) => m.MenuPage),
  },
  {
    path: 'commande', title: 'Votre commande · FoodSquare',
    data: { description: 'Préparez votre commande FoodSquare et envoyez-la au restaurant par WhatsApp : à emporter, sur place ou en livraison.' },
    loadComponent: () => import('./pages/commande/commande').then((m) => m.Commande),
  },
  {
    path: 'a-propos', title: 'À propos · FoodSquare',
    data: { description: 'FoodSquare, une cuisine de rue généreuse au Douala Grand Mall, du petit-déjeuner au dîner.' },
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
  },
  {
    path: 'contact', title: 'Contact · FoodSquare',
    data: { description: 'Téléphones, horaires et adresse de FoodSquare au Douala Grand Mall, Bonapriso. Précommandes et commandes de groupe.' },
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
  },
  {
    path: '**', title: 'Page introuvable · FoodSquare', data: { noindex: true },
    loadComponent: () => import('./pages/introuvable/introuvable').then((m) => m.Introuvable),
  },
];

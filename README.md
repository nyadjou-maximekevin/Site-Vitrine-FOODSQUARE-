# FoodSquare, site vitrine et commande en ligne

Site d'un fast-food de l'espace restauration du Douala Grand Mall (Cameroun) : tacos, burgers, kebabs, poulet pané.
On y consulte la carte, on compose sa commande et on l'envoie au restaurant sur WhatsApp, déjà rédigée.

Projet réel, réalisé à partir de la maquette « Signature FoodSquare » choisie par le client.

![Accueil](docs/accueil.png)

## Fonctionnalités

- **Carte complète** : 11 catégories et plus de 70 plats, avec des onglets qui suivent le défilement de la page
- **Recherche instantanée** dans la carte, sans tenir compte des accents (« boeuf » trouve « Bœuf »)
- **Panier** : boutons + / − sur chaque plat, total en direct, commande conservée dans le navigateur
- **Commande par WhatsApp** : mode de retrait (à emporter, sur place, livraison), adresse obligatoire en livraison,
  message prêt à envoyer au restaurant, sans serveur à maintenir
- **Ouvert / fermé en temps réel** à l'heure de Douala, avec la fermeture plus tôt le lundi et les jours fériés
  (y compris ceux liés à Pâques)
- **Formulaire de contact** qui ouvre WhatsApp avec le message rédigé
- **Responsive** : barre d'actions fixe sur téléphone (appeler, WhatsApp, voir sa commande)
- **SEO** : titre et description par page, données structurées `Restaurant` (schema.org), page 404 non indexée
- **Accessibilité** : lien d'évitement, libellés sur les boutons d'icône, focus visible, animations réduites si demandé

## Stack

| Partie | Technologies |
|---|---|
| Frontend | Angular 22 (composants standalone, signals, nouveau control flow, `OnPush`), formulaires réactifs |
| Style | SCSS, variables CSS, polices Anton et Poppins hébergées avec le site |
| Tests | `node --test` (Node.js 24, TypeScript exécuté directement) |
| Hébergement | Site statique, prêt pour Vercel (`vercel.json`) ou Netlify (`public/_redirects`) |

## Choix techniques

- **Pas de backend** : la commande part sur WhatsApp, le canal que le restaurant utilise déjà. Pas de serveur ni de
  base de données à payer ou à maintenir.
- **Panier en signals** : un service unique (`cart.ts`) expose les lignes, le nombre d'articles et le total en
  `computed`, et les enregistre dans `localStorage` grâce à un `effect`. Les plats à plusieurs prix (« 500 / 1 000 F »)
  comptent au prix le plus bas, avec la mention « dès ».
- **Contenu séparé du code** : la carte (`menu.ts`) et les infos pratiques (`site.ts`) sont de simples données.
  Changer un prix ou un horaire ne demande pas de toucher aux composants.
- **Heure de Douala** : les horaires sont calculés en UTC+1 quel que soit le fuseau du visiteur. La date de Pâques
  est obtenue par l'algorithme grégorien anonyme.
- **Chargement par page** : chaque route est chargée à la demande (`loadComponent`).
- **Polices locales** : Anton et Poppins sont servies par le site, qui ne dépend pas de Google Fonts.

## Lancer le projet

Prérequis : Node.js 22.22+ (ou 24.15+) et npm.

```bash
git clone https://github.com/nyadjou-maximekevin/Site-Vitrine-FOODSQUARE-.git
cd Site-Vitrine-FOODSQUARE-
npm install
npm start          # http://localhost:4200
npm run build      # version de production dans dist/foodsquare/browser
npm test           # carte, horaires, jours fériés, lien WhatsApp
```

## Pages

| Route | Page |
|---|---|
| `/` | Accueil : favoris, best deals, boxes à partager, infos pratiques |
| `/menu` | Carte complète avec recherche et onglets |
| `/commande` | Panier et envoi de la commande sur WhatsApp |
| `/a-propos` | Histoire, valeurs, services |
| `/contact` | Téléphones, horaires, formulaire, plan d'accès, FAQ |
| autre | Page introuvable (404) |

## Structure

```
src/app/
├── data/      carte (menu.ts), infos du restaurant (site.ts), panier (cart.ts)
├── pages/     accueil, menu, commande, à propos, contact, 404
└── shared/    en-tête, pied de page, barre mobile, compteur +/−, icônes
tests/         tests de la carte et des horaires
```

## Modifier le contenu

- **Carte et prix** : `src/app/data/menu.ts`
- **Téléphones, adresse, horaires, WhatsApp, réseaux sociaux** : `src/app/data/site.ts`, et aussi
  `src/index.html` (données lues par Google)
- **Photos** : `public/images/`
- **Couleurs** : variables en haut de `src/styles.scss` (bordeaux `#7A1F2B`, orange `#D9530C`, jaune `#FFC93C`, crème `#FFF4E6`)

## Aperçus

| Menu | Commande |
|---|---|
| ![Menu](docs/menu.png) | ![Commande](docs/commande.png) |

| Mobile | Menu sur mobile |
|---|---|
| ![Accueil sur mobile](docs/mobile.png) | ![Menu sur mobile](docs/mobile-menu.png) |

## Reste à faire

- Remplacer les photos par des photos professionnelles en haute définition
- Ajouter l'adresse complète du site dans `og:image` et un `sitemap.xml` une fois le nom de domaine choisi
- Ajouter une page de mentions légales

## Auteur

**Maxime Nyadjou**, développeur Full Stack Angular / NestJS
[GitHub](https://github.com/nyadjou-maximekevin) · [LinkedIn](https://www.linkedin.com/in/maxime-nyadjou-a55765396)

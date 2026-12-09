# FoodSquare – site vitrine (Angular)

Site vitrine de FoodSquare (espace restauration du Douala Grand Mall), design revu à partir de la maquette A « Signature FoodSquare ».

## Démarrer

Prérequis : Node.js 22.22+ (ou 24.15+) et npm.

```bash
npm install
npm start          # http://localhost:4200
npm run build      # version de production dans dist/foodsquare/browser
npm test           # vérifie la carte, les horaires et les liens WhatsApp
```

## Pages

| Route        | Page      |
|--------------|-----------|
| `/`          | Accueil   |
| `/menu`      | Menu      |
| `/commande`  | Commande (panier envoyé par WhatsApp) |
| `/a-propos`  | À propos  |
| `/contact`   | Contact   |
| autre        | Page introuvable |

## Où modifier le contenu

- **Carte et prix** : `src/app/data/menu.ts` (11 catégories, carte d'avril 2026).
- **Téléphones, adresse, horaires, WhatsApp, Facebook** : `src/app/data/site.ts`.
- **Photos et logo** : `public/images/` (extraits de la maquette et du menu).
- **Couleurs et typographies** : variables CSS en haut de `src/styles.scss`
  (maquette A « Signature FoodSquare » : bordeaux #7A1F2B, orange #D9530C, jaune #FFC93C, crème #FFF4E6 ; Anton + Poppins, hébergées dans `public/fonts/`).

## Notes

- Le panier (`src/app/data/cart.ts`) est gardé dans le navigateur du client. Les plats à plusieurs prix (« 500 / 1 000 »)
  comptent au prix le plus bas, avec la mention « dès ».
- Téléphone, adresse et horaires figurent aussi dans `src/index.html` (données pour Google) : à modifier en même temps que `site.ts`.
- Le formulaire de contact n'a pas de serveur : « Envoyer le message » ouvre WhatsApp avec le message déjà rédigé
  (numéro réglé dans `site.ts`, champ `whatsapp`).
- La mention « Ouvert aujourd'hui » calcule l'heure de fermeture à l'heure de Douala : 21h30 le lundi et les jours
  fériés à date fixe ou liés à Pâques, 22h00 sinon. Les fêtes musulmanes (Ramadan, Tabaski, Maouloud) ne sont pas détectées.
- Hébergement : le dossier `dist/foodsquare/browser` est statique. Sur l'hébergeur, rediriger toutes les routes
  vers `index.html` (déjà prévu pour Netlify dans `public/_redirects` ; Vercel, Firebase Hosting… le font en une ligne).
- Les polices sont dans `public/fonts/` : le build ne dépend plus de Google Fonts.

## À vérifier avant la mise en ligne

- [x] **Halal** : texte et carte conservés tels quels (décision du client).
- [x] **WhatsApp** : commandes envoyées au +237 678 363 656 (confirmé par le client).
- [x] **Facebook** : facebook.com/Restaurant.Yaounde (choix du client).
- [x] **Instagram** : @foodsquare237. Adresse : boutique F23 du Douala Grand Mall (annuaire du mall).
- [ ] **Photos** : remplacer les images de `public/images/` par de vraies photos en meilleure définition.
- [ ] **Nom de domaine** : une fois connu, mettre l'adresse complète dans `og:image` (`src/index.html`)
      et ajouter un `sitemap.xml`.
- [ ] **Mentions légales** : nom de la société, immatriculation, responsable de publication.

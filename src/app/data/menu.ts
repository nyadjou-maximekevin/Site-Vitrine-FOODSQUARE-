

export interface MenuItem {
  name: string;
  desc?: string;
  price: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  title: string;
  image: string;
  items: MenuItem[];
}

export const MENU: MenuCategory[] = [
  {
    id: 'tacos', label: 'Tacos', title: 'Tacos', image: 'tacos',
    items: [
      { name: 'Tacos bœuf', price: '3 500' },
      { name: 'Tacos poulet', price: '4 000' },
      { name: 'Tacos viande hachée', price: '4 000' },
      { name: 'Tacos poulet fumé', price: '4 500' },
      { name: 'Tacos merguez', price: '4 500' },
      { name: 'Tacos 3 viandes', price: '5 000' },
      { name: 'Tacos royal', desc: 'Fumé, cheddar, saucisse', price: '5 500' },
      { name: 'Tacos gésier', price: '6 000' },
      { name: 'Tacos XL viande', price: '5 000' },
      { name: 'Tacos XL poulet', price: '6 500' },
      { name: 'Tacos XL poulet fumé', price: '7 000' },
      { name: 'Tacos XL 3 viandes', price: '7 000' },
      { name: 'Tacos XL merguez', price: '7 000' },
      { name: 'Giga tacos', price: '10 000' },
    ],
  },
  {
    id: 'burgers', label: 'Burgers', title: 'Burgers', image: 'burger',
    items: [
      { name: 'Cheese burger', price: '2 500' },
      { name: 'Kebab burger', price: '2 500' },
      { name: 'Chicken burger', price: '3 000' },
      { name: 'Double cheese', price: '3 500' },
      { name: 'Suprême bacon', price: '3 500' },
      { name: 'FoodSquare burger', desc: 'Steak, escalope de poulet pané, fromage, frites', price: '4 000' },
    ],
  },
  {
    id: 'kebabs', label: 'Kebabs', title: 'Kebabs', image: 'kebab',
    items: [
      { name: 'Kebab bœuf', price: '2 000' },
      { name: 'Kebab poulet', price: '2 500' },
      { name: 'Kebab poulet fumé', price: '3 000' },
      { name: 'Kebab 2 viandes', price: '3 000' },
      { name: 'Kebab gésier', price: '3 000' },
    ],
  },
  {
    id: 'poulet', label: 'Poulet', title: 'Poulet', image: 'poulet',
    items: [
      { name: 'Poulet pané soft', desc: '2 pièces', price: '2 500' },
      { name: 'Poulet pané classic', desc: '3 pièces', price: '3 500' },
      { name: 'Poulet pané maxi', desc: '5 pièces', price: '5 000' },
      { name: 'Poulet rôti / DG / mayo soft', desc: '2 pièces', price: '3 000' },
      { name: 'Poulet rôti / DG / mayo classic', desc: '3 pièces', price: '4 000' },
      { name: 'Poulet rôti / DG / mayo maxi', desc: '5 pièces', price: '6 000' },
    ],
  },
  {
    id: 'plats', label: 'Plats & beefmeat', title: 'Plats & beefmeat', image: 'grillades',
    items: [
      { name: 'Saucisses', desc: '2 saucisses, salade, frites', price: '3 500' },
      { name: 'Assiette kebab bœuf', desc: 'Émincés de viande, salade, frites au choix', price: '3 500' },
      { name: 'Assiette kebab poulet au fromage', desc: 'Blanc de poulet, fromage, salade, frites', price: '4 000' },
      { name: 'Bifteak pomme', price: '3 000' },
      { name: 'Bifteak plantain', price: '3 500' },
      { name: 'Bifteak mixte', price: '4 000' },
      { name: 'Bologna', desc: 'Sauce hachée, complément au choix', price: '3 500' },
      { name: 'Chicken gésier', desc: 'Salade de chou, frites, gésier', price: '2 500' },
      { name: 'Americano', desc: '2 steaks hachés, frites, salade', price: '3 000' },
    ],
  },
  {
    id: 'best-deals', label: 'Best deals', title: 'Best deals', image: 'assiette-kebab',
    items: [
      { name: 'Maxi tacos', desc: 'Tacos viande ou hachée, boisson, dessert', price: '5 000' },
      { name: 'Maxi burger', desc: 'Hamburger, frites, 1 pièce de poulet pané, boisson, dessert', price: '5 000' },
      { name: 'Maxi plat', desc: '1 plat, complément au choix, boisson, dessert', price: '5 000' },
      { name: 'Maxi kebab', desc: 'Kebab, frites, boisson, dessert', price: '3 500' },
    ],
  },
  {
    id: 'famille', label: 'En famille', title: 'En famille', image: 'box',
    items: [
      { name: 'Kid box', desc: '1 burger, frites, boisson, surprise', price: '3 500' },
      { name: 'Family box', desc: '10 pièces de poulet pané ou 9 pièces de poulet rôti / mayo, frites, 1 boisson GM', price: '10 000 / 12 000' },
      { name: 'Squarebox', desc: '6 pièces de poulet, 2 maxi bœuf, 2 burgers, 1 boisson GM', price: '15 000' },
      { name: 'Giga box', desc: '15 pièces de poulet, 3 burgers frites, 1 carafe de jus', price: '20 000' },
      { name: 'General box', desc: '25 pièces de poulet, 4 burgers, 4 maxi bœuf, carafe 5 L, 2 tacos bœuf, 8 boules de glace, dessert', price: '60 000' },
    ],
  },
  {
    id: 'petit-dejeuner', label: 'Petit-déjeuner', title: 'Petit-déjeuner', image: 'petit-dejeuner',
    items: [
      { name: 'Breakfast', desc: 'Omelette garnie, pain, boisson chaude au choix (thé, Nescafé, Matinal)', price: '500' },
      { name: 'Breakfast II', desc: 'Salade de crudités, pain, fruits', price: '1 000' },
      { name: 'Bulky milk', desc: 'Lait caillé, 2 petits gâteaux', price: '1 500' },
    ],
  },
  {
    id: 'boissons', label: 'Boissons', title: 'Boissons', image: 'cocktails',
    items: [
      { name: 'Jus de fruits naturels', desc: 'Ananas, gingembre, pastèque', price: '1 000' },
      { name: 'Diabolo', desc: 'Menthe, grenadine, cocktail', price: '1 000' },
      { name: 'Granité', desc: 'Menthe, grenadine, banane, oseille', price: '500' },
      { name: 'Smoothie / menthe', desc: 'Ananas, pastèque, mangue', price: '1 500' },
      { name: 'Smoothie au lait', price: '2 000' },
      { name: 'Milkshake', desc: 'Chocolat, vanille, fraise ou café', price: '2 500' },
      { name: 'Mojito prime', price: '3 500' },
      { name: 'Mojito alcoolisé', price: '4 000' },
      { name: 'Eau minérale', price: '500 / 1 000' },
      { name: 'Boissons gazeuses', desc: 'Sprite, Coca-Cola, Fanta, Schweppes', price: '1 000' },
      { name: 'Boissons énergisantes', desc: 'Reactor, Malta vanille, café, malt', price: '1 000 / 1 500' },
      { name: 'Bières', price: '1 000 / 1 500' },
    ],
  },
  {
    id: 'glaces', label: 'Glaces', title: 'Glaces', image: 'glaces',
    items: [
      { name: 'Ice day', desc: '2 boules, vermicelles', price: '1 000' },
      { name: 'Ice time', desc: '2 boules, cornet, vermicelles', price: '1 500' },
      { name: 'Ice age', desc: '3 boules, chocolat, vermicelles, biscuit', price: '2 000' },
    ],
  },
  {
    id: 'supplements', label: 'Suppléments', title: 'Suppléments', image: 'salade',
    items: [
      { name: 'Spaghetti, tenders, fromage, frites de plantain, riz ou emballage', price: '500' },
      { name: 'Poulet, lardons ou bacon', price: '1 000' },
      { name: 'Gésier', price: '1 000' },
      { name: 'Saucisses', price: '1 500' },
      { name: 'Œuf', price: '200' },
    ],
  },
];

export const BEST_DEALS = MENU.find((c) => c.id === 'best-deals')!.items;
export const BOXES = MENU.find((c) => c.id === 'famille')!.items;

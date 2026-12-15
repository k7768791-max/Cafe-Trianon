// Menu categories and the demo menu used to seed Firestore (or local demo mode).
// Prices are in Bahraini Dinar (BHD, 3 decimals). All photos live in /public/images/menu.

export const CATEGORIES = [
  { id: 'breakfast', label: 'Breakfast', french: 'Petit-Déjeuner', icon: '🥐' },
  { id: 'sandwiches', label: 'Sandwiches', french: 'Sandwichs', icon: '🥪' },
  { id: 'cakes', label: 'Cakes', french: 'Gâteaux', icon: '🍰' },
  { id: 'desserts', label: 'Desserts', french: 'Desserts', icon: '🍮' },
  { id: 'coffee', label: 'Coffee', french: 'Café & Boissons', icon: '☕' },
];

export const categoryLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label ?? id;

const img = (path) => `/images/menu/${path}`;

export const SEED_MENU = [
  // ── Breakfast ───────────────────────────────────────────────
  {
    name: 'Quiche Trianon',
    description: 'Our best-selling quiche with spinach, roasted pumpkin and cherry tomatoes, served with baby spinach, walnuts and honey-mustard.',
    price: 3.2, category: 'breakfast', imageUrl: img('breakfast/breakfast-01.jpeg'), featured: true,
  },
  {
    name: 'Croissant aux Œufs Brouillés',
    description: 'Butter croissant topped with soft scrambled eggs and chives, with rosemary-roasted tomatoes.',
    price: 3.5, category: 'breakfast', imageUrl: img('breakfast/breakfast-02.jpeg'), featured: true,
  },
  {
    name: 'Tartine Avocat & Œufs',
    description: 'Toasted rye with sliced avocado, creamy scrambled eggs, fresh coriander and grilled tomatoes.',
    price: 3.4, category: 'breakfast', imageUrl: img('breakfast/breakfast-04.jpeg'),
  },
  {
    name: 'Tour Benedict Feuilletée',
    description: 'Golden puff-pastry round layered with avocado mousse, a poached egg and hollandaise, crowned with rocket and pomegranate.',
    price: 3.8, category: 'breakfast', imageUrl: img('breakfast/breakfast-07.jpeg'),
  },
  {
    name: 'Gaufre Salée à l’Avocat',
    description: 'Savoury herb waffle piped with avocado cream, soft eggs, wild rocket and pomegranate jewels.',
    price: 3.6, category: 'breakfast', imageUrl: img('breakfast/breakfast-08.jpeg'),
  },
  {
    name: 'Tartine Chèvre & Tomates Confites',
    description: 'Sourdough with whipped avocado, crumbled goat cheese, blistered cherry tomatoes and basil.',
    price: 3.3, category: 'breakfast', imageUrl: img('breakfast/breakfast-09.jpeg'),
  },
  {
    name: 'Omelette Parisienne',
    description: 'Three-egg French omelette with sautéed mushrooms, cherry tomatoes and toasted tomato brioche.',
    price: 3.2, category: 'breakfast', imageUrl: img('breakfast/breakfast-10.jpeg'),
  },
  {
    name: 'Corbeille de Croissants',
    description: 'Two all-butter croissants baked this morning, with Normandy butter and house strawberry jam.',
    price: 1.8, category: 'breakfast', imageUrl: img('breakfast/croissants.jpg'),
  },
  {
    name: 'Pain Perdu Brioché',
    description: 'Thick brioche French toast with caramelised banana, blueberries, maple syrup and a dusting of icing sugar.',
    price: 3.4, category: 'breakfast', imageUrl: img('breakfast/pain-perdu.jpg'), featured: true,
  },
  {
    name: 'Œufs Bénédicte au Saumon',
    description: 'Poached eggs and smoked salmon on a toasted English muffin, finished with lemon hollandaise.',
    price: 4.2, category: 'breakfast', imageUrl: img('breakfast/oeufs-benedicte.jpg'),
  },
  {
    name: 'Pancakes Trianon',
    description: 'Fluffy buttermilk pancakes stacked with banana, blueberries and warm honey.',
    price: 3.2, category: 'breakfast', imageUrl: img('breakfast/pancakes.jpg'),
  },

  // ── Sandwiches ──────────────────────────────────────────────
  {
    name: 'Croissant Gratiné au Parmesan',
    description: 'Flaky croissant filled and gratinéed with aged parmesan and parsley, with a walnut and mustard-dressed salad.',
    price: 3.4, category: 'sandwiches', imageUrl: img('sandwiches/sandwich-01.jpeg'), featured: true,
  },
  {
    name: 'Le Jardin',
    description: 'Seeded rye bun with grilled halloumi, crisp apple, butter lettuce and apricot chutney, served with a walnut salad.',
    price: 3.6, category: 'sandwiches', imageUrl: img('sandwiches/sandwich-02.jpeg'),
  },
  {
    name: 'Brie, Miel & Confiture',
    description: 'Warm melting brie with wild rocket and orange marmalade on a sesame rye bun, with fresh grapes.',
    price: 3.8, category: 'sandwiches', imageUrl: img('sandwiches/sandwich-03.jpeg'), featured: true,
  },
  {
    name: 'Club Brioche Fumé',
    description: 'Toasted brioche stacked with smoked beef, baby spinach and tomato, served with a walnut spinach salad.',
    price: 3.9, category: 'sandwiches', imageUrl: img('sandwiches/sandwich-04.jpeg'),
  },
  {
    name: 'Ratatouille Ciabatta',
    description: 'Tomato ciabatta with roasted aubergine, courgette and tomato under parmesan, with honey-mustard greens.',
    price: 3.5, category: 'sandwiches', imageUrl: img('sandwiches/sandwich-05.jpeg'),
  },
  {
    name: 'Baguette Dinde & Emmental',
    description: 'Crusty French baguette with smoked turkey, Emmental, crisp lettuce and Dijon butter.',
    price: 3.2, category: 'sandwiches', imageUrl: img('sandwiches/jambon-beurre.jpg'),
  },
  {
    name: 'Croque Trianon',
    description: 'Golden pressed sandwich of smoked turkey and melted gruyère, served with crème fraîche and herb dip.',
    price: 3.6, category: 'sandwiches', imageUrl: img('sandwiches/croque-monsieur.jpg'),
  },
  {
    name: 'Club au Poulet Fumé',
    description: 'Triple-decker of smoked chicken, beef bacon, tomato and lettuce on toasted country bread.',
    price: 4.1, category: 'sandwiches', imageUrl: img('sandwiches/club-poulet.jpg'),
  },
  {
    name: 'Le Parisien',
    description: 'Rustic ciabatta with beef salami, Swiss cheese, tomato, lettuce and a touch of mayonnaise.',
    price: 3.7, category: 'sandwiches', imageUrl: img('sandwiches/le-parisien.jpg'),
  },

  // ── Cakes ───────────────────────────────────────────────────
  {
    name: 'Framboisier',
    description: 'Light vanilla sponge layered with mousseline cream and fresh raspberries.',
    price: 2.8, category: 'cakes', imageUrl: img('cakes/framboisier.jpg'), featured: true,
  },
  {
    name: 'Opéra',
    description: 'Almond joconde soaked in coffee syrup, layered with coffee buttercream and dark chocolate ganache.',
    price: 2.9, category: 'cakes', imageUrl: img('cakes/opera.jpg'),
  },
  {
    name: 'Macarons Parisiens (6 pcs)',
    description: 'A box of six: rose, pistachio, salted caramel, raspberry, vanilla and violet.',
    price: 3.0, category: 'cakes', imageUrl: img('cakes/macarons.jpg'),
  },
  {
    name: 'Gâteau au Chocolat',
    description: 'Rich dark chocolate layer cake with silky ganache and a touch of fleur de sel.',
    price: 2.6, category: 'cakes', imageUrl: img('cakes/gateau-chocolat.jpg'),
  },
  {
    name: 'Tarte au Citron Meringuée',
    description: 'Crisp sablé tart with tangy lemon curd and torched Italian meringue.',
    price: 2.5, category: 'cakes', imageUrl: img('cakes/tarte-citron.jpg'),
  },
  {
    name: 'Cheesecake aux Myrtilles',
    description: 'Baked vanilla cheesecake on a buttery biscuit base, topped with blueberry compote.',
    price: 2.7, category: 'cakes', imageUrl: img('cakes/cheesecake-myrtilles.jpg'),
  },
  {
    name: 'Chantilly aux Fruits Rouges',
    description: 'Celebration sponge cake covered in Chantilly cream, strawberries, blueberries and raspberries.',
    price: 3.1, category: 'cakes', imageUrl: img('cakes/chantilly-fruits-rouges.jpg'),
  },
  {
    name: 'Gâteau Lavande & Mûres',
    description: 'Lemon sponge with lavender buttercream, crowned with fresh blackberries and edible flowers.',
    price: 3.0, category: 'cakes', imageUrl: img('cakes/lavande-mures.jpg'),
  },
  {
    name: 'Entremets Mangue-Passion',
    description: 'Vanilla mousse cake with a mango and passion-fruit mirror glaze and chocolate shards.',
    price: 3.2, category: 'cakes', imageUrl: img('cakes/entremets-mangue.jpg'),
  },

  // ── Desserts ────────────────────────────────────────────────
  {
    name: 'Pain de Gênes aux Fruits Rouges',
    description: 'Moist almond cake with fresh berries, Chantilly cream and raspberry coulis poured at your table.',
    price: 2.9, category: 'desserts', imageUrl: img('desserts/dessert-01.jpeg'), featured: true,
  },
  {
    name: 'Moelleux au Chocolat',
    description: 'Warm sticky chocolate pudding in toffee sauce with vanilla bean ice cream.',
    price: 2.8, category: 'desserts', imageUrl: img('desserts/dessert-02.jpeg'),
  },
  {
    name: 'Fondant Trianon',
    description: 'Our signature chocolate fondant under warm ganache and crème anglaise, finished with the Trianon chocolate coin.',
    price: 3.2, category: 'desserts', imageUrl: img('desserts/dessert-03.jpeg'), featured: true,
  },
  {
    name: 'Verrine Fraise-Vanille',
    description: 'Silky vanilla panna cotta with macerated strawberries, served in a little glass jar.',
    price: 2.4, category: 'desserts', imageUrl: img('desserts/verrine-fraise.jpg'),
  },
  {
    name: 'Tiramisu Maison',
    description: 'Mascarpone cream, espresso-soaked savoiardi and a dusting of cocoa.',
    price: 2.7, category: 'desserts', imageUrl: img('desserts/tiramisu.jpg'),
  },
  {
    name: 'Crêpes Suzette',
    description: 'Thin French crêpes in a buttery orange and caramel sauce, served with fresh orange.',
    price: 2.6, category: 'desserts', imageUrl: img('desserts/crepes-suzette.jpg'),
  },
  {
    name: 'Crêpes aux Fruits Rouges',
    description: 'Folded crêpes with whipped cream, fresh strawberries and raspberries.',
    price: 2.6, category: 'desserts', imageUrl: img('desserts/crepes-fruits-rouges.jpg'),
  },
  {
    name: 'Brownie Fondant',
    description: 'Gooey dark-chocolate brownie with a crackled top, served warm.',
    price: 2.2, category: 'desserts', imageUrl: img('desserts/brownie.jpg'),
  },
  {
    name: 'Glace Vanille & Caramel',
    description: 'Madagascar vanilla ice cream with warm salted caramel and a crisp tuile.',
    price: 2.3, category: 'desserts', imageUrl: img('desserts/glace-caramel.jpg'),
  },
  {
    name: 'Chocolat Liégeois',
    description: 'Chocolate ice cream sundae layered with chocolate sauce, cookie crumble and whipped cream.',
    price: 2.9, category: 'desserts', imageUrl: img('desserts/chocolat-liegeois.jpg'),
  },

  // ── Coffee & drinks ─────────────────────────────────────────
  {
    name: 'Latte Rose',
    description: 'Velvety latte with a hint of rose, served in our signature blush porcelain cup.',
    price: 1.9, category: 'coffee', imageUrl: img('coffee/coffee-01.jpeg'), featured: true,
  },
  {
    name: 'Coco-Ananas Frappé',
    description: 'Iced coconut and pineapple mocktail shaken with fresh mint.',
    price: 2.2, category: 'coffee', imageUrl: img('coffee/coffee-02.jpeg'),
  },
  {
    name: 'Espresso',
    description: 'A short, intense shot of our house single-origin roast.',
    price: 0.9, category: 'coffee', imageUrl: img('coffee/espresso.jpg'),
  },
  {
    name: 'Cappuccino',
    description: 'Espresso with steamed milk and a deep cap of silky foam.',
    price: 1.6, category: 'coffee', imageUrl: img('coffee/cappuccino.jpg'),
  },
  {
    name: 'Café au Lait',
    description: 'The Parisian morning classic: filter coffee with warm milk, served with a butter cookie.',
    price: 1.5, category: 'coffee', imageUrl: img('coffee/cafe-au-lait.jpg'),
  },
  {
    name: 'Chocolat Chaud Viennois',
    description: 'Thick dark hot chocolate topped with whipped cream.',
    price: 1.8, category: 'coffee', imageUrl: img('coffee/chocolat-chaud.jpg'),
  },
  {
    name: 'Flat White',
    description: 'Double ristretto with velvety micro-foamed milk.',
    price: 1.7, category: 'coffee', imageUrl: img('coffee/flat-white.jpg'),
  },
  {
    name: 'Café Glacé à la Vanille',
    description: 'Cold espresso over ice with fresh milk and Madagascar vanilla syrup.',
    price: 1.9, category: 'coffee', imageUrl: img('coffee/cafe-glace.jpg'),
  },
  {
    name: 'Thé Earl Grey',
    description: 'Fragrant bergamot black tea, brewed in a glass teapot for two cups.',
    price: 1.4, category: 'coffee', imageUrl: img('coffee/the-earl-grey.jpg'),
  },
  {
    name: 'Thé Glacé Pêche-Citron',
    description: 'House-brewed iced tea with white peach, fresh lime and mint.',
    price: 1.6, category: 'coffee', imageUrl: img('coffee/the-glace-peche.jpg'),
  },
].map((item, i) => ({ available: true, featured: false, ...item, createdAt: Date.now() - i * 60000 }));

export const PLACEHOLDER_IMG = '/images/placeholder.svg';

// ── Upgrading an existing stored menu ─────────────────────────
// Earlier versions of the demo menu used SVG drawings and remote Unsplash links.
const isOldSeedImage = (url = '') =>
  /^\/images\/menu\/cakes\/.+\.svg$/.test(url) || url.startsWith('https://images.unsplash.com/');

// Items renamed since the first version (old name → new name).
const RENAMED = {
  fraisier: 'Framboisier',
  'crème brûlée à la vanille': 'Verrine Fraise-Vanille',
};

/**
 * Works out how to bring a stored menu up to date with SEED_MENU without duplicates:
 * adds missing items, and swaps old demo images/names only on items an admin hasn't changed.
 */
export function planMenuSync(existing) {
  const key = (n) => n.trim().toLowerCase();
  const byName = new Map(existing.map((m) => [key(m.name), m]));
  const updates = [];
  const handled = new Set();

  existing.forEach((m) => {
    const newName = RENAMED[key(m.name)];
    if (newName && isOldSeedImage(m.imageUrl) && !byName.has(key(newName))) {
      const seed = SEED_MENU.find((s) => s.name === newName);
      updates.push({ id: m.id, patch: { name: seed.name, description: seed.description, imageUrl: seed.imageUrl } });
      handled.add(key(newName));
    }
  });

  const adds = [];
  SEED_MENU.forEach((seed) => {
    const k = key(seed.name);
    if (handled.has(k)) return;
    const found = byName.get(k);
    if (!found) adds.push(seed);
    else if (isOldSeedImage(found.imageUrl) && found.imageUrl !== seed.imageUrl) {
      updates.push({ id: found.id, patch: { imageUrl: seed.imageUrl } });
    }
  });
  return { adds, updates };
}

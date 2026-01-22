export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price?: string;
  image: string;
  category: string;
  halal?: boolean;
  highlight?: boolean;
}

export const menuCategories = [
  { id: 'specialites', name: 'Nos Spécialités', icon: '🍕' },
  { id: 'pizzas', name: 'Pizzas', icon: '🍕' },
  { id: 'cafes', name: 'Cafés & Boissons', icon: '☕' },
  { id: 'cocktails', name: 'Cocktails & Apéritifs', icon: '🍹' },
  { id: 'plats', name: 'Plats Halal', icon: '🍽️' },
  { id: 'desserts', name: 'Desserts Maison', icon: '🍰' },
];

export const menuItems: MenuItem[] = [
  // Spécialités
  {
    id: 'pizza-napolitaine',
    name: 'Pizza Napolitaine',
    description: 'Tomate San Marzano, mozzarella di bufala, basilic frais, huile d\'olive extra vierge',
    price: '8.500 FCFA',
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=800',
    category: 'specialites',
    highlight: true,
  },
  {
    id: 'pizza-poulet-bbq',
    name: 'Pizza Poulet Barbecue',
    description: 'Sauce BBQ maison, poulet mariné, oignons rouges, mozzarella, coriandre fraîche',
    price: '9.000 FCFA',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800',
    category: 'specialites',
    halal: true,
    highlight: true,
  },
  {
    id: 'pizza-dakaroise',
    name: 'Pizza Dakaroise',
    description: 'Notre création spéciale: poisson fumé, légumes locaux, sauce yassa, fromage fondant',
    price: '10.500 FCFA',
    image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=800',
    category: 'specialites',
    halal: true,
    highlight: true,
  },
  {
    id: 'pizza-reine',
    name: 'Pizza Reine',
    description: 'Jambon de qualité, champignons frais, mozzarella, tomate, origan',
    price: '8.000 FCFA',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800',
    category: 'specialites',
    highlight: true,
  },

  // Autres pizzas
  {
    id: 'pizza-margherita',
    name: 'Pizza Margherita',
    description: 'La classique: tomate, mozzarella, basilic',
    price: '6.500 FCFA',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800',
    category: 'pizzas',
  },
  {
    id: 'pizza-4-fromages',
    name: 'Pizza 4 Fromages',
    description: 'Mozzarella, gorgonzola, parmesan, chèvre',
    price: '9.500 FCFA',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',
    category: 'pizzas',
  },
  {
    id: 'pizza-vegetarienne',
    name: 'Pizza Végétarienne',
    description: 'Légumes grillés de saison, mozzarella, pesto',
    price: '8.000 FCFA',
    image: 'https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=800',
    category: 'pizzas',
    halal: true,
  },

  // Cafés et Boissons
  {
    id: 'espresso',
    name: 'Espresso',
    description: 'Café italien pur arabica, intense et aromatique',
    price: '1.500 FCFA',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800',
    category: 'cafes',
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    description: 'Espresso, lait mousseux, touche de cacao',
    price: '2.500 FCFA',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800',
    category: 'cafes',
  },
  {
    id: 'cafe-latte',
    name: 'Café Latte',
    description: 'Espresso doux avec lait vaporisé',
    price: '2.500 FCFA',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800',
    category: 'cafes',
  },

  // Cocktails
  {
    id: 'mojito',
    name: 'Mojito',
    description: 'Menthe fraîche, citron vert, eau gazeuse',
    price: '3.500 FCFA',
    image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800',
    category: 'cocktails',
  },
  {
    id: 'smoothie-tropical',
    name: 'Smoothie Tropical',
    description: 'Mangue, ananas, banane, jus d\'orange',
    price: '3.000 FCFA',
    image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=800',
    category: 'cocktails',
  },

  // Plats Halal
  {
    id: 'lasagne',
    name: 'Lasagne Maison',
    description: 'Viande halal, sauce tomate, béchamel, fromage gratinée',
    price: '7.500 FCFA',
    image: 'https://images.unsplash.com/photo-1619895092538-128341789043?w=800',
    category: 'plats',
    halal: true,
  },
  {
    id: 'pasta-carbonara',
    name: 'Pasta Carbonara',
    description: 'Pâtes fraîches, sauce crémeuse, viande halal',
    price: '6.500 FCFA',
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800',
    category: 'plats',
    halal: true,
  },

  // Desserts
  {
    id: 'tiramisu',
    name: 'Tiramisu Maison',
    description: 'Le véritable tiramisu italien fait maison, mascarpone, café, cacao',
    price: '3.500 FCFA',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800',
    category: 'desserts',
    highlight: true,
  },
  {
    id: 'panna-cotta',
    name: 'Panna Cotta',
    description: 'Crème italienne, coulis de fruits rouges',
    price: '3.000 FCFA',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800',
    category: 'desserts',
  },
  {
    id: 'gelato',
    name: 'Gelato Artisanal',
    description: 'Glace italienne maison, parfums variés',
    price: '2.500 FCFA',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800',
    category: 'desserts',
  },
];

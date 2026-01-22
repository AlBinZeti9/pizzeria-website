import { Metadata } from 'next';
import { restaurantInfo } from '@/data/restaurant';

export const metadata: Metadata = {
  title: 'Menu',
  description: 'Découvrez notre menu de pizzas au feu de bois, plats italiens, desserts maison et boissons. Cuisine italienne authentique à Dakar.',
  openGraph: {
    title: `Menu | ${restaurantInfo.name}`,
    description: 'Découvrez notre menu de pizzas au feu de bois, plats italiens, desserts maison et boissons.',
  },
};

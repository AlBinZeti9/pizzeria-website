export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  platform: 'Google' | 'Instagram' | 'Facebook';
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Amadou Diallo',
    rating: 5,
    comment: 'Meilleure pizza de Dakar sans aucun doute ! La pâte est fine et croustillante, les ingrédients sont frais. Le cadre face à la mer est magnifique.',
    date: '2024-01-15',
    platform: 'Google',
  },
  {
    id: '2',
    name: 'Sophie Laurent',
    rating: 5,
    comment: 'Un vrai voyage en Italie ! Le tiramisu est à tomber. Service rapide et chaleureux. Je recommande vivement.',
    date: '2024-01-10',
    platform: 'Google',
  },
  {
    id: '3',
    name: 'Ibrahima Seck',
    rating: 5,
    comment: 'Excellente découverte ! Les pizzas sont authentiques, cuites au feu de bois. L\'équipe est très accueillante.',
    date: '2024-01-08',
    platform: 'Facebook',
  },
  {
    id: '4',
    name: 'Marie Dupont',
    rating: 5,
    comment: 'Qualité exceptionnelle ! Le café est excellent et les desserts maison sont délicieux. L\'ambiance est parfaite.',
    date: '2024-01-05',
    platform: 'Google',
  },
  {
    id: '5',
    name: 'Ousmane Ba',
    rating: 5,
    comment: 'Pizza Dakaroise incroyable ! Mélange parfait entre tradition italienne et saveurs locales. Bravo !',
    date: '2024-01-02',
    platform: 'Instagram',
  },
  {
    id: '6',
    name: 'Claire Martin',
    rating: 5,
    comment: 'Service impeccable, nourriture délicieuse, vue magnifique. Un endroit parfait pour un dîner en famille ou entre amis.',
    date: '2023-12-28',
    platform: 'Google',
  },
  {
    id: '7',
    name: 'Moussa Ndiaye',
    rating: 5,
    comment: 'Je commande régulièrement via WhatsApp, toujours rapide et bien emballé. Les pizzas arrivent chaudes et délicieuses !',
    date: '2023-12-20',
    platform: 'Google',
  },
  {
    id: '8',
    name: 'Julie Benoit',
    rating: 4,
    comment: 'Très bon restaurant, pizza excellente. Petit bémol sur l\'attente en weekend mais ça vaut le coup !',
    date: '2023-12-15',
    platform: 'Facebook',
  },
];

export const averageRating = 4.9;
export const totalReviews = 155;

export const restaurantInfo = {
  name: 'ANIMA PIZZERIA',
  tagline: 'L\'Italie à Dakar, face à l\'océan',
  description: 'Restaurant italien authentique spécialisé dans les pizzas au feu de bois avec vue sur l\'océan Atlantique',
  
  contact: {
    phone: '+221 78 173 57 22',
    phoneDisplay: '78 173 57 22',
    email: 'animadelapizza@gmail.com',
    whatsapp: '221781735722',
  },
  
  location: {
    address: 'Plage de Yoff - BCEAO',
    coordinates: 'QG6Q+Q29',
    city: 'Dakar',
    postalCode: '12000',
    country: 'Sénégal',
    mapUrl: 'https://www.google.com/maps/place/QG6Q%2BQ29,+Dakar+12000',
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3858.123456789!2d-17.123456789!3d14.789012345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDQ3JzIwLjQiTiAxN8KwMDcnMjQuNCJX!5e0!3m2!1sen!2ssn!4v1234567890',
  },
  
  hours: {
    display: 'Ouvert tous les jours',
    closing: '00:30',
    weekdays: { open: '11:00', close: '00:30' },
    weekend: { open: '11:00', close: '00:30' },
  },
  
  social: {
    instagram: {
      handle: '@animapizzeria_dakar',
      url: 'https://www.instagram.com/animapizzeria_dakar',
    },
    facebook: {
      name: 'Anima Pizzeria',
      url: 'https://www.facebook.com/animapizzeria',
    },
  },
  
  services: [
    {
      id: 'dine-in',
      name: 'Repas sur place',
      icon: '🍽️',
      description: 'Profitez de notre terrasse avec vue sur l\'océan',
    },
    {
      id: 'takeaway',
      name: 'Vente à emporter',
      icon: '🛍️',
      description: 'Commandez et récupérez vos plats préparés',
    },
    {
      id: 'delivery',
      name: 'Livraison',
      icon: '🚗',
      description: 'Livraison rapide avec ou sans contact',
    },
    {
      id: 'drive',
      name: 'Drive',
      icon: '🚘',
      description: 'Service drive disponible',
    },
    {
      id: 'catering',
      name: 'Traiteur',
      icon: '🎉',
      description: 'Service traiteur pour vos événements',
    },
  ],
  
  highlights: [
    {
      id: 'wood-fire',
      title: 'Pizza au Feu de Bois',
      description: 'Cuisson traditionnelle au four à bois',
      icon: '🔥',
    },
    {
      id: 'fresh',
      title: 'Ingrédients Frais',
      description: 'Produits sélectionnés avec soin',
      icon: '🌿',
    },
    {
      id: 'thin-crust',
      title: 'Pâte Fine',
      description: 'Recette napolitaine authentique',
      icon: '🍕',
    },
    {
      id: 'coffee',
      title: 'Café Excellent',
      description: 'Espresso italien authentique',
      icon: '☕',
    },
    {
      id: 'desserts',
      title: 'Desserts Maison',
      description: 'Tiramisu et desserts italiens',
      icon: '🍰',
    },
    {
      id: 'ocean-view',
      title: 'Vue sur l\'Océan',
      description: 'Cadre magnifique face à la mer',
      icon: '🌊',
    },
  ],
  
  ambiance: ['Décontractée', 'Branchée', 'Calme', 'Familiale'],
};

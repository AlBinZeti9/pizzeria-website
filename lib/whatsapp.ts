import { restaurantInfo } from '@/data/restaurant';

export function createWhatsAppLink(message: string): string {
  const phoneNumber = restaurantInfo.contact.whatsapp;
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
}

export const whatsappMessages = {
  order: 'Bonjour, je voudrais commander...',
  reservation: 'Bonjour, je souhaite réserver une table pour...',
  menu: 'Bonjour, j\'aimerais voir le menu complet',
  catering: 'Bonjour, je suis intéressé par vos services traiteur pour...',
  general: 'Bonjour, j\'ai une question...',
};

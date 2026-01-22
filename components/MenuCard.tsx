import Image from 'next/image';
import { MenuItem } from '@/data/menu';
import { MessageCircle } from 'lucide-react';
import { createWhatsAppLink } from '@/lib/whatsapp';

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  const orderMessage = `Bonjour, je voudrais commander: ${item.name}${item.price ? ` (${item.price})` : ''}`;

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col">
      <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
        />
        {item.highlight && (
          <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            Spécialité
          </div>
        )}
        {item.halal && (
          <div className="absolute top-3 left-3 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full">
            Halal
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
        <p className="text-gray-600 text-sm mb-4 flex-grow">{item.description}</p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
          {item.price && (
            <span className="text-2xl font-bold text-blue-600">{item.price}</span>
          )}
          <a
            href={createWhatsAppLink(orderMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
          >
            <MessageCircle className="w-4 h-4" />
            Commander
          </a>
        </div>
      </div>
    </div>
  );
}

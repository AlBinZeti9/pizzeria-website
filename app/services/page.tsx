import Image from 'next/image';
import { restaurantInfo } from '@/data/restaurant';
import { createWhatsAppLink, whatsappMessages } from '@/lib/whatsapp';
import { MessageCircle, Calendar } from 'lucide-react';

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-20">
      <section className="bg-gradient-to-br from-green-600 to-teal-600 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Nos Services
          </h1>
          <p className="text-xl md:text-2xl text-green-100">
            À votre service, pour tous vos besoins
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {restaurantInfo.services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-8 text-center">
                  <div className="text-6xl mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-white">{service.name}</h3>
                </div>
                <div className="p-6">
                  <p className="text-gray-700 text-lg text-center">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Notre Espace
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200"
                alt="Terrasse du restaurant"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Repas sur Place
              </h3>
              <p className="text-lg text-gray-700 mb-4">
                Profitez de notre magnifique terrasse avec vue sur l&apos;océan Atlantique. 
                Un cadre idéal pour savourer nos pizzas au feu de bois dans une 
                ambiance décontractée et conviviale.
              </p>
              <ul className="space-y-3 text-gray-700 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Terrasse avec vue mer</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Ambiance décontractée et branchée</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Cadre calme et familial</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Parfait pour les groupes</span>
                </li>
              </ul>
              <a
                href={createWhatsAppLink(whatsappMessages.reservation)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                <Calendar className="w-5 h-5" />
                Réserver une Table
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Livraison Rapide
              </h3>
              <p className="text-lg text-gray-700 mb-4">
                Commandez vos pizzas préférées et recevez-les chaudes chez vous. 
                Nous proposons une livraison rapide avec ou sans contact pour votre 
                sécurité et votre confort.
              </p>
              <ul className="space-y-3 text-gray-700 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Livraison rapide dans Dakar</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Pizzas chaudes garanties</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Option sans contact disponible</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  <span>Commande facile via WhatsApp</span>
                </li>
              </ul>
              <a
                href={createWhatsAppLink(whatsappMessages.order)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                <MessageCircle className="w-5 h-5" />
                Commander Maintenant
              </a>
            </div>

            <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden order-1 lg:order-2">
              <Image
                src="https://images.unsplash.com/photo-1526367790999-0150786686a2?w=1200"
                alt="Livraison à domicile"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Service Traiteur
              </h2>
              <p className="text-xl text-orange-100 mb-6">
                Organisez vos événements avec nos délicieuses pizzas italiennes. 
                Parfait pour les anniversaires, mariages, événements d&apos;entreprise 
                et toutes vos célébrations.
              </p>
              <ul className="space-y-3 text-orange-100 mb-8">
                <li className="flex items-start gap-2">
                  <span className="text-white font-bold">✓</span>
                  <span>Menus personnalisés</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white font-bold">✓</span>
                  <span>Service professionnel</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white font-bold">✓</span>
                  <span>Capacité pour grands groupes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white font-bold">✓</span>
                  <span>Devis sur mesure</span>
                </li>
              </ul>
              <a
                href={createWhatsAppLink(whatsappMessages.catering)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-orange-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors font-semibold text-lg"
              >
                <MessageCircle className="w-6 h-6" />
                Demander un Devis
              </a>
            </div>

            <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1555244162-803834f70033?w=1200"
                alt="Service traiteur"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Horaires d&apos;Ouverture
          </h2>
          <div className="bg-gray-50 rounded-2xl p-8 mb-8">
            <p className="text-2xl font-semibold text-gray-900 mb-4">
              {restaurantInfo.hours.display}
            </p>
            <p className="text-xl text-gray-700">
              11h00 - {restaurantInfo.hours.closing}
            </p>
          </div>
          <p className="text-lg text-gray-600">
            Nous sommes là pour vous servir tous les jours de la semaine, 
            y compris les weekends et jours fériés.
          </p>
        </div>
      </section>
    </div>
  );
}

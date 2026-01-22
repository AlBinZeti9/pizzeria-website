import Hero from '@/components/Hero';
import Image from 'next/image';
import Link from 'next/link';
import { restaurantInfo } from '@/data/restaurant';
import { menuItems } from '@/data/menu';
import { testimonials, averageRating, totalReviews } from '@/data/testimonials';
import MenuCard from '@/components/MenuCard';
import TestimonialCard from '@/components/TestimonialCard';
import { Star, ArrowRight } from 'lucide-react';
import { createWhatsAppLink, whatsappMessages } from '@/lib/whatsapp';

export default function Home() {
  const featuredItems = menuItems.filter((item) => item.highlight);
  const featuredTestimonials = testimonials.slice(0, 3);

  return (
    <>
      <Hero />

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Pourquoi ANIMA PIZZERIA ?
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Une expérience culinaire italienne authentique au cœur de Dakar
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {restaurantInfo.highlights.map((highlight) => (
              <div
                key={highlight.id}
                className="text-center p-6 rounded-xl bg-gray-50 hover:bg-blue-50 transition-colors"
              >
                <div className="text-5xl mb-4">{highlight.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {highlight.title}
                </h3>
                <p className="text-gray-600">{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Nos Spécialités
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez nos pizzas au feu de bois et nos plats italiens authentiques
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold"
            >
              Voir le Menu Complet
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=1200"
                alt="Four à bois traditionnel"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                L&apos;Art de la Pizza Napolitaine
              </h2>
              <p className="text-lg md:text-xl mb-6 text-blue-50">
                Nous cuisons nos pizzas dans un authentique four à bois, respectant 
                la tradition napolitaine séculaire. Chaque pizza est préparée avec 
                passion et savoir-faire.
              </p>
              <p className="text-lg md:text-xl mb-8 text-blue-50">
                Notre pâte repose 48 heures pour une texture parfaite, nos tomates 
                San Marzano sont importées d&apos;Italie, et notre mozzarella di bufala 
                est de première qualité.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
              >
                Notre Histoire
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-8 h-8 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <span className="text-3xl font-bold text-gray-900">
                {averageRating}/5
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Ce Que Disent Nos Clients
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              {totalReviews} avis clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredTestimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/testimonials"
              className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-lg hover:bg-gray-800 transition-colors text-lg font-semibold"
            >
              Voir Tous les Avis
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Commandez Dès Maintenant !
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            Contactez-nous sur WhatsApp pour commander vos pizzas préférées
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={createWhatsAppLink(whatsappMessages.order)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition-all transform hover:scale-105 text-lg font-semibold shadow-lg"
            >
              Commander via WhatsApp
            </a>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 text-lg font-semibold shadow-lg"
            >
              Réserver une Table
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

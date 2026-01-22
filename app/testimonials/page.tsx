import { testimonials, averageRating, totalReviews } from '@/data/testimonials';
import TestimonialCard from '@/components/TestimonialCard';
import { Star, Instagram, Facebook } from 'lucide-react';
import { restaurantInfo } from '@/data/restaurant';

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen pt-20">
      <section className="bg-gradient-to-br from-yellow-500 to-orange-600 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-10 h-10 md:w-12 md:h-12 fill-white text-white" />
              ))}
            </div>
            <span className="text-4xl md:text-5xl font-bold ml-2">{averageRating}/5</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Avis de Nos Clients
          </h1>
          <p className="text-xl md:text-2xl text-yellow-100">
            {totalReviews} clients satisfaits ont partagé leur expérience
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 md:p-12 mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
              Ce Qui Revient Le Plus Souvent
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 text-center">
                <div className="text-4xl mb-3">🍕</div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Qualité Exceptionnelle
                </h3>
                <p className="text-gray-600">
                  Nos clients adorent la qualité de nos pizzas au feu de bois
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 text-center">
                <div className="text-4xl mb-3">😊</div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Service Chaleureux
                </h3>
                <p className="text-gray-600">
                  Un accueil convivial et un service attentionné
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 text-center">
                <div className="text-4xl mb-3">⚡</div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Rapidité
                </h3>
                <p className="text-gray-600">
                  Service rapide sans compromettre la qualité
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Suivez-nous sur les Réseaux Sociaux
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Découvrez plus d&apos;avis et de photos de nos délicieuses pizzas
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={restaurantInfo.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all font-semibold text-lg shadow-lg"
            >
              <Instagram className="w-6 h-6" />
              {restaurantInfo.social.instagram.handle}
            </a>
            <a
              href={restaurantInfo.social.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all font-semibold text-lg shadow-lg"
            >
              <Facebook className="w-6 h-6" />
              {restaurantInfo.social.facebook.name}
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Partagez Votre Expérience
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Votre avis compte beaucoup pour nous ! Partagez votre expérience 
            sur nos réseaux sociaux ou Google.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <span className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full text-lg">
              #AnimaPizzeria
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full text-lg">
              #PizzaDakar
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full text-lg">
              #YoffBeach
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

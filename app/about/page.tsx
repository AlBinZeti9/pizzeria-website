import Image from 'next/image';
import { restaurantInfo } from '@/data/restaurant';
import { Flame, Heart, Users, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      <section className="bg-gradient-to-br from-orange-600 to-red-600 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Notre Histoire
          </h1>
          <p className="text-xl md:text-2xl text-orange-100">
            La passion italienne au cœur de Dakar
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-64 md:h-96 lg:h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1555992336-fb0d29498b13?w=1200"
                alt="Restaurant italien authentique"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                L&apos;Authenticité Italienne à Dakar
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                ANIMA PIZZERIA est né d&apos;une passion profonde pour la cuisine italienne 
                authentique et le désir de partager cette tradition culinaire avec 
                la communauté dakaroise.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Situé sur la magnifique Plage de Yoff, face à l&apos;océan Atlantique, 
                notre restaurant offre une expérience unique où la tradition napolitaine 
                rencontre l&apos;hospitalité sénégalaise.
              </p>
              <p className="text-lg text-gray-700">
                Chaque pizza est préparée avec des ingrédients soigneusement sélectionnés, 
                une pâte fermentée 48 heures et cuite dans notre four à bois traditionnel 
                à plus de 400°C.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Nos Valeurs
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
                <Flame className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Tradition
              </h3>
              <p className="text-gray-600">
                Respect des méthodes de cuisson traditionnelles au feu de bois
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Heart className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Passion
              </h3>
              <p className="text-gray-600">
                Amour de la cuisine italienne transmis dans chaque plat
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <Award className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Qualité
              </h3>
              <p className="text-gray-600">
                Ingrédients frais et de première qualité sélectionnés avec soin
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Convivialité
              </h3>
              <p className="text-gray-600">
                Accueil chaleureux et ambiance familiale
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Notre Four à Bois
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                Le cœur de notre pizzeria est notre authentique four à bois napolitain. 
                Construit selon les traditions italiennes, il atteint des températures 
                de 430°C, permettant une cuisson parfaite en 90 secondes.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Cette cuisson rapide à haute température donne à nos pizzas leur 
                caractéristique unique : une pâte moelleuse à l&apos;intérieur, 
                croustillante à l&apos;extérieur, avec ces délicieuses bulles légèrement 
                carbonisées.
              </p>
              <p className="text-lg text-gray-700">
                C&apos;est cette technique ancestrale qui fait toute la différence et 
                qui nous permet d&apos;offrir une véritable pizza napolitaine à Dakar.
              </p>
            </div>

            <div className="relative h-64 md:h-96 lg:h-[500px] rounded-2xl overflow-hidden order-1 lg:order-2">
              <Image
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200"
                alt="Four à bois traditionnel"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {restaurantInfo.tagline}
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Venez découvrir notre passion pour la cuisine italienne authentique 
            dans un cadre exceptionnel face à l&apos;océan.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {restaurantInfo.ambiance.map((mood) => (
              <span
                key={mood}
                className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full text-lg"
              >
                {mood}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

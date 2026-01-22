'use client';

import Image from 'next/image';
import { MessageCircle, Menu as MenuIcon } from 'lucide-react';
import { createWhatsAppLink, whatsappMessages } from '@/lib/whatsapp';
import { restaurantInfo } from '@/data/restaurant';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1920"
          alt="Pizza au feu de bois"
          fill
          className="object-cover"
          priority
          quality={90}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white pt-20 pb-12">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 animate-fade-in">
          {restaurantInfo.name}
        </h1>
        <p className="text-xl sm:text-2xl md:text-3xl mb-6 md:mb-8 font-light">
          {restaurantInfo.tagline}
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8 md:mb-12">
          {restaurantInfo.highlights.slice(0, 5).map((highlight) => (
            <div
              key={highlight.id}
              className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm md:text-base"
            >
              <span className="mr-2">{highlight.icon}</span>
              {highlight.title}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 mb-8 md:mb-12">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className="w-6 h-6 md:w-8 md:h-8 fill-yellow-400"
                viewBox="0 0 20 20"
              >
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
            ))}
          </div>
          <span className="text-lg md:text-xl font-semibold ml-2">
            4,9/5 <span className="text-base md:text-lg font-normal">(155 avis)</span>
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={createWhatsAppLink(whatsappMessages.order)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition-all transform hover:scale-105 text-lg font-semibold shadow-lg"
          >
            <MessageCircle className="w-6 h-6" />
            Commander en Ligne
          </a>
          <Link
            href="/menu"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 text-lg font-semibold shadow-lg"
          >
            <MenuIcon className="w-6 h-6" />
            Voir le Menu
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-8 h-8 text-white"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
}

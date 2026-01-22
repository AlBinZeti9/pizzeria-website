import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';
import { restaurantInfo } from '@/data/restaurant';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <div>
            <h3 className="text-white text-xl font-bold mb-4">
              {restaurantInfo.name}
            </h3>
            <p className="text-sm mb-4">{restaurantInfo.tagline}</p>
            <p className="text-sm">{restaurantInfo.description}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-white transition-colors text-sm">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-white transition-colors text-sm">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors text-sm">
                  À Propos
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-white transition-colors text-sm">
                  Avis
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  {restaurantInfo.location.address}<br />
                  {restaurantInfo.location.city} {restaurantInfo.location.postalCode}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a
                  href={`tel:${restaurantInfo.contact.phone}`}
                  className="hover:text-white transition-colors text-sm"
                >
                  {restaurantInfo.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a
                  href={`mailto:${restaurantInfo.contact.email}`}
                  className="hover:text-white transition-colors text-sm"
                >
                  {restaurantInfo.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  {restaurantInfo.hours.display}<br />
                  Ferme à {restaurantInfo.hours.closing}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Suivez-nous</h4>
            <div className="flex gap-4">
              <a
                href={restaurantInfo.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-gray-800 hover:bg-blue-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href={restaurantInfo.social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-gray-800 hover:bg-blue-600 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-6 h-6" />
              </a>
            </div>
            <div className="mt-6">
              <h4 className="text-white font-semibold mb-2">Horaires</h4>
              <p className="text-sm">
                Lundi - Dimanche<br />
                {restaurantInfo.hours.weekdays.open} - {restaurantInfo.hours.weekdays.close}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
          <p>
            &copy; {currentYear} {restaurantInfo.name}. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}

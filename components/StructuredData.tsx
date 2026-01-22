import { restaurantInfo } from '@/data/restaurant';
import { averageRating, totalReviews } from '@/data/testimonials';

export default function StructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: restaurantInfo.name,
    description: restaurantInfo.description,
    image: 'https://animapizzeria.com/images/og-image.jpg',
    servesCuisine: ['Italian', 'Pizza', 'Mediterranean'],
    priceRange: '$$',
    telephone: restaurantInfo.contact.phone,
    email: restaurantInfo.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: restaurantInfo.location.address,
      addressLocality: restaurantInfo.location.city,
      postalCode: restaurantInfo.location.postalCode,
      addressCountry: 'SN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '14.789012',
      longitude: '-17.123456',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '11:00',
        closes: '00:30',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: averageRating.toString(),
      reviewCount: totalReviews.toString(),
      bestRating: '5',
      worstRating: '1',
    },
    paymentAccepted: 'Cash, Credit Card, Mobile Payment',
    acceptsReservations: 'True',
    hasMenu: 'https://animapizzeria.com/menu',
    sameAs: [
      restaurantInfo.social.instagram.url,
      restaurantInfo.social.facebook.url,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

import { Metadata } from 'next';
import { restaurantInfo } from '@/data/restaurant';

export function generatePageMetadata({
  title,
  description,
  path = '',
  image = '/images/og-image.jpg',
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
}): Metadata {
  const siteName = restaurantInfo.name;
  const fullTitle = title === siteName ? title : `${title} | ${siteName}`;
  const url = `https://animapizzeria.com${path}`;

  return {
    title: fullTitle,
    description,
    keywords: [
      'pizza Dakar',
      'restaurant italien Dakar',
      'pizza feu de bois',
      'pizzeria Yoff',
      'restaurant Yoff',
      'pizza halal Dakar',
      'livraison pizza Dakar',
      'tiramisu Dakar',
      'café italien Dakar',
      'restaurant vue mer Dakar',
    ],
    authors: [{ name: siteName }],
    creator: siteName,
    publisher: siteName,
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'fr_SN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

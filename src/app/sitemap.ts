import type { MetadataRoute } from 'next';
import { getCanonicalUrl } from '@/lib/seo/site-config';
import { POPULAR_FLIGHT_ROUTES } from '@/lib/seo/flight-routes';
import {
  POPULAR_BUS_ROUTES,
  POPULAR_TRAIN_ROUTES,
} from '@/lib/seo/transport-routes';
import { HOTEL_CITIES_SEO } from '@/lib/seo/hotel-cities';

const LAST_CONTENT_UPDATE = new Date('2026-12-30T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  // Public indexable routes matching exact canonical URLs (no redirects, 200 OK)
  const staticRoutes: {
    path: string;
    changeFrequency: 'daily' | 'weekly' | 'monthly';
    priority: number;
  }[] = [
    { path: '/', changeFrequency: 'daily', priority: 1.0 },
    { path: '/flights', changeFrequency: 'daily', priority: 0.9 },
    { path: '/hotel', changeFrequency: 'daily', priority: 0.9 },
    { path: '/train', changeFrequency: 'daily', priority: 0.8 },
    { path: '/bus', changeFrequency: 'daily', priority: 0.8 },
    { path: '/about', changeFrequency: 'weekly', priority: 0.7 },
    { path: '/guide', changeFrequency: 'weekly', priority: 0.7 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.6 },
    { path: '/terms', changeFrequency: 'monthly', priority: 0.5 },
  ];

  const flightRouteEntries: MetadataRoute.Sitemap = POPULAR_FLIGHT_ROUTES.map(
    (route) => ({
      url: getCanonicalUrl(`/flights/${route.origin}-${route.destination}`),
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: 'daily',
      priority: route.tier === 1 ? 0.85 : 0.75,
    }),
  );

  const busRouteEntries: MetadataRoute.Sitemap = POPULAR_BUS_ROUTES.map(
    (route) => ({
      url: getCanonicalUrl(`/bus/${route.origin}-${route.destination}`),
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: 'daily',
      priority: route.tier === 1 ? 0.8 : 0.7,
    }),
  );

  const trainRouteEntries: MetadataRoute.Sitemap = POPULAR_TRAIN_ROUTES.map(
    (route) => ({
      url: getCanonicalUrl(`/train/${route.origin}-${route.destination}`),
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: 'daily',
      priority: route.tier === 1 ? 0.8 : 0.7,
    }),
  );

  const hotelCityEntries: MetadataRoute.Sitemap = HOTEL_CITIES_SEO.map(
    (city) => ({
      url: getCanonicalUrl(`/hotel/${city.slug}`),
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: 'daily',
      priority: city.tier === 1 ? 0.85 : 0.75,
    }),
  );

  return [
    ...staticRoutes.map(({ path, changeFrequency, priority }) => ({
      url: getCanonicalUrl(path),
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency,
      priority,
    })),
    ...flightRouteEntries,
    ...busRouteEntries,
    ...trainRouteEntries,
    ...hotelCityEntries,
  ];
}

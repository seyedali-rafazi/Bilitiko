import type { MetadataRoute } from 'next';
import { getCanonicalUrl } from '@/lib/seo/site-config';

const LAST_CONTENT_UPDATE = new Date('2026-12-13T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  // Public indexable routes matching exact canonical URLs (no redirects, 200 OK)
  const routes: {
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

  return routes.map(({ path, changeFrequency, priority }) => ({
    url: getCanonicalUrl(path),
    lastModified: LAST_CONTENT_UPDATE,
    changeFrequency,
    priority,
  }));
}

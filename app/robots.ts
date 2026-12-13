import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/seo/site-config';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.domain;

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin',
          '/admin/*',
          '/dashboard',
          '/dashboard/*',
          '/api/*',
          '/account',
          '/profile',
          '/wallet',
          '/booking',
          '/confirmation',
          '/payment',
          '/payment/*',
          '/login',
          '/register',
          '/forgot-password',
          '/bus/results',
          '/train/results',
          '/hotel/results',
          '/405',
        ],
      },
      {
        userAgent: 'GPTBot',
        disallow: ['/api/*', '/admin/*'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

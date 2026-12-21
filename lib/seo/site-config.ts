/**
 * Bilitiko Site SEO Configuration
 */
const CANONICAL_DOMAIN = 'https://www.bilitiko.ir';

function normalizeSiteUrl(rawUrl?: string): string {
  const candidate = (rawUrl || CANONICAL_DOMAIN).trim();
  try {
    const parsed = new URL(candidate);
    // Always enforce https://www.bilitiko.ir if bilitiko.ir apex is provided
    if (parsed.hostname === 'bilitiko.ir') {
      parsed.hostname = 'www.bilitiko.ir';
      parsed.protocol = 'https:';
    }
    return parsed.origin;
  } catch {
    return CANONICAL_DOMAIN;
  }
}

export const siteConfig = {
  name: 'بیلیتیکو',
  shortName: 'Bilitiko',
  alternateNames: [
    'Bilitiko',
    'Billitiko',
    'بلیتیکو',
    'bilitiko.ir',
    'www.bilitiko.ir',
  ],
  domain: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  googleSiteVerification:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ||
    'TvG4wgNmSaWYTLmZIOen7YpLL9Mxv1P1yvA-GmmB_Co',
  defaultTitle: 'بیلیتیکو | خرید بلیط هواپیما داخلی و خارجی، قطار، اتوبوس و هتل',
  titleTemplate: '%s | بیلیتیکو',
  defaultDescription:
    'خرید و رزرو آنلاین بلیط هواپیما داخلی و خارجی، بلیط قطار، اتوبوس و رزرو هتل با بهترین قیمت، مقایسه لحظه‌ای و پشتیبانی ۲۴ ساعته.',
  locale: 'fa_IR',
  type: 'website',
  ogImage: '/airplane.webp',
  contact: {
    phone: '021-4045',
    tel: '0214045',
    address: 'تهران، میدان آزادی، خیابان آزادی، خیابان جیحون، طوس غربی',
    city: 'تهران',
    country: 'IR',
  },
  social: {
    telegram: 'https://t.me/bilitiko',
    instagram: 'https://www.instagram.com/bilitiko/',
    twitter: 'https://x.com/bilitiko',
    linkedin: 'https://www.linkedin.com/company/bilitiko/',
  },
};

/**
 * Build a clean canonical URL matching Next.js trailingSlash: false
 * - Root path ("", "/") => "https://www.bilitiko.ir/"
 * - Subpaths ("/flights", "/flights/") => "https://www.bilitiko.ir/flights"
 */
export function getCanonicalUrl(path = '/'): string {
  const trimmed = path.trim();
  if (!trimmed || trimmed === '/') {
    return `${siteConfig.domain}/`;
  }
  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  const withoutTrailingSlash = withLeadingSlash.replace(/\/+$/, '');
  return `${siteConfig.domain}${withoutTrailingSlash}`;
}

import { getCanonicalUrl, siteConfig } from './site-config';

/**
 * Generate Schema.org Organization (TravelAgency) JSON-LD
 */
export function getOrganizationSchema() {
  const rootUrl = getCanonicalUrl('/');
  return {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    '@id': `${siteConfig.domain}/#organization`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: rootUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${siteConfig.domain}/bilitiko-logo.jpg`,
    },
    image: `${siteConfig.domain}/airplane.webp`,
    description: siteConfig.defaultDescription,
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.contact.address,
      addressLocality: siteConfig.contact.city,
      addressCountry: siteConfig.contact.country,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.contact.phone,
      email: siteConfig.contact.email,
      contactType: 'customer service',
      areaServed: 'IR',
      availableLanguage: ['Persian', 'fa'],
    },
    sameAs: Object.values(siteConfig.social),
    areaServed: {
      '@type': 'Country',
      name: 'Iran',
    },
    priceRange: '$$',
  };
}

/**
 * Generate Schema.org WebSite JSON-LD (supports Google Site Names)
 */
export function getWebSiteSchema() {
  const rootUrl = getCanonicalUrl('/');
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.domain}/#website`,
    url: rootUrl,
    name: siteConfig.name,
    alternateName: [siteConfig.shortName, 'bilitiko.ir', 'www.bilitiko.ir'],
    description: siteConfig.defaultDescription,
    publisher: {
      '@id': `${siteConfig.domain}/#organization`,
    },
    inLanguage: 'fa-IR',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteConfig.domain}/flights?origin={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

/**
 * Generate Schema.org BreadcrumbList JSON-LD
 */
export function getBreadcrumbSchema(items: { name: string; item: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.item.startsWith('http') ? item.item : getCanonicalUrl(item.item),
    })),
  };
}

/**
 * Generate Schema.org FAQPage JSON-LD
 */
export function getFAQPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/**
 * Generate Schema.org Service JSON-LD for travel products
 */
export function getTravelServiceSchema(serviceName: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    serviceType: serviceName,
    provider: {
      '@id': `${siteConfig.domain}/#organization`,
    },
    areaServed: 'IR',
    description,
    url: getCanonicalUrl(path),
  };
}

/**
 * Generate Schema.org ContactPage JSON-LD
 */
export function getContactPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'تماس با بیلیتیکو',
    url: getCanonicalUrl('/contact'),
    description:
      'ثبت تیکت پشتیبانی و ارتباط مستقیم با تیم پشتیبانی بیلیتیکو برای پاسخ به سوالات، پیشنهادات و گزارش مشکلات.',
    inLanguage: 'fa-IR',
    mainEntity: {
      '@id': `${siteConfig.domain}/#organization`,
    },
  };
}

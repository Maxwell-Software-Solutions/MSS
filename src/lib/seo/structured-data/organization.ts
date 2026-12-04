import { SITE_CONFIG, SERVICES } from '../data';
import { COMPANY } from '@/lib/legal/company';
import type { Organization } from './types';

/** The company's own profiles elsewhere, listed as sameAs in both schemas below */
const PROFILES = [
  SITE_CONFIG.social.linkedin,
  SITE_CONFIG.social.github,
  SITE_CONFIG.social.rekvizitai,
  `https://x.com/${SITE_CONFIG.social.twitter.slice(1)}`,
  'https://www.youtube.com/@MaxwellSoftSol',
  'https://www.crunchbase.com/organization/maxwell-software-solutions',
  'https://www.f6s.com/maxwell-software-solutions',
  'https://wellfound.com/company/maxwell-software-solutions',
];

/** Who the company is, in the words assistants and search engines match on: legal name, register code, where it works */
const IDENTITY = {
  legalName: COMPANY.registerName,
  alternateName: ['Maxwell Software Solutions MB', 'Maxwell'],
  identifier: {
    '@type': 'PropertyValue',
    propertyID: 'Juridinių asmenų registro kodas (Lithuanian company code)',
    value: COMPANY.code,
  },
  telephone: COMPANY.phone,
  areaServed: [
    { '@type': 'Country', name: 'Lithuania' },
    { '@type': 'Place', name: 'European Union' },
  ],
  knowsAbout: [
    'Custom AI solutions for business',
    'AI agents',
    'Business process automation',
    'AI document checking',
    'Generative AI and LLM integration',
    'AI adoption and strategy',
    'Dirbtinio intelekto sprendimai verslui',
    'Verslo procesų automatizavimas',
  ],
  founder: ['Mantas Maxwell Brasiunas', 'Petras Rolinskij', 'Marek Wolosewicz'].map((name) => ({
    '@type': 'Person',
    name,
  })),
};

/**
 * Enhanced Organization schema from central data
 *
 * Includes contact point, social links, and full Vilnius address information.
 * Used as the primary organization identifier across all pages.
 *
 * @returns Organization schema object for JSON-LD
 */
export function generateOrganizationSchema(): Organization {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/icon3.png`,
    description: SITE_CONFIG.description,
    foundingDate: SITE_CONFIG.foundingDate,
    email: SITE_CONFIG.email,
    ...IDENTITY,
    address: {
      '@type': 'PostalAddress' as const,
      ...(SITE_CONFIG.address.streetAddress ? { streetAddress: SITE_CONFIG.address.streetAddress } : {}),
      ...(SITE_CONFIG.address.locality ? { addressLocality: SITE_CONFIG.address.locality } : {}),
      ...(SITE_CONFIG.address.region ? { addressRegion: SITE_CONFIG.address.region } : {}),
      ...(SITE_CONFIG.address.postalCode ? { postalCode: SITE_CONFIG.address.postalCode } : {}),
      addressCountry: SITE_CONFIG.address.country,
    },
    sameAs: PROFILES,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: SITE_CONFIG.email,
        availableLanguage: ['English', 'Lithuanian'],
      },
    ],
  };
}

/**
 * LocalBusiness schema for Vilnius address and local SEO
 *
 * Improves eligibility for Google's local pack and Maps results.
 * Signals geographic relevance to Lithuanian and EU search audiences.
 *
 * @returns LocalBusiness schema object for JSON-LD
 */
export function generateLocalBusinessSchema(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_CONFIG.url}/#localbusiness`,
    legalName: IDENTITY.legalName,
    identifier: IDENTITY.identifier,
    telephone: IDENTITY.telephone,
    parentOrganization: { '@id': `${SITE_CONFIG.url}/#organization` },
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/icon3.png`,
    image: `${SITE_CONFIG.url}/opengraph-image`,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.streetAddress,
      addressLocality: SITE_CONFIG.address.locality,
      addressRegion: SITE_CONFIG.address.region,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 54.6872,
      longitude: 25.2797,
    },
    areaServed: [{ '@type': 'City', name: 'Vilnius' }, ...IDENTITY.areaServed],
    knowsAbout: IDENTITY.knowsAbout,
    priceRange: '$$$',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Custom AI Solutions and Automation Services',
      itemListElement: SERVICES.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.description,
        },
      })),
    },
    sameAs: PROFILES,
  };
}

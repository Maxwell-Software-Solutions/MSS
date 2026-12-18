import { SITE_CONFIG } from '../data';
import { COMPANY } from '@/lib/legal/company';
import { founderReferences } from './person';
import {
  AREA_SERVED,
  LOCAL_BUSINESS_ID,
  LOGO_ID,
  OPENING_HOURS,
  ORG_ID,
  SITE,
  SITE_IMAGE_URL,
  ref,
} from './ids';
import type { JsonLdNode } from './types';

/** The company's own profiles elsewhere (each checked live on 9 Dec 2026) */
const PROFILES = [
  SITE_CONFIG.social.linkedin,
  SITE_CONFIG.social.github,
  SITE_CONFIG.social.rekvizitai,
  `https://x.com/${SITE_CONFIG.social.twitter.slice(1)}`,
  'https://www.youtube.com/@MaxwellSoftSol',
  'https://www.crunchbase.com/organization/maxwell-software-solutions',
  'https://www.f6s.com/maxwell-software-solutions',
  'https://wellfound.com/company/maxwell-software-solutions',
  'https://clutch.co/profile/maxwell-software-solutions',
  'https://www.goodfirms.co/company/maxwell-software-solutions',
  'https://www.eu-startups.com/directory/maxwell-software-solutions/',
];

/** The registered office, as the footer and the Register of Legal Entities write it */
const ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: COMPANY.street,
  postalCode: SITE_CONFIG.address.postalCode,
  addressLocality: SITE_CONFIG.address.locality,
  addressRegion: SITE_CONFIG.address.region,
  addressCountry: SITE_CONFIG.address.country,
};

/**
 * The company: the one Organization node of the site (`/#organization`). Every other node points at it by id.
 *
 * @returns Organization node for JSON-LD
 */
export function generateOrganizationSchema(): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE_CONFIG.name,
    legalName: COMPANY.registerName,
    alternateName: ['Maxwell Software Solutions MB', 'Maxwell'],
    url: `${SITE}/`,
    logo: {
      '@type': 'ImageObject',
      '@id': LOGO_ID,
      url: `${SITE}/icon3.png`,
      contentUrl: `${SITE}/icon3.png`,
      width: 512,
      height: 512,
      caption: SITE_CONFIG.name,
    },
    image: ref(LOGO_ID),
    description: SITE_CONFIG.description,
    foundingDate: SITE_CONFIG.foundingDate,
    foundingLocation: { '@type': 'Place', name: 'Vilnius, Lithuania' },
    founder: founderReferences(),
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'Lithuanian legal entity code (juridinio asmens kodas)',
      value: COMPANY.code,
    },
    iso6523Code: `0200:${COMPANY.code}`,
    address: ADDRESS,
    email: SITE_CONFIG.email,
    telephone: COMPANY.phone,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: SITE_CONFIG.email,
        telephone: COMPANY.phone,
        availableLanguage: ['English', 'Lithuanian'],
        areaServed: AREA_SERVED,
        hoursAvailable: OPENING_HOURS,
      },
    ],
    areaServed: AREA_SERVED,
    knowsLanguage: ['en', 'lt'],
    knowsAbout: [
      'Custom AI solutions for business',
      'AI agents',
      'Business process automation',
      'AI document checking and data extraction',
      'AI adoption and strategy',
      'AI product development',
      'AI training for companies',
      'Dirbtinio intelekto sprendimai verslui',
      'Verslo procesų automatizavimas',
      'Dirbtinio intelekto mokymai įmonėms',
    ],
    sameAs: PROFILES,
  };
}

/**
 * The office as a local business (`/#localbusiness`): address, map point and opening hours, linked to the
 * Organization. The services themselves are Service nodes on the home and services pages.
 *
 * @returns ProfessionalService node for JSON-LD
 */
export function generateLocalBusinessSchema(): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': LOCAL_BUSINESS_ID,
    name: SITE_CONFIG.name,
    legalName: COMPANY.registerName,
    parentOrganization: ref(ORG_ID),
    url: `${SITE}/`,
    logo: ref(LOGO_ID),
    image: SITE_IMAGE_URL,
    telephone: COMPANY.phone,
    email: SITE_CONFIG.email,
    address: ADDRESS,
    // Vilnius centre point, kept by owner decision (fits a service-area business profile)
    geo: { '@type': 'GeoCoordinates', latitude: 54.6872, longitude: 25.2797 },
    openingHoursSpecification: OPENING_HOURS,
    areaServed: [{ '@type': 'City', name: 'Vilnius' }, ...AREA_SERVED],
  };
}

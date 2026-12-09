import { SITE_CONFIG } from '../data';
import { ORG_ID, SITE, WEBSITE_ID, ref } from './ids';
import type { JsonLdNode } from './types';

/**
 * WebSite node (`/#website`): the site's name, address and languages, published by the Organization. No SearchAction:
 * the site has no search, so one would point search engines at a results page that does not exist.
 *
 * @returns WebSite node for JSON-LD
 */
export function generateWebSiteSchema(): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE}/`,
    name: SITE_CONFIG.name,
    alternateName: ['Maxwell', 'maxwellsoftwaresolutions.com'],
    description: 'Custom AI solutions and automation for businesses in Lithuania and the EU.',
    inLanguage: ['en', 'lt'],
    publisher: ref(ORG_ID),
  };
}

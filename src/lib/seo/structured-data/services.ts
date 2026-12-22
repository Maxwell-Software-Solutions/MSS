import { PAGES, SERVICES, SERVICE_ANCHORS, type ServiceKey } from '../data';
import { AREA_SERVED, ORG_ID, SERVICES_ID, SITE, ref } from './ids';
import type { JsonLdNode, SchemaLang } from './types';

/** `@id` of a service's Service node, for example `https://www.maxwellsoftwaresolutions.com/#service-ai-agents` */
export function serviceId(anchor: ServiceKey): string {
  return `${SITE}/#service-${anchor}`;
}

/**
 * The service's own page in the page language: `/services/<slug>` or `/services/<slug>?lang=lt`, absolute. Every
 * Service node points here, on the home page, the services hub and the service page itself.
 */
export function serviceUrl(anchor: ServiceKey, lang: SchemaLang): string {
  const page = PAGES[SERVICES[anchor].pageKey];
  if (!page) throw new Error(`No registry page for the service "${anchor}"`);
  return `${SITE}${page.canonical}${lang === 'lt' ? '?lang=lt' : ''}`;
}

const CATALOG_NAME: Record<SchemaLang, string> = { en: 'AI services', lt: 'DI paslaugos' };
const AUDIENCE: Record<SchemaLang, string> = {
  en: 'Businesses in Lithuania and the EU',
  lt: 'Įmonės Lietuvoje ir ES',
};

/**
 * One service in the page language: name (the other language's name as alternateName), description, serviceType,
 * its own page as url, the Organization as provider and Lithuania and the EU as area served. The same node, with the
 * same `@id`, stands on the service's own page and, for the six core services, in the catalog on the home page and the
 * hub. A service that is part of a core service names it (isRelatedTo); one with its languages in the registry gives
 * them through the contact page as its channel (schema.org has availableLanguage on ServiceChannel, not on Service).
 *
 * @param anchor - The service (a core service's section id on /services, or a key of MORE_SERVICE_KEYS)
 * @param lang - Page language ('en' or 'lt')
 * @returns Service node for JSON-LD
 */
export function generateServiceSchema(anchor: ServiceKey, lang: SchemaLang): JsonLdNode {
  const other: SchemaLang = lang === 'lt' ? 'en' : 'lt';
  const { partOf, availableLanguage } = SERVICES[anchor];
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': serviceId(anchor),
    name: SERVICES[anchor][lang].name,
    alternateName: SERVICES[anchor][other].name,
    serviceType: SERVICES[anchor].serviceType,
    description: SERVICES[anchor][lang].description,
    url: serviceUrl(anchor, lang),
    provider: ref(ORG_ID),
    areaServed: AREA_SERVED,
    audience: { '@type': 'BusinessAudience', audienceType: AUDIENCE[lang] },
    ...(availableLanguage
      ? {
          availableChannel: {
            '@type': 'ServiceChannel',
            serviceUrl: `${SITE}${PAGES.contact!.canonical}${lang === 'lt' ? '?lang=lt' : ''}`,
            availableLanguage: [...availableLanguage],
          },
        }
      : {}),
    ...(partOf ? { isRelatedTo: ref(serviceId(partOf)) } : {}),
  };
}

/**
 * The six core AI services in the page language: an OfferCatalog (`/#services`) listing six Service nodes, each with
 * name, description, serviceType, its own page as url, the Organization as provider and Lithuania and the EU as area
 * served.
 *
 * @param lang - Page language ('en' or 'lt')
 * @returns OfferCatalog node followed by the six Service nodes, each a separate JSON-LD node
 */
export function generateServiceCatalogSchema(lang: SchemaLang): JsonLdNode[] {
  const catalog: JsonLdNode = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    '@id': SERVICES_ID,
    name: CATALOG_NAME[lang],
    numberOfItems: SERVICE_ANCHORS.length,
    itemListElement: SERVICE_ANCHORS.map((anchor) => ref(serviceId(anchor))),
  };
  return [catalog, ...SERVICE_ANCHORS.map((anchor) => generateServiceSchema(anchor, lang))];
}

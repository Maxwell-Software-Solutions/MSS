import { SERVICES, SERVICE_ANCHORS, type ServiceAnchor } from '../data';
import { AREA_SERVED, ORG_ID, SERVICES_ID, SITE, ref } from './ids';
import type { JsonLdNode, SchemaLang } from './types';

/** `@id` of a core service's Service node, for example `https://www.maxwellsoftwaresolutions.com/#service-ai-agents` */
export function serviceId(anchor: ServiceAnchor): string {
  return `${SITE}/#service-${anchor}`;
}

/** The section of /services (or /services?lang=lt) that describes the service */
export function serviceUrl(anchor: ServiceAnchor, lang: SchemaLang): string {
  return `${SITE}/services${lang === 'lt' ? '?lang=lt' : ''}#${anchor}`;
}

const CATALOG_NAME: Record<SchemaLang, string> = { en: 'AI services', lt: 'DI paslaugos' };
const AUDIENCE: Record<SchemaLang, string> = {
  en: 'Businesses in Lithuania and the EU',
  lt: 'Įmonės Lietuvoje ir ES',
};

/**
 * The six core AI services in the page language: an OfferCatalog (`/#services`) listing six Service nodes, each with
 * name, description, serviceType, the Organization as provider and Lithuania and the EU as area served.
 *
 * @param lang - Page language ('en' or 'lt')
 * @returns OfferCatalog node followed by the six Service nodes, each a separate JSON-LD node
 */
export function generateServiceCatalogSchema(lang: SchemaLang): JsonLdNode[] {
  const other: SchemaLang = lang === 'lt' ? 'en' : 'lt';
  const catalog: JsonLdNode = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    '@id': SERVICES_ID,
    name: CATALOG_NAME[lang],
    numberOfItems: SERVICE_ANCHORS.length,
    itemListElement: SERVICE_ANCHORS.map((anchor) => ref(serviceId(anchor))),
  };
  const services = SERVICE_ANCHORS.map(
    (anchor): JsonLdNode => ({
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
    })
  );
  return [catalog, ...services];
}

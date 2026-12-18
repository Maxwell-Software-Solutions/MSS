import { PAGES, SITE_CONFIG } from '@/lib/seo/data';
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateServiceSchema,
  generateWebPageSchema,
  serviceId,
  type JsonLdNode,
} from '@/lib/seo/structured-data';
import { SERVICE_PAGE_ANCHOR, SERVICE_PAGE_CONTENT, SERVICE_PAGE_TEXT, servicePageKey } from '.';
import type { ServicePageSlug } from './slugs';
import { inlineText, type ServicePageLang } from './types';

/** The site path of a page version: /services/<slug>, with ?lang=lt on the Lithuanian one */
export function servicePagePath(slug: ServicePageSlug, lang: ServicePageLang): string {
  return `/services/${slug}${lang === 'lt' ? '?lang=lt' : ''}`;
}

/**
 * JSON-LD of a page version: BreadcrumbList (Home > Services > the service), the WebPage with the Service as its main
 * entity and the page's own picture, if it shows one, as its main image, the Service node (the same `@id` as in the
 * catalog on the home page and the hub, for the six core services) and the FAQPage built from the questions the page
 * shows, each answer as plain text.
 */
export function servicePageSchemas(slug: ServicePageSlug, lang: ServicePageLang): JsonLdNode[] {
  const anchor = SERVICE_PAGE_ANCHOR[slug];
  const page = PAGES[servicePageKey(slug)]!;
  const { title, description } = lang === 'lt' && page.lt ? page.lt : page;
  const content = SERVICE_PAGE_CONTENT[slug][lang];
  const text = SERVICE_PAGE_TEXT[lang];
  const path = servicePagePath(slug, lang);
  const service = generateServiceSchema(anchor, lang);
  const figure = content.sections.flatMap((section) => section.blocks).find((block) => block.type === 'figure');

  const breadcrumb = generateBreadcrumbSchema([
    { name: text.home, url: lang === 'lt' ? '/?lang=lt' : '/' },
    { name: text.services, url: lang === 'lt' ? '/services?lang=lt' : '/services' },
    { name: String(service.name), url: path },
  ]);
  const webPage = generateWebPageSchema({
    path,
    name: `${title} | Maxwell`,
    description,
    lang,
    mainEntity: serviceId(anchor),
    image: figure && { url: `${SITE_CONFIG.url}${figure.src}`, width: figure.width, height: figure.height },
  });
  const faq = generateFAQSchema(
    content.faq.items.map((item) => ({ question: item.question, answer: inlineText(item.answer) })),
    { id: `${SITE_CONFIG.url}${path}#faq`, lang }
  );

  return [breadcrumb, webPage, service, faq];
}

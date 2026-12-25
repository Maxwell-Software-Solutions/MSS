import { PAGES } from '../data';
import { pageImage } from '../page-image';
import { toSchemaDateTime } from './date';
import { ORG_ID, SITE_IMAGE_URL, WEBSITE_ID, absoluteUrl, ref } from './ids';
import type { JsonLdNode, SchemaLang } from './types';

export interface WebPageSchemaInput {
  /** Site path of the page as indexed, with ?lang=lt on Lithuanian versions: "/", "/?lang=lt", "/about?lang=lt" */
  path: string;
  /** Page title */
  name: string;
  /** Meta description */
  description: string;
  /** Page language */
  lang: SchemaLang;
  /** schema.org page type (default WebPage) */
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | undefined;
  /** ISO 8601 date of the last content change; defaults to the registry's modifiedTime for the path */
  dateModified?: string | undefined;
  /** `@id` of the node the page is chiefly about, such as a service page's Service node */
  mainEntity?: string | undefined;
  /** The page's main picture: absolute address and size in pixels; defaults to the page's own share image */
  image?: { url: string; width: number; height: number } | undefined;
}

/**
 * WebPage node for one language version of a page: `@id` is its URL plus "#webpage", part of the WebSite, about the
 * Organization, pointing at its BreadcrumbList (every page except home has one), at its main entity when given and at
 * its other language version.
 *
 * @returns WebPage (or AboutPage, ContactPage, CollectionPage) node for JSON-LD
 */
export function generateWebPageSchema(input: WebPageSchemaInput): JsonLdNode {
  const url = absoluteUrl(input.path);
  const basePath = input.path.replace(/[?#].*$/, '') || '/';
  const page = Object.values(PAGES).find((entry) => entry.canonical === basePath);
  const isHome = basePath === '/';
  const dateModified = input.dateModified ?? page?.modifiedTime;
  const share = { url: page ? pageImage(page, input.lang).url : SITE_IMAGE_URL, width: 1200, height: 630 };
  // Bilingual pages: the English version names its Lithuanian translation, and the other way round
  const translation = page?.lt
    ? input.lang === 'lt'
      ? { translationOfWork: ref(`${absoluteUrl(basePath)}#webpage`) }
      : { workTranslation: ref(`${absoluteUrl(`${basePath}?lang=lt`)}#webpage`) }
    : {};

  return {
    '@context': 'https://schema.org',
    '@type': input.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: input.name,
    description: input.description,
    inLanguage: input.lang,
    isPartOf: ref(WEBSITE_ID),
    about: ref(ORG_ID),
    publisher: ref(ORG_ID),
    primaryImageOfPage: { '@type': 'ImageObject', ...(input.image ?? share) },
    ...(isHome ? {} : { breadcrumb: ref(`${url}#breadcrumb`) }),
    ...(input.mainEntity ? { mainEntity: ref(input.mainEntity) } : {}),
    ...(dateModified ? { dateModified: toSchemaDateTime(dateModified) } : {}),
    ...translation,
  };
}

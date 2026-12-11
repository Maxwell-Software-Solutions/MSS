import { AI_POSTS_AUTHOR } from '@/lib/seo/blog-ai-posts';
import { PAGES, SITE_CONFIG } from '@/lib/seo/data';
import {
  generateBreadcrumbSchema,
  generateWebPageSchema,
  personId,
  toSchemaDateTime,
  type JsonLdNode,
} from '@/lib/seo/structured-data';
import { ORG_ID, ref } from '@/lib/seo/structured-data/ids';
import { GLOSSARY_CONTENT, GLOSSARY_PAGE_KEY, GLOSSARY_TERM_IDS, alternateNames, glossaryPath } from '.';
import type { GlossaryLang } from './types';

/** Breadcrumb names of each language: the site's home, then the glossary */
const BREADCRUMB: Record<GlossaryLang, { home: string; glossary: string }> = {
  en: { home: 'Home', glossary: 'AI glossary' },
  lt: { home: 'Pradžia', glossary: 'DI terminų žodynas' },
};

/** Absolute address of a version: https://www.maxwellsoftwaresolutions.com/ai-glossary, with ?lang=lt in Lithuanian */
export function glossaryUrl(lang: GlossaryLang): string {
  return `${SITE_CONFIG.url}${glossaryPath(lang)}`;
}

/** `@id` of the DefinedTermSet of a version */
export function termSetId(lang: GlossaryLang): string {
  return `${glossaryUrl(lang)}#terms`;
}

/** `@id` and url of one term: the version's address plus the term's anchor (/ai-glossary?lang=lt#rag) */
export function termUrl(lang: GlossaryLang, id: string): string {
  return `${glossaryUrl(lang)}#${id}`;
}

/** The registry title and description of a version */
function registryText(lang: GlossaryLang): { title: string; description: string; modifiedTime: string } {
  const page = PAGES[GLOSSARY_PAGE_KEY]!;
  const { title, description } = lang === 'lt' && page.lt ? page.lt : page;
  return { title, description, modifiedTime: page.modifiedTime };
}

/**
 * DefinedTermSet of a version: every term as a DefinedTerm whose name, alternate names and description are the text the
 * page shows, and whose `@id` and url are the term's anchor on that version. Author and publisher as on the AI posts.
 */
export function generateDefinedTermSetSchema(lang: GlossaryLang): JsonLdNode {
  const content = GLOSSARY_CONTENT[lang];
  const { description, modifiedTime } = registryText(lang);
  const setId = termSetId(lang);

  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': setId,
    name: content.h1,
    description,
    url: glossaryUrl(lang),
    inLanguage: lang,
    mainEntityOfPage: ref(`${glossaryUrl(lang)}#webpage`),
    author: { '@type': 'Person', '@id': personId(AI_POSTS_AUTHOR), name: AI_POSTS_AUTHOR },
    publisher: ref(ORG_ID),
    dateModified: toSchemaDateTime(modifiedTime),
    hasDefinedTerm: GLOSSARY_TERM_IDS.map((id) => {
      const term = content.terms[id];
      const others = alternateNames(term);
      return {
        '@type': 'DefinedTerm',
        '@id': termUrl(lang, id),
        name: term.term,
        ...(others.length > 0 ? { alternateName: others } : {}),
        description: term.definition,
        url: termUrl(lang, id),
        inDefinedTermSet: ref(setId),
      };
    }),
  };
}

/**
 * JSON-LD of a version: BreadcrumbList (Home > the glossary; Lithuanian names and addresses on the Lithuanian version),
 * the WebPage (registry title and description, the other language version, the term set as its main entity) and the
 * DefinedTermSet.
 */
export function glossarySchemas(lang: GlossaryLang): JsonLdNode[] {
  const { title, description } = registryText(lang);
  const path = glossaryPath(lang);
  const names = BREADCRUMB[lang];

  const breadcrumb = generateBreadcrumbSchema([
    { name: names.home, url: lang === 'lt' ? '/?lang=lt' : '/' },
    { name: names.glossary, url: path },
  ]);
  const webPage = generateWebPageSchema({
    path,
    name: `${title} | Maxwell`,
    description,
    lang,
    mainEntity: termSetId(lang),
  });

  return [breadcrumb, webPage, generateDefinedTermSetSchema(lang)];
}

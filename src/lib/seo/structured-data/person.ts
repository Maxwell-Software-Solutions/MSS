import { founders } from '@/app/[lang]/about/founders-data';
import { serverTranslations } from '@/lib/server-translations';
import { ORG_ID, SITE, ref } from './ids';
import type { JsonLdNode, SchemaLang } from './types';

/**
 * Element id of a founder's card on /about and the fragment of their Person `@id`: lower case, diacritics removed,
 * every run of other characters turned into one hyphen ("Mantas Maxwell Brasiunas" -> "mantas-maxwell-brasiunas").
 */
export function founderAnchor(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** `@id` (and url) of a founder's Person node: their card on the About page. */
export function personId(name: string): string {
  return `${SITE}/about#${founderAnchor(name)}`;
}

/** The founders as references for Organization.founder: id plus name, so the name reads without the About page. */
export function founderReferences(): Array<{ '@type': 'Person'; '@id': string; name: string }> {
  return founders.map(({ name }) => ({ '@type': 'Person', '@id': personId(name), name }));
}

/**
 * One Person node per founder, for the About page. Their ids match the card ids there and Organization.founder.
 * `jobTitle` is in the page's language: on the Lithuanian page the role its card shows (`about.founder.<first name>.role`).
 *
 * @param lang - Language of the page the nodes go on (default English)
 * @returns Person nodes for JSON-LD, one per founder
 */
export function generatePersonSchemas(lang: SchemaLang = 'en'): JsonLdNode[] {
  const dictionary = lang === 'lt' ? serverTranslations('lt') : {};
  return founders.map((founder) => {
    // The same key the About page cards use: the first name in lower case
    const key = founder.name.split(' ')[0]?.toLowerCase();
    return {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': personId(founder.name),
      name: founder.name,
      jobTitle: dictionary[`about.founder.${key}.role`] ?? founder.role,
      worksFor: ref(ORG_ID),
      ...(founder.photo ? { image: `${SITE}${founder.photo}` } : {}),
      url: personId(founder.name),
    };
  });
}

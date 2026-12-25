/**
 * FAQ (Frequently Asked Questions) Schema Generator
 *
 * FAQPage structured data from the questions and answers a page shows. The text must equal the visible text.
 *
 * @see https://schema.org/FAQPage
 */

import type { JsonLdNode, SchemaLang } from './types';

export interface FAQSchemaOptions {
  /** Node id, for example "https://www.maxwellsoftwaresolutions.com/services#faq" */
  id?: string | undefined;
  /** Language of the questions */
  lang?: SchemaLang | undefined;
}

/**
 * Generate FAQPage structured data from FAQ items
 *
 * @param items - The questions and plain-text answers shown on the page
 * @param options - Optional node id and language
 * @returns FAQPage node for JSON-LD
 */
export function generateFAQSchema(
  items: ReadonlyArray<{ question: string; answer: string }>,
  options: FAQSchemaOptions = {}
): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    ...(options.id ? { '@id': options.id } : {}),
    ...(options.lang ? { inLanguage: options.lang } : {}),
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

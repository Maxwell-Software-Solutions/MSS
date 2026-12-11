import { GLOSSARY_SECTIONS, GLOSSARY_TERM_IDS, TERM_LINKS, linkKind } from './structure';
import type { GlossaryHref, GlossarySectionId, GlossaryTermId } from './structure';
import type { GlossaryContent, GlossaryLang, GlossarySectionText, GlossaryTermText } from './types';
import en from './content/en';
import lt from './content/lt';

export { GLOSSARY_SECTIONS, GLOSSARY_TERM_IDS, TERM_LINKS } from './structure';
export type { GlossaryHref, GlossarySectionId, GlossaryTermId } from './structure';
export type { GlossaryContent, GlossaryLang } from './types';

/** The text of the glossary, both languages */
export const GLOSSARY_CONTENT: Readonly<Record<GlossaryLang, GlossaryContent>> = { en, lt };

/** Registry key (PAGES in src/lib/seo/data.ts): title, description, canonical, hreflang, modified date */
export const GLOSSARY_PAGE_KEY = 'aiGlossary';

/** The page's canonical path; the Lithuanian version adds ?lang=lt */
export const GLOSSARY_PATH = '/ai-glossary';

/** The page language from the [lang] route parameter */
export function glossaryLang(value: string): GlossaryLang {
  return value === 'lt' ? 'lt' : 'en';
}

/** The site path of a version: /ai-glossary, or /ai-glossary?lang=lt */
export function glossaryPath(lang: GlossaryLang): string {
  return lang === 'lt' ? `${GLOSSARY_PATH}?lang=lt` : GLOSSARY_PATH;
}

export interface GlossaryLinkView {
  href: GlossaryHref;
  label: string;
  kind: 'service' | 'article';
}

export interface GlossaryTermView extends GlossaryTermText {
  id: GlossaryTermId;
  links: GlossaryLinkView[];
}

export interface GlossarySectionView extends GlossarySectionText {
  id: GlossarySectionId;
  terms: GlossaryTermView[];
}

/** One term with its text and links in the page language */
export function glossaryTerm(lang: GlossaryLang, id: GlossaryTermId): GlossaryTermView {
  const content = GLOSSARY_CONTENT[lang];
  return {
    id,
    ...content.terms[id],
    links: TERM_LINKS[id].map((href) => ({ href, label: content.links[href], kind: linkKind(href) })),
  };
}

/** The sections in reading order, each with its terms */
export function glossarySections(lang: GlossaryLang): GlossarySectionView[] {
  const content = GLOSSARY_CONTENT[lang];
  return GLOSSARY_SECTIONS.map((section) => ({
    id: section.id,
    ...content.sections[section.id],
    terms: section.terms.map((id) => glossaryTerm(lang, id)),
  }));
}

/** Every term sorted A to Z in the page language (Lithuanian order on the Lithuanian page: Č after C, Š after S) */
export function glossaryIndex(lang: GlossaryLang): Array<{ id: GlossaryTermId; term: string }> {
  const collator = new Intl.Collator(lang, { sensitivity: 'base' });
  const terms = GLOSSARY_CONTENT[lang].terms;
  return GLOSSARY_TERM_IDS.map((id) => ({ id, term: terms[id].term })).sort((a, b) => collator.compare(a.term, b.term));
}

/**
 * Other names of a term for DefinedTerm.alternateName: its `alternateNames`, then the English term(s) shown in
 * brackets on the Lithuanian page. Every one of them appears in the visible text (glossary.test.tsx).
 */
export function alternateNames(term: GlossaryTermText): string[] {
  const english = term.english ? term.english.split(', ') : [];
  return [...new Set([...(term.alternateNames ?? []), ...english])];
}

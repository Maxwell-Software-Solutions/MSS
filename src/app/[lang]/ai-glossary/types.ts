/**
 * Typed text of the AI glossary. Each language lives in content/<lang>.ts, keyed by the ids in structure.ts, so the page
 * renders on the server with no Markdown parser and TypeScript refuses a version that misses or adds a term.
 */
import type { GlossaryHref, GlossarySectionId, GlossaryTermId } from './structure';

/** Language of a version: English at /ai-glossary, Lithuanian at /ai-glossary?lang=lt */
export type GlossaryLang = 'en' | 'lt';

export interface GlossaryTermText {
  /** The term as shown (H3, in <dfn>) and the DefinedTerm name */
  term: string;
  /**
   * Lithuanian page only: the English term, shown in brackets after the Lithuanian one where the Lithuanian term is
   * not settled, and given to search engines as an alternate name
   */
  english?: string;
  /** Other names the visible text uses (abbreviations, synonyms): DefinedTerm alternateName */
  alternateNames?: string[];
  /** Plain text, 30 to 70 words: the visible definition and the DefinedTerm description are the same string */
  definition: string;
  /** One question worth asking a vendor or your own team about this term */
  ask: string;
}

export interface GlossarySectionText {
  heading: string;
  /** One line under the heading */
  intro: string;
}

export interface GlossarySource {
  /** Title, publisher and date as cited */
  title: string;
  url: string;
}

export interface GlossaryContent {
  lang: GlossaryLang;
  /** Small line over the H1 */
  eyebrow: string;
  /** The visible H1 and the DefinedTermSet name */
  h1: string;
  /** Opening paragraphs, 60 to 100 words together; the first is the lead */
  intro: string[];
  /** Fixed words around the terms */
  labels: {
    /** Byline word before the author's name */
    by: string;
    /** Word before the date of the last change */
    updated: string;
    /** Heading of the section list */
    contents: string;
    /** Heading of the A to Z list of all terms */
    allTerms: string;
    /** Label before each term's question */
    ask: string;
    /** Label before each term's links */
    more: string;
    /** Small words after a link to a service page or an article */
    service: string;
    article: string;
    /** Screen reader note on links that open another site in a new tab */
    newTab: string;
  };
  sections: Readonly<Record<GlossarySectionId, GlossarySectionText>>;
  terms: Readonly<Record<GlossaryTermId, GlossaryTermText>>;
  /** Link text of each page a term points to, in this language */
  links: Readonly<Record<GlossaryHref, string>>;
  sources: { heading: string; note: string; items: GlossarySource[] };
  /** The closing band with the contact button */
  cta: { heading: string; text: string; button: string };
}

/**
 * Typed content of the AI service pages. Each page's text lives in content/<lang>/<slug>.ts, converted word for word
 * from the reviewed Markdown at development time (AI training: written there, reviewed as built HTML), so the pages
 * render it on the server with no Markdown parser.
 */
import type { ServicePageSlug } from './slugs';

/** Language of a page version: English at /services/<slug>, Lithuanian at /services/<slug>?lang=lt */
export type ServicePageLang = 'en' | 'lt';

/**
 * A run of inline text: plain, bold, or a link. A link to a site path starts with "/" (a file to download with
 * "/data/"); a link to another site (a source cited in the text) starts with https:// and opens in a new tab.
 */
export type Inline = string | { strong: string } | { link: string; href: string };

/** A picture with its caption: a file under /public, its size in pixels, and what it shows in words */
export interface FigureBlock {
  type: 'figure';
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

/** A table; on a phone each row stands on its own, with the column's name before each value */
export interface TableBlock {
  type: 'table';
  /** What the table shows, for screen readers */
  caption: string;
  head: string[];
  /** The cells row by row; an empty cell is left out on a phone */
  rows: string[][];
}

/** One block of a section, in reading order */
export type Block =
  | { type: 'p'; content: Inline[] }
  | { type: 'ul' | 'ol'; items: Inline[][] }
  | FigureBlock
  | TableBlock;

/** An H2 section of the page body */
export interface ServicePageSection {
  /** Element id of the H2, from its text */
  id: string;
  heading: string;
  blocks: Block[];
}

export interface FaqItem {
  question: string;
  /**
   * Plain text, or runs with links to other pages. The FAQPage JSON-LD answer is its plain text (inlineText), the
   * same words the page shows.
   */
  answer: string | Inline[];
}

/** Inline runs as plain text: a link and bold text keep their words */
export function inlineText(runs: string | readonly Inline[]): string {
  if (typeof runs === 'string') return runs;
  return runs.map((run) => (typeof run === 'string' ? run : 'strong' in run ? run.strong : run.link)).join('');
}

/** A source the page cites, listed after the FAQ */
export interface SourceItem {
  /** Title, publisher and date as the page cites them */
  title: string;
  url: string;
  /** On the Lithuanian version: the English title at the start of the line, marked lang="en" for screen readers */
  en?: string;
}

export interface ServicePageContent {
  slug: ServicePageSlug;
  lang: ServicePageLang;
  /** The visible H1 */
  h1: string;
  /** The reviewed <title> and meta description; the registry (PAGES) holds the same text (unit test) */
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  /** Opening paragraphs before the first H2; the first is the lead */
  intro: Inline[][];
  /** A short list under the opening paragraphs, before the contact button (the formats on the AI training page) */
  introList?: Inline[][];
  /** A box of short points after the contact button, under its bold label ("In short"), as on the AI posts */
  summary?: { label: string; items: Inline[][] };
  /** Paragraphs after the summary box, still before the first H2 */
  afterSummary?: Inline[][];
  /** The H2 sections between the opening and the FAQ, related services included */
  sections: ServicePageSection[];
  faq: { heading: string; items: FaqItem[] };
  /** The sources cited in the text, as outside links, after the FAQ */
  sources?: { heading: string; items: SourceItem[] };
  /** The closing call to action: the last H2 and its paragraphs (with the link to /contact) */
  cta: { id: string; heading: string; blocks: Block[] };
}

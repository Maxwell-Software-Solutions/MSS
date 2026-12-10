/**
 * Typed content of the AI posts. Each post's text lives in content/<lang>/<slug>.ts, converted word for word from the
 * fact-checked, native-reviewed Markdown at development time, so pages render it on the server with no Markdown parser.
 */

/** Language of a post version: English at /blog/<slug>, Lithuanian at /blog/<slug>?lang=lt */
export type PostLang = 'en' | 'lt';

/** A run of inline text: plain, bold, italic, or a link (internal links start with "/", outside links with https) */
export type Inline = string | { strong: string } | { em: string } | { link: string; href: string };

/** One block of the article body, in reading order */
export type Block =
  | { type: 'h2' | 'h3'; id: string; text: string }
  | { type: 'p'; content: Inline[] }
  | { type: 'ul' | 'ol'; items: Inline[][] }
  | { type: 'table'; head: string[]; rows: string[][] };

export interface FaqItem {
  question: string;
  /** Plain text: the visible answer and the FAQPage JSON-LD answer are the same string */
  answer: string;
}

export interface SourceItem {
  /** Title, publisher and date as the post cites them */
  title: string;
  url: string;
}

export interface AiPostContent {
  lang: PostLang;
  /** The visible H1 */
  title: string;
  /** Opening paragraphs, before the summary */
  intro: Inline[][];
  /** The "In short" box: its label and points */
  summary: { label: string; items: Inline[][] };
  /** From the first H2 to the end of "How we can help" */
  body: Block[];
  faq: { heading: string; items: FaqItem[] };
  /** Sources list; `note` is a line above it (when the sources were checked) */
  sources: { heading: string; note?: string; items: SourceItem[] };
}

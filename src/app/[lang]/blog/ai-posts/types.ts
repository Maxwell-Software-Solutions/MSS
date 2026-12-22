/**
 * Typed content of the AI posts. Each post's text lives in content/<lang>/<slug>.ts, converted word for word from the
 * fact-checked, native-reviewed Markdown at development time, so pages render it on the server with no Markdown parser.
 */

/** Language of a post version: English at /blog/<slug>, Lithuanian at /blog/<slug>?lang=lt */
export type PostLang = 'en' | 'lt';

/**
 * A run of inline text: plain, bold, italic, or a link. Internal links start with "/" ("/data/..." is a file to
 * download), outside links with https.
 */
export type Inline = string | { strong: string } | { em: string } | { link: string; href: string };

/** One bar of a bar chart: `value` sets its length, `display` is the figure as the text writes it */
export interface ChartBar {
  label: string;
  value: number;
  display: string;
  /** Drawn in the accent colour: the bar the text is about */
  highlight?: boolean;
}

/** A horizontal bar chart, drawn on the server as SVG with its data table and source line (BarChart.tsx) */
export interface BarChartBlock {
  type: 'barChart';
  /** Unique on the page: the figure's id */
  id: string;
  /** Caption: what, where and when */
  title: string;
  /** What the numbers are, e.g. "% of companies with 10 or more employees" */
  unit: string;
  /** Data table header: the label column and the value column */
  head: [string, string];
  bars: ChartBar[];
  /** Source line under the chart: table code, unit, year, update date */
  source: string;
}

/** A picture file under public/images, shown in the text with its caption; it links to the file itself */
export interface ImageBlock {
  type: 'image';
  /** Unique on the page: the figure's id */
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  /** What it shows, the source and the terms of reuse */
  caption: string;
  /** The figures in the picture as a table under it: the labels are too small on a phone, and machines read text */
  table: { head: [string, string]; rows: Array<[string, string]> };
}

/** One block of the article body, in reading order */
export type Block =
  | { type: 'h2' | 'h3'; id: string; text: string }
  | { type: 'p'; content: Inline[] }
  | { type: 'ul' | 'ol'; items: Inline[][] }
  /** An empty first header cell is the blank corner over a column of row labels */
  | { type: 'table'; head: string[]; rows: string[][]; caption?: string }
  | BarChartBlock
  | ImageBlock;

export interface FaqItem {
  question: string;
  /**
   * Plain text, or runs with links to the sources. The FAQPage JSON-LD answer is its plain text (inlineText), the same
   * words the page shows.
   */
  answer: string | Inline[];
}

/** Inline runs as plain text: a link and marked text keep their words */
export function inlineText(runs: string | readonly Inline[]): string {
  if (typeof runs === 'string') return runs;
  return runs.map((run) => (typeof run === 'string' ? run : 'strong' in run ? run.strong : 'em' in run ? run.em : run.link)).join('');
}

export interface SourceItem {
  /** Starts a group of sources: the label shown over this source and the ones after it ("OpenAI") */
  group?: string;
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
  /**
   * The "Key points" box, shown as an H2 (#key-points) right before "How we can help" and in /llms-full.txt: 3 to 5
   * plain sentences of at most 25 words with main answers of the post that the "In short" box does not already give
   * (a definition, a decision rule, a first step, a number with its source), so readers and AI assistants can quote them
   */
  keyPoints: { heading: string; items: string[] };
  faq: { heading: string; items: FaqItem[] };
  /** Sources list; `note` is a line above it (when the sources were checked) */
  sources: { heading: string; note?: string; items: SourceItem[] };
}

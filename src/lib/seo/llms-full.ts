/**
 * The text of /llms-full.txt (src/app/llms-full.txt/route.ts), the full companion of /llms.txt for AI assistants and
 * search tools, in English and Lithuanian.
 *
 * Built at build time from the modules the pages render: company facts (the footer, the legal pages and the About
 * page), the service registry and the services hub, the AI posts with their "In short" and key points boxes, the older
 * posts' registry entries and the AI glossary. Only the post summaries are written for this file alone
 * (ai-posts/summaries.ts). So the file cannot say something the pages do not, and a new post, service, question or
 * glossary term appears here with its page.
 *
 * @module seo/llms-full
 */
import { founders } from '@/app/[lang]/about/founders-data';
import { GLOSSARY_CONTENT, GLOSSARY_PAGE_KEY, glossaryPath, glossarySections } from '@/app/[lang]/ai-glossary';
import { AI_POST_CONTENT } from '@/app/[lang]/blog/ai-posts';
import { AI_POST_SUMMARIES } from '@/app/[lang]/blog/ai-posts/summaries';
import type { Inline, PostLang } from '@/app/[lang]/blog/ai-posts/types';
import { HUB_CONTENT, type RichText } from '@/app/[lang]/services/hub-content';
import { COMPANY } from '@/lib/legal/company';
import { localizedHref } from '@/lib/localize';
import { serverTranslations } from '@/lib/server-translations';
import { AI_BLOG_POSTS, AI_POST_SLUGS, AI_POSTS_AUTHOR, isAiPostSlug } from './blog-ai-posts';
import { BLOG_POSTS, MORE_SERVICE_KEYS, PAGES, SERVICES, SERVICE_ANCHORS, SITE_CONFIG } from './data';
import { founderAnchor } from './structured-data';
import { OPENING_HOURS } from './structured-data/ids';

const SITE = SITE_CONFIG.url;

/** Fixed words of the file, per language */
const TEXT = {
  en: {
    posts: 'AI articles in English',
    published: 'published',
    updated: 'updated',
    otherVersion: 'Lithuanian version:',
    byline: 'By',
  },
  lt: {
    posts: 'DI straipsniai lietuviškai',
    published: 'paskelbta',
    updated: 'atnaujinta',
    otherVersion: 'Versija anglų kalba:',
    byline: 'Autorius:',
  },
} as const;

/** A day as the text writes it: "11 December 2026", "2026 m. gruodžio 11 d." (read as a UTC day, like the pages) */
function day(value: string, lang: PostLang): string {
  return new Intl.DateTimeFormat(lang === 'lt' ? 'lt-LT' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${value.slice(0, 10)}T00:00:00Z`));
}

/** The absolute address of a site path in a language: ?lang=lt only on pages that have a Lithuanian version */
function url(path: string, lang: PostLang = 'en'): string {
  return `${SITE}${localizedHref(path, lang)}`;
}

/** Ends a sentence with a full stop, unless it already has one (a Lithuanian date ends in "d.") */
function sentence(text: string): string {
  return text.endsWith('.') ? text : `${text}.`;
}

/** A Markdown list */
function list(items: readonly string[]): string {
  return items.map((item) => `- ${item}`).join('\n');
}

/** Inline runs of a post as plain text (a link keeps its words) */
function inlineText(runs: readonly Inline[]): string {
  return runs
    .map((run) => (typeof run === 'string' ? run : 'strong' in run ? run.strong : 'em' in run ? run.em : run.link))
    .join('');
}

/** Hub text with its links as Markdown links, in the hub's language */
function richText(text: RichText, lang: PostLang): string {
  if (typeof text === 'string') return text;
  return text.map((part) => (typeof part === 'string' ? part : `[${part.text}](${url(part.href, lang)})`)).join('');
}

/** A founder's role as the About page shows it, in a language */
function founderRole(name: string, lang: PostLang): string {
  const key = name.split(' ')[0]?.toLowerCase();
  const founder = founders.find((entry) => entry.name === name);
  return serverTranslations(lang)[`about.founder.${key}.role`] ?? founder?.role ?? '';
}

/** "Monday to Friday 9:00 to 17:00", the hours the footer shows */
function openingHours(): string {
  const [hours] = OPENING_HOURS;
  const time = (value: string): string => value.replace(/^0/, '');
  return `${hours.dayOfWeek[0]} to ${hours.dayOfWeek[hours.dayOfWeek.length - 1]} ${time(hours.opens)} to ${time(hours.closes)}`;
}

function header(): string {
  const author = AI_POSTS_AUTHOR;
  const anchor = founderAnchor(author);
  return [
    `# ${SITE_CONFIG.name}`,
    `> ${COMPANY.brand} (${COMPANY.registerName}, company code ${COMPANY.code}) builds custom AI solutions for businesses in Lithuania and the EU and offers software engineering services. This is the full text behind ${SITE}/llms.txt: company facts, services, common questions, a summary of every article with the key points of the AI articles, and the AI glossary, in English and Lithuanian. It is built from the same content as the pages. The AI articles and the glossary are by [${author}](${SITE}/about#${anchor}) (${founderRole(author, 'en')}).`,
    `Lietuviškai: ${COMPANY.brand} kuria individualius DI sprendimus verslui Lietuvoje ir ES bei teikia programinės įrangos inžinerijos paslaugas. Šiame faile rasite įmonės duomenis, paslaugas, dažniausiai užduodamus klausimus, visų straipsnių santraukas, DI straipsnių svarbiausius teiginius ir DI terminų žodyną anglų ir lietuvių kalbomis. Failas sudaromas iš to paties turinio, kurį rodo svetainės puslapiai. DI straipsnių ir žodyno autorius: [${author}](${SITE}/about?lang=lt#${anchor}) (${founderRole(author, 'lt').replace(/^\p{Lu}/u, (c) => c.toLocaleLowerCase('lt'))}).`,
  ].join('\n\n');
}

function companyFacts(): string {
  return [
    '## Company facts',
    list([
      `Brand: ${COMPANY.brand}`,
      `Legal name: ${COMPANY.registerName} (small partnership, Lithuania)`,
      `Company code: ${COMPANY.code}`,
      `Registered: ${day(SITE_CONFIG.foundingDate, 'en')}, Register of Legal Entities of Lithuania`,
      `Registered office: ${COMPANY.street}, ${COMPANY.city}, Lithuania`,
      `Founders: ${founders.map(({ name }) => `${name} (${founderRole(name, 'en')})`).join(', ')}`,
      `Contact: ${COMPANY.emails.general}, ${COMPANY.phone}, ${openingHours()} Vilnius time`,
      'Languages: Lithuanian and English',
      `Website: ${SITE}`,
    ]),
  ].join('\n\n');
}

function services(): string {
  // The six core services, then those with their own page outside the catalog (AI training, invoice checking)
  const ai = [...SERVICE_ANCHORS, ...MORE_SERVICE_KEYS].map((anchor) => {
    const service = SERVICES[anchor];
    const path = PAGES[service.pageKey]!.canonical;
    return [
      `### [${service.en.name}](${url(path)})`,
      service.en.description,
      `Lietuviškai: [${service.lt.name}](${url(path, 'lt')}). ${service.lt.description}`,
    ].join('\n\n');
  });
  const { engineering } = HUB_CONTENT.en;
  const engineeringItems = [
    ...engineering.cards.map((card) => `${card.title}: ${card.body}`),
    ...engineering.links.map((link) =>
      link.href ? `[${link.title}](${url(link.href)}): ${richText(link.text, 'en')}` : `${link.title}: ${richText(link.text, 'en')}`
    ),
  ];
  return [
    '## Services',
    ...ai,
    `### ${engineering.heading}`,
    engineering.intro,
    list(engineeringItems),
  ].join('\n\n');
}

function faq(lang: PostLang): string {
  const { faq: questions } = HUB_CONTENT[lang];
  const page = PAGES.services!;
  const title = lang === 'lt' && page.lt ? page.lt.title : page.title;
  return [
    `## ${questions.heading}`,
    `[${title}](${url(page.canonical, lang)})`,
    ...questions.items.map((item) => `### ${item.question}\n\n${item.answer}`),
  ].join('\n\n');
}

function aiPosts(lang: PostLang): string {
  const other: PostLang = lang === 'lt' ? 'en' : 'lt';
  const text = TEXT[lang];
  const sections = AI_POST_SLUGS.map((slug) => {
    const post = AI_BLOG_POSTS[slug];
    const content = AI_POST_CONTENT[slug][lang];
    const title = lang === 'lt' ? post.lt.title : post.title;
    const updated =
      post.modifiedTime.slice(0, 10) === post.publishedTime.slice(0, 10)
        ? ''
        : `, ${text.updated} ${day(post.modifiedTime, lang)}`;
    return [
      `### [${title}](${url(post.canonical, lang)})`,
      `${sentence(`${text.byline} ${post.author}, ${text.published} ${day(post.publishedTime, lang)}${updated}`)} ${text.otherVersion} ${url(post.canonical, other)}`,
      AI_POST_SUMMARIES[slug][lang],
      `${content.summary.label}:`,
      list(content.summary.items.map(inlineText)),
      `${content.keyPoints.heading}:`,
      list(content.keyPoints.items),
    ].join('\n\n');
  });
  return [`## ${text.posts}`, ...sections].join('\n\n');
}

function olderPosts(): string {
  const posts = Object.values(BLOG_POSTS)
    .filter((post) => !isAiPostSlug(post.slug))
    .sort((a, b) => Date.parse(b.publishedTime) - Date.parse(a.publishedTime));
  return [
    '## Software engineering articles (in English)',
    ...posts.map((post) =>
      [
        `### [${post.title}](${url(post.canonical)})`,
        sentence(`By ${post.author}, published ${day(post.publishedTime, 'en')}`),
        post.description,
      ].join('\n\n')
    ),
  ].join('\n\n');
}

function glossary(lang: PostLang): string {
  const content = GLOSSARY_CONTENT[lang];
  const page = PAGES[GLOSSARY_PAGE_KEY]!;
  const path = glossaryPath(lang);
  const byline = `${content.labels.by} ${AI_POSTS_AUTHOR}. ${sentence(`${content.labels.updated} ${day(page.modifiedTime, lang)}`)}`;
  const sections = glossarySections(lang).map((section) =>
    [
      `### ${section.heading}`,
      section.intro,
      ...section.terms.map((term) =>
        [`#### [${term.term}](${SITE}${path}#${term.id})`, term.definition, `${content.labels.ask} ${term.ask}`].join('\n\n')
      ),
    ].join('\n\n')
  );
  return [`## ${content.h1}`, `${SITE}${path}`, byline, ...content.intro, ...sections].join('\n\n');
}

/** The whole file: Markdown in the llms.txt style, ending with a newline */
export function buildLlmsFull(): string {
  return `${[
    header(),
    companyFacts(),
    services(),
    faq('en'),
    faq('lt'),
    aiPosts('en'),
    aiPosts('lt'),
    olderPosts(),
    glossary('en'),
    glossary('lt'),
  ].join('\n\n')}\n`;
}

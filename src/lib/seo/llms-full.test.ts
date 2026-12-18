/** @jest-environment node */
import { GLOSSARY_CONTENT, GLOSSARY_TERM_IDS, glossaryPath } from '@/app/[lang]/ai-glossary';
import { AI_POST_CONTENT } from '@/app/[lang]/blog/ai-posts';
import { AI_POST_SUMMARIES } from '@/app/[lang]/blog/ai-posts/summaries';
import { HUB_CONTENT } from '@/app/[lang]/services/hub-content';
import { GET } from '@/app/llms-full.txt/route';
import { COMPANY } from '@/lib/legal/company';
import { isBilingualPath } from '@/lib/localize';
import { AI_BLOG_POSTS, AI_POST_SLUGS, AI_POSTS_AUTHOR, isAiPostSlug } from './blog-ai-posts';
import { BLOG_POSTS, MORE_SERVICE_KEYS, PAGES, SERVICES, SERVICE_ANCHORS, SITE_CONFIG } from './data';
import { buildLlmsFull } from './llms-full';

const SITE = SITE_CONFIG.url;
const text = buildLlmsFull();
const words = (value: string): number => value.trim().split(/\s+/).length;
const langs = ['en', 'lt'] as const;
const versions = AI_POST_SLUGS.flatMap((slug) => langs.map((lang) => [slug, lang] as const));

/** The text under each "### [title](address)" heading, by address */
const sections = new Map(
  text
    .split('\n### ')
    .slice(1)
    .filter((part) => part.startsWith('['))
    .map((part) => [part.slice(part.indexOf('](') + 2, part.indexOf(')\n')), part] as const)
);

describe('/llms-full.txt', () => {
  it('is served as UTF-8 plain text, built at build time', async () => {
    const response = GET();
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe('text/plain; charset=utf-8');
    expect(await response.text()).toBe(text);
  });

  it('opens like llms.txt, points to it, ends with a newline and has no en or em dash', () => {
    expect(text.startsWith('# Maxwell Software Solutions\n\n> ')).toBe(true);
    expect(text).toContain(`${SITE}/llms.txt`);
    expect(text.endsWith('\n')).toBe(true);
    expect(text).not.toMatch(/[\u2013\u2014]/);
    expect(text).not.toMatch(/\n{3,}/);
  });

  it('gives the company facts from the same source as the footer and legal pages', () => {
    for (const fact of [COMPANY.registerName, COMPANY.code, COMPANY.street, COMPANY.city, COMPANY.emails.general, COMPANY.phone]) {
      expect(text).toContain(fact);
    }
    expect(text).toContain('Registered: 3 October 2025');
    expect(text).toContain('Mantas Maxwell Brasiunas (Founder, AI software engineer)');
  });

  it('lists every AI service with its description, in English and Lithuanian, and the engineering services', () => {
    for (const anchor of [...SERVICE_ANCHORS, ...MORE_SERVICE_KEYS]) {
      const service = SERVICES[anchor];
      const path = PAGES[service.pageKey]!.canonical;
      expect(text).toContain(`### [${service.en.name}](${SITE}${path})\n\n${service.en.description}`);
      expect(text).toContain(`[${service.lt.name}](${SITE}${path}?lang=lt). ${service.lt.description}`);
    }
    for (const link of HUB_CONTENT.en.engineering.links) {
      if (link.href) expect(text).toContain(`[${link.title}](${SITE}${link.href})`);
    }
  });

  it.each(langs)('gives every question of the services FAQ with its answer (%s)', (lang) => {
    const { faq } = HUB_CONTENT[lang];
    expect(text).toContain(`\n## ${faq.heading}\n`);
    for (const item of faq.items) expect(text).toContain(`### ${item.question}\n\n${item.answer}`);
  });

  it('has one section for each post, each AI post in both languages', () => {
    const expected = Object.values(BLOG_POSTS).flatMap((post) =>
      post.lt ? [`${SITE}${post.canonical}`, `${SITE}${post.canonical}?lang=lt`] : [`${SITE}${post.canonical}`]
    );
    const posts = [...sections.keys()].filter((address) => address.startsWith(`${SITE}/blog/`));
    expect(posts.sort()).toEqual(expected.sort());
  });

  it.each(versions)('%s (%s): title, author, dates, a 40 to 70 word summary and the boxes the page shows', (slug, lang) => {
    const address = `${SITE}/blog/${slug}${lang === 'lt' ? '?lang=lt' : ''}`;
    const [heading, byline, summary, shortLabel, shortList, label, keyList] = (sections.get(address) ?? '').split('\n\n');
    const post = AI_BLOG_POSTS[slug];
    const { title } = lang === 'lt' ? post.lt : post;
    const content = AI_POST_CONTENT[slug][lang];
    expect(heading).toBe(`[${title}](${address})`);
    expect(byline).toContain(AI_POSTS_AUTHOR);
    expect(byline).not.toContain('..');
    expect(summary).toBe(AI_POST_SUMMARIES[slug][lang]);
    expect(words(summary ?? '')).toBeGreaterThanOrEqual(40);
    expect(words(summary ?? '')).toBeLessThanOrEqual(70);
    expect(shortLabel).toBe(`${content.summary.label}:`);
    expect(shortList?.split('\n')).toHaveLength(content.summary.items.length);
    expect(label).toBe(`${content.keyPoints.heading}:`);
    expect(keyList?.trim().split('\n')).toEqual(content.keyPoints.items.map((item) => `- ${item}`));
  });

  it('gives each older post its title, author, date and description', () => {
    for (const post of Object.values(BLOG_POSTS).filter((entry) => !isAiPostSlug(entry.slug))) {
      const section = sections.get(`${SITE}${post.canonical}`) ?? '';
      expect(section).toContain(`[${post.title}](${SITE}${post.canonical})`);
      expect(section).toContain(`By ${post.author}, published`);
      expect(section).toContain(post.description);
    }
  });

  it.each(langs)('gives every glossary term with its own address, definition and question (%s)', (lang) => {
    const content = GLOSSARY_CONTENT[lang];
    expect(text).toContain(`\n## ${content.h1}\n`);
    for (const id of GLOSSARY_TERM_IDS) {
      const term = content.terms[id];
      expect(text).toContain(
        `#### [${term.term}](${SITE}${glossaryPath(lang)}#${id})\n\n${term.definition}\n\n${content.labels.ask} ${term.ask}`
      );
    }
  });

  it('links only pages of the site that exist, with ?lang=lt only where the page has a Lithuanian version', () => {
    const registry = new Set([...Object.values(PAGES), ...Object.values(BLOG_POSTS)].map((page) => page.canonical));
    const links = Array.from(text.matchAll(/\]\((https:\/\/[^)\s]+)\)/g), (match) => match[1]!);
    const own = links.filter((link) => link.startsWith(`${SITE}/`));
    expect(own.length).toBeGreaterThan(100);
    for (const link of own) {
      const address = new URL(link);
      expect(registry.has(address.pathname)).toBe(true);
      if (address.search) {
        expect(address.search).toBe('?lang=lt');
        expect(isBilingualPath(address.pathname)).toBe(true);
      }
    }
  });
});

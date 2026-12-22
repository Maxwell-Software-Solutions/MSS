import { existsSync, readFileSync } from 'fs';
import { join } from 'path';
import { render, within } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import { LanguageProvider } from '@/lib/LanguageContext';
import { AI_BLOG_POSTS, AI_POST_SLUGS, type AiPostSlug } from '@/lib/seo/blog-ai-posts';
import { localizedHref } from '@/lib/localize';
import { GLOSSARY_TERM_IDS } from '../../ai-glossary/structure';
import { AI_POST_ART, AI_POST_CONTENT } from '.';
import { englishPart } from './AiPost';
import { inlineText, type AiPostContent, type Inline, type PostLang } from './types';
import { SERVICE_PAGE_CONTENT } from '../../services/service-pages';
import ActPage, { generateMetadata as actMetadata } from '../ai-act-for-companies/page';
import AdoptionPage, { generateMetadata as adoptionMetadata } from '../ai-adoption-lithuania/page';
import AgentsPage, { generateMetadata as agentsMetadata } from '../ai-agents-for-business/page';
import AutomationPage, { generateMetadata as automationMetadata } from '../ai-business-process-automation/page';
import ChoosingPage, { generateMetadata as choosingMetadata } from '../choosing-ai-tools-for-business/page';
import ContextPage, { generateMetadata as contextMetadata } from '../ai-context-engineering/page';
import SoftwarePage, { generateMetadata as softwareMetadata } from '../ai-in-software-development/page';
import SecurityPage, { generateMetadata as securityMetadata } from '../ai-security-risks/page';
import DataPage, { generateMetadata as dataMetadata } from '../data-security-for-ai/page';
import DatadogPage, { generateMetadata as datadogMetadata } from '../datadog-ai-security-monitoring/page';
import WorkingPage, { generateMetadata as workingMetadata } from '../working-with-ai/page';
import PolicyPage, { generateMetadata as policyMetadata } from '../ai-use-policy/page';

expect.extend(toHaveNoViolations);

jest.mock('@/lib/LanguageContext');

// BlogPosting comes from the registry (BLOG_POSTS), into which data.ts spreads AI_BLOG_POSTS. Should the registry not
// hold the AI posts yet, the test adds them the same way; once it does, this changes nothing.
jest.mock('@/lib/seo/data', () => {
  const actual = jest.requireActual('@/lib/seo/data');
  const { AI_BLOG_POSTS: aiPosts } = jest.requireActual('@/lib/seo/blog-ai-posts');
  return { ...actual, BLOG_POSTS: { ...aiPosts, ...actual.BLOG_POSTS } };
});

type PageProps = { params: Promise<{ lang: string }> };

const pages: Record<AiPostSlug, [(props: PageProps) => Promise<ReactElement>, (props: PageProps) => Promise<Metadata>]> = {
  'ai-act-for-companies': [ActPage, actMetadata],
  'choosing-ai-tools-for-business': [ChoosingPage, choosingMetadata],
  'ai-use-policy': [PolicyPage, policyMetadata],
  'ai-adoption-lithuania': [AdoptionPage, adoptionMetadata],
  'ai-agents-for-business': [AgentsPage, agentsMetadata],
  'ai-business-process-automation': [AutomationPage, automationMetadata],
  'ai-context-engineering': [ContextPage, contextMetadata],
  'ai-in-software-development': [SoftwarePage, softwareMetadata],
  'ai-security-risks': [SecurityPage, securityMetadata],
  'data-security-for-ai': [DataPage, dataMetadata],
  'datadog-ai-security-monitoring': [DatadogPage, datadogMetadata],
  'working-with-ai': [WorkingPage, workingMetadata],
};

const SITE = 'https://www.maxwellsoftwaresolutions.com';
const AUTHOR = 'Mantas Maxwell Brasiunas';
const PERSON_ID = `${SITE}/about#mantas-maxwell-brasiunas`;
const DASHES = /[–—]/;

/** A day the AI posts were published or changed on */
type PublishedDay = '2026-12-10' | '2026-12-11' | '2026-12-17' | '2026-12-22';
/** Publication day of each AI post: the first eight share 10 December 2026 */
const PUBLISHED: Partial<Record<AiPostSlug, PublishedDay>> = {
  'ai-adoption-lithuania': '2026-12-11',
  'ai-use-policy': '2026-12-17',
  'ai-act-for-companies': '2026-12-22',
  'choosing-ai-tools-for-business': '2026-12-22',
};
const published = (slug: AiPostSlug): PublishedDay => PUBLISHED[slug] ?? '2026-12-10';
/**
 * Last change of each AI post. On 17 December 2026 the data post moved to Eurostat's 2026 figures, data security was
 * brought up to date and working with AI corrected on what the AI Act asks about training. On 22 December 2026
 * automation gained AI against RPA, examples by department and the kinds of tools; agents the approval steps of
 * 13 platforms; AI in software development AI-assisted coding and the lifecycle; context engineering prompt
 * engineering, tools and memory and long tasks; working with AI a section on
 * agents; and the three security posts the AI Guard facts and ratings (Datadog), the EU rules (AI security risks) and
 * the data processing agreement and transfers (data security). The AI use policy gained links to the AI Act and AI tool
 * choice posts.
 */
const UPDATED: Partial<Record<AiPostSlug, PublishedDay>> = {
  'ai-adoption-lithuania': '2026-12-17',
  'ai-agents-for-business': '2026-12-22',
  'ai-business-process-automation': '2026-12-22',
  'ai-security-risks': '2026-12-22',
  'ai-use-policy': '2026-12-22',
  'data-security-for-ai': '2026-12-22',
  'datadog-ai-security-monitoring': '2026-12-22',
  'working-with-ai': '2026-12-22',
  'ai-context-engineering': '2026-12-22',
  'ai-in-software-development': '2026-12-22',
};
const updated = (slug: AiPostSlug): PublishedDay => UPDATED[slug] ?? published(slug);

/** A publication day as readers see it */
const SHOWN_DATE: Record<PublishedDay, Record<PostLang, string>> = {
  '2026-12-10': { en: 'December 10, 2026', lt: '2026 m. gruodžio 10 d.' },
  '2026-12-11': { en: 'December 11, 2026', lt: '2026 m. gruodžio 11 d.' },
  '2026-12-17': { en: 'December 17, 2026', lt: '2026 m. gruodžio 17 d.' },
  '2026-12-22': { en: 'December 22, 2026', lt: '2026 m. gruodžio 22 d.' },
};

/** The service page each post's "/services" link leads to */
const SERVICE_PAGE: Record<AiPostSlug, string> = {
  'ai-act-for-companies': '/services/ai-strategy',
  'choosing-ai-tools-for-business': '/services/ai-strategy',
  'ai-use-policy': '/services/ai-strategy',
  'ai-adoption-lithuania': '/services/ai-strategy',
  'ai-agents-for-business': '/services/ai-agents',
  'ai-business-process-automation': '/services/process-automation',
  'data-security-for-ai': '/services/ai-strategy',
  'ai-security-risks': '/services/ai-strategy',
  'ai-context-engineering': '/services/custom-ai-solutions',
  'ai-in-software-development': '/services/ai-strategy',
  'working-with-ai': '/services/ai-strategy',
  'datadog-ai-security-monitoring': '/services/ai-product-development',
};

async function renderPost(slug: AiPostSlug, lang: PostLang): Promise<ReturnType<typeof render>> {
  const [Page] = pages[slug];
  const element = await Page({ params: Promise.resolve({ lang }) });
  return render(<LanguageProvider initialLanguage={lang}>{element}</LanguageProvider>);
}

function jsonLd(container: HTMLElement): Array<Record<string, unknown>> {
  return Array.from(container.querySelectorAll('script[type="application/ld+json"]')).map(
    (script) => JSON.parse(script.textContent ?? '{}') as Record<string, unknown>
  );
}

/** Internal link targets of a list of inline runs */
const internalHrefs = (runs: readonly Inline[]): string[] =>
  runs.flatMap((run) => (typeof run !== 'string' && 'href' in run && run.href.startsWith('/') ? [run.href] : []));

const versions = AI_POST_SLUGS.flatMap((slug) => (['en', 'lt'] as const).map((lang) => [slug, lang] as const));

describe('AI post registry entries', () => {
  it('has content, art and a page for every AI post', () => {
    expect(Object.keys(AI_BLOG_POSTS).sort()).toEqual([...AI_POST_SLUGS].sort());
    expect(Object.keys(AI_POST_CONTENT).sort()).toEqual([...AI_POST_SLUGS].sort());
    expect(Object.keys(pages).sort()).toEqual([...AI_POST_SLUGS].sort());
    for (const slug of AI_POST_SLUGS) {
      expect(existsSync(join(process.cwd(), 'public', AI_POST_ART[slug].src))).toBe(true);
    }
  });

  it.each(AI_POST_SLUGS)('%s: author, address and dates', (slug) => {
    const post = AI_BLOG_POSTS[slug];
    expect(post.slug).toBe(slug);
    expect(post.canonical).toBe(`/blog/${slug}`);
    expect(post.author).toBe(AUTHOR);
    expect(post.publishedTime).toBe(published(slug));
    expect(post.modifiedTime).toBe(updated(slug));
    expect(post.ogType).toBe('article');
  });

  it.each(versions)('%s (%s): rendered title 30 to 60, description 70 to 160, H1 equals the text', (slug, lang) => {
    const post = AI_BLOG_POSTS[slug];
    const version = lang === 'lt' ? post.lt : post;
    expect(`${version.seoTitle} | Maxwell`.length).toBeGreaterThanOrEqual(30);
    expect(`${version.seoTitle} | Maxwell`.length).toBeLessThanOrEqual(60);
    expect(version.description.length).toBeGreaterThanOrEqual(70);
    expect(version.description.length).toBeLessThanOrEqual(160);
    expect(AI_POST_CONTENT[slug][lang].title).toBe(version.title);
    expect(AI_POST_CONTENT[slug][lang].lang).toBe(lang);
  });

  it.each(versions)('%s (%s): 3 to 5 key points of at most 25 words each', (slug, lang) => {
    const { summary, keyPoints } = AI_POST_CONTENT[slug][lang];
    // The two boxes are styled as a pair, so every post uses the same two labels
    expect(summary.label).toBe(lang === 'lt' ? 'Trumpai' : 'In short');
    expect(keyPoints.heading).toBe(lang === 'lt' ? 'Svarbiausia' : 'Key points');
    expect(keyPoints.items.length).toBeGreaterThanOrEqual(3);
    expect(keyPoints.items.length).toBeLessThanOrEqual(5);
    for (const item of keyPoints.items) expect(item.trim().split(/\s+/).length).toBeLessThanOrEqual(25);
  });

  it.each(versions)('%s (%s): the key points add to the "In short" box instead of repeating it', (slug, lang) => {
    const { summary, keyPoints } = AI_POST_CONTENT[slug][lang];
    const words = (text: string): Set<string> => new Set(text.toLowerCase().match(/[a-z0-9ąčęėįšųūž]+/g) ?? []);
    const plain = (runs: readonly Inline[]): string =>
      runs.map((run) => (typeof run === 'string' ? run : 'strong' in run ? run.strong : 'em' in run ? run.em : run.link)).join('');
    // A point repeats a bullet when they share half the words of the shorter one
    const repeats = keyPoints.items.flatMap((point) =>
      summary.items.flatMap((item) => {
        const [a, b] = [words(point), words(plain(item))];
        const shared = [...a].filter((word) => b.has(word)).length / Math.min(a.size, b.size);
        return shared >= 0.5 ? [`${point} | ${plain(item)}`] : [];
      })
    );
    expect(repeats).toEqual([]);
  });

  it('links glossary terms that exist, the same ones in both languages', () => {
    const terms = (slug: AiPostSlug, lang: PostLang): string[] =>
      [...JSON.stringify(AI_POST_CONTENT[slug][lang]).matchAll(/\/ai-glossary#([a-z0-9-]+)/g)].map((match) => match[1]!);
    for (const slug of AI_POST_SLUGS) {
      expect(terms(slug, 'lt')).toEqual(terms(slug, 'en'));
      for (const term of terms(slug, 'en')) expect(GLOSSARY_TERM_IDS).toContain(term);
    }
  });

  it.each(versions)('%s (%s): links to parts of other AI posts lead to headings that exist there', (slug, lang) => {
    const links = [...JSON.stringify(AI_POST_CONTENT[slug][lang]).matchAll(/"href":"\/blog\/([a-z0-9-]+)#([a-z0-9-]+)"/g)];
    const missing = links.filter(([, post, id]) => {
      const { body } = AI_POST_CONTENT[post as AiPostSlug][lang];
      return !body.some((block) => 'id' in block && block.id === id);
    });
    expect(missing.map(([link]) => link)).toEqual([]);
  });

  it('gives every version its own title and description', () => {
    const all = AI_POST_SLUGS.flatMap((slug) => [AI_BLOG_POSTS[slug], AI_BLOG_POSTS[slug].lt]);
    const seoTitles = all.map((v) => v.seoTitle);
    const descriptions = all.map((v) => v.description);
    expect(new Set(seoTitles).size).toBe(seoTitles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it('has no en or em dash in the registry entries, the text or the art', () => {
    expect(JSON.stringify(AI_BLOG_POSTS)).not.toMatch(DASHES);
    expect(JSON.stringify(AI_POST_CONTENT)).not.toMatch(DASHES);
    expect(JSON.stringify(AI_POST_ART)).not.toMatch(DASHES);
    for (const slug of AI_POST_SLUGS) {
      const svg = readFileSync(join(process.cwd(), 'public', AI_POST_ART[slug].src), 'utf8');
      expect(svg).not.toMatch(DASHES);
      expect(svg).not.toMatch(/<(text|tspan)\b/);
    }
  });
});

describe.each(versions)('%s (%s)', (slug, lang) => {
  const post = AI_BLOG_POSTS[slug];
  const version = lang === 'lt' ? post.lt : post;
  const content = AI_POST_CONTENT[slug][lang];
  const url = lang === 'lt' ? `${SITE}/blog/${slug}?lang=lt` : `${SITE}/blog/${slug}`;
  const image = `${SITE}/blog/${slug}/opengraph-image/${lang === 'lt' ? 'og-lt' : 'og'}`;
  // The markup names the hero art, which has no text in it; only og:image is the title card
  const art = { '@type': 'ImageObject', url: `${SITE}${AI_POST_ART[slug].src}`, width: 1200, height: 630 };

  it('has one h1, the registry title, in an article marked with its language', async () => {
    const { container } = await renderPost(slug, lang);
    const h1s = container.querySelectorAll('h1');
    expect(h1s).toHaveLength(1);
    expect(h1s[0]?.textContent).toBe(version.title);
    expect(container.querySelector('article.article')).toHaveAttribute('lang', lang);
  });

  it('never skips a heading level and has no duplicate ids', async () => {
    const { container } = await renderPost(slug, lang);
    const levels = Array.from(container.querySelectorAll('h1, h2, h3, h4, h5, h6')).map((h) => Number(h.tagName.slice(1)));
    expect(levels[0]).toBe(1);
    expect(levels.filter((level, i) => i > 0 && level > levels[i - 1]! + 1)).toEqual([]);
    expect(levels).not.toContain(4);
    const ids = Array.from(container.querySelectorAll('[id]')).map((element) => element.id);
    expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);
  });

  it('shows the byline linked to the author on the About page, the published date and the updated date', async () => {
    const { container } = await renderPost(slug, lang);
    const meta = container.querySelector('.article-meta') as HTMLElement;
    expect(meta.textContent).toContain(lang === 'lt' ? `Autorius: ${AUTHOR}` : `By ${AUTHOR}`);
    expect(within(meta).getByRole('link', { name: AUTHOR })).toHaveAttribute(
      'href',
      localizedHref('/about#mantas-maxwell-brasiunas', lang)
    );
    const times = Array.from(meta.querySelectorAll('time'));
    // The updated date always shows the last change (the published day if none since), as dateModified and the sitemap
    expect(times.map((time) => time.getAttribute('datetime'))).toEqual([published(slug), updated(slug)]);
    const day = SHOWN_DATE[published(slug)][lang];
    const changed = SHOWN_DATE[updated(slug)][lang];
    expect(meta.textContent).toContain(lang === 'lt' ? `Paskelbta ${day}` : `Published ${day}`);
    expect(meta.textContent).toContain(lang === 'lt' ? `Atnaujinta ${changed}` : `Updated ${changed}`);
    expect(meta.textContent).toContain(version.readTime);
    expect(meta.textContent).toContain(version.category);
  });

  it('shows the opening, the summary, the body, the key points, the FAQ and the sources in full', async () => {
    const { container } = await renderPost(slug, lang);
    // An outside link inside a sentence carries a hint for screen readers, which is not part of the post's text
    const hint = lang === 'lt' ? ' (atsidaro naujame skirtuke)' : ' (opens in a new tab)';
    const text = (container.querySelector('.prose-flow')?.textContent ?? '').replaceAll(hint, '');
    const plain = (runs: readonly Inline[]): string =>
      runs.map((run) => (typeof run === 'string' ? run : 'strong' in run ? run.strong : 'em' in run ? run.em : run.link)).join('');
    for (const paragraph of content.intro) expect(text).toContain(plain(paragraph));
    expect(text).toContain(content.summary.label);
    for (const item of content.summary.items) expect(text).toContain(plain(item));
    for (const block of content.body) {
      if (block.type === 'h2' || block.type === 'h3') expect(text).toContain(block.text);
      if (block.type === 'p') expect(text).toContain(plain(block.content));
      if (block.type === 'ul' || block.type === 'ol') block.items.forEach((item) => expect(text).toContain(plain(item)));
      if (block.type === 'table') [...block.head, ...block.rows.flat()].forEach((cell) => expect(text).toContain(cell));
      if (block.type === 'barChart') {
        const bars = block.bars.flatMap((bar) => [bar.label, bar.display]);
        [block.title, block.unit, ...block.head, ...bars, block.source].forEach((cell) => expect(text).toContain(cell));
        const image = container.querySelector(`figure#${block.id} svg[role="img"]`);
        expect(image?.getAttribute('aria-label')).toContain(block.title);
      }
      if (block.type === 'image') {
        const image = container.querySelector(`figure#${block.id} > a[href="${block.src}"] > img`);
        expect(image).toHaveAttribute('src', block.src);
        expect(image).toHaveAttribute('alt', block.alt);
        // Its size is known before it loads, so the text under it does not jump; it loads when the reader gets near
        expect(image).toHaveAttribute('width', String(block.width));
        expect(image).toHaveAttribute('height', String(block.height));
        expect(image).toHaveAttribute('loading', 'lazy');
        expect(container.querySelector(`figure#${block.id} > figcaption`)?.textContent).toBe(block.caption);
        // Its figures as text, folded under it like those of the drawn charts
        const rows = container.querySelectorAll(`figure#${block.id} > details tbody tr`);
        expect(Array.from(rows, (row) => Array.from(row.children, (cell) => cell.textContent))).toEqual(block.table.rows);
        expect(existsSync(join(process.cwd(), 'public', block.src))).toBe(true);
      }
    }
    expect(text).toContain(content.keyPoints.heading);
    for (const item of content.keyPoints.items) expect(text).toContain(item);
    for (const source of content.sources.items) expect(text).toContain(source.title);
    // The labels of grouped sources, in order, each right over a list
    const labels = Array.from(container.querySelectorAll('h2#sources ~ p > strong:only-child'));
    expect(labels.map((label) => label.textContent)).toEqual(content.sources.items.flatMap(({ group }) => group ?? []));
    for (const label of labels) expect(label.parentElement?.nextElementSibling?.tagName).toBe('UL');
    expect(container.querySelector('.article-art img')).toHaveAttribute('src', AI_POST_ART[slug].src);
    expect(container.querySelector('.article-art img')).toHaveAttribute('alt', AI_POST_ART[slug].alt[lang]);
    expect(container.querySelector('.article-art img')).toHaveAttribute('fetchpriority', 'high');
    // The data post leads with figures: its art is a low band, so they are on the first screen of a laptop
    expect(container.querySelectorAll('.article-art-wide')).toHaveLength(slug === 'ai-adoption-lithuania' ? 1 : 0);
  });

  it('shows the key points as an H2 box right before "How we can help", listed in the contents', async () => {
    const { container } = await renderPost(slug, lang);
    const heading = container.querySelector('h2#key-points');
    expect(heading?.textContent).toBe(content.keyPoints.heading);
    expect(Array.from(heading?.parentElement?.querySelectorAll('li') ?? [], (item) => item.textContent)).toEqual(
      content.keyPoints.items
    );
    const ids = Array.from(container.querySelectorAll('.prose-flow h2[id]'), (h2) => h2.id);
    expect(ids[ids.indexOf('key-points') + 1]).toBe(lang === 'lt' ? 'kaip-galime-padeti' : 'how-we-can-help');
    expect(container.querySelector('.toc a[href="#key-points"]')?.textContent).toBe(`• ${content.keyPoints.heading}`);
  });

  it('shows the FAQ, and its FAQPage JSON-LD says exactly what the page shows', async () => {
    const { container } = await renderPost(slug, lang);
    const items = Array.from(container.querySelectorAll('.qa-item')).map((item) => ({
      question: item.querySelector('h3')?.textContent,
      // Without the hidden "opens in a new tab" note of a source link
      answer: Array.from(item.querySelector('p')!.childNodes, (node) => (node.firstChild ?? node).textContent).join(''),
    }));
    expect(items).toEqual(content.faq.items.map((item) => ({ question: item.question, answer: inlineText(item.answer) })));
    const faq = jsonLd(container).find((node) => node['@type'] === 'FAQPage');
    expect(faq).toMatchObject({ '@id': `${url}#faq`, inLanguage: lang });
    expect(faq?.['mainEntity']).toEqual(
      items.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } }))
    );
    expect(container.querySelector('h2#faq')?.textContent).toBe(content.faq.heading);
  });

  it('carries a WebPage that names its language, breadcrumb, main entity, text-free art and other language version', async () => {
    const { container } = await renderPost(slug, lang);
    const webPage = jsonLd(container).find((node) => node['@type'] === 'WebPage');
    const other = lang === 'lt' ? `${SITE}/blog/${slug}` : `${SITE}/blog/${slug}?lang=lt`;
    expect(webPage).toMatchObject({
      '@id': `${url}#webpage`,
      url,
      name: `${version.seoTitle} | Maxwell`,
      description: version.description,
      inLanguage: lang,
      isPartOf: { '@id': `${SITE}/#website` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      mainEntity: { '@id': `${url}#article` },
      dateModified: `${updated(slug)}T00:00:00.000Z`,
      primaryImageOfPage: art,
      ...(lang === 'lt'
        ? { translationOfWork: { '@id': `${other}#webpage` } }
        : { workTranslation: { '@id': `${other}#webpage` } }),
    });
  });

  it('carries BlogPosting with the Person author, its language and its text-free art', async () => {
    const { container } = await renderPost(slug, lang);
    const nodes = jsonLd(container);
    // The data post also describes its chart and its data file (adoption-data.test.ts)
    const data = slug === 'ai-adoption-lithuania' ? ['ImageObject', 'Dataset'] : [];
    expect(nodes.map((node) => node['@type'])).toEqual(['BreadcrumbList', 'WebPage', 'BlogPosting', 'FAQPage', ...data]);
    expect(nodes[0]?.['@id']).toBe(`${url}#breadcrumb`);
    expect(nodes[2]).toMatchObject({
      '@id': `${url}#article`,
      url,
      mainEntityOfPage: { '@id': `${url}#webpage` },
      isPartOf: { '@id': `${SITE}/#website` },
      inLanguage: lang,
      headline: version.title,
      description: version.description,
      datePublished: `${published(slug)}T00:00:00.000Z`,
      dateModified: `${updated(slug)}T00:00:00.000Z`,
      author: { '@type': 'Person', '@id': PERSON_ID, name: AUTHOR, url: PERSON_ID },
      publisher: { '@id': `${SITE}/#organization` },
      image: art,
      articleSection: version.category,
      keywords: version.tags,
    });
    expect(nodes[0]?.['itemListElement']).toEqual(
      lang === 'lt'
        ? [
            { '@type': 'ListItem', position: 1, name: 'Pradžia', item: `${SITE}/?lang=lt` },
            { '@type': 'ListItem', position: 2, name: 'Tinklaraštis', item: `${SITE}/blog?lang=lt` },
            { '@type': 'ListItem', position: 3, name: version.title, item: url },
          ]
        : [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
            { '@type': 'ListItem', position: 3, name: version.title, item: url },
          ]
    );
  });

  it('links pages of the site in its own language and the matching service page', async () => {
    const { container } = await renderPost(slug, lang);
    const expected = [
      ...content.intro.flatMap(internalHrefs),
      ...content.summary.items.flatMap(internalHrefs),
      ...content.body.flatMap((block) => {
        if (block.type === 'p') return internalHrefs(block.content);
        if (block.type === 'ul' || block.type === 'ol') return block.items.flatMap(internalHrefs);
        return block.type === 'image' ? [block.src] : [];
      }),
      ...content.faq.items.flatMap(({ answer }) => (typeof answer === 'string' ? [] : internalHrefs(answer))),
    ];
    expect(expected).toContain(SERVICE_PAGE[slug]);
    const rendered = Array.from(container.querySelectorAll('.prose-flow a[href^="/"]'))
      .filter((link) => !link.closest('.toc'))
      .map((link) => link.getAttribute('href'));
    expect(rendered).toEqual(expected.map((href) => localizedHref(href, lang)));
    expect(container.querySelector('.article-back')).toHaveAttribute('href', localizedHref('/blog', lang));
    // A data file is downloaded, in the same tab; a page never is
    for (const link of container.querySelectorAll('.prose-flow a[href^="/"]')) {
      expect(link.hasAttribute('download')).toBe(link.getAttribute('href')!.startsWith('/data/'));
    }
  });

  it('lists its sources as outside links that open in a new tab', async () => {
    const { container } = await renderPost(slug, lang);
    const sources = Array.from(container.querySelectorAll('h2#sources ~ ul a'));
    expect(sources.map((link) => link.getAttribute('href'))).toEqual(content.sources.items.map((s) => s.url));
    sources.forEach((link) => {
      expect(link.getAttribute('href')).toMatch(/^https:\/\//);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link.getAttribute('rel')).toContain('noopener');
      expect(link.textContent).toContain(lang === 'lt' ? '(atsidaro naujame skirtuke)' : '(opens in a new tab)');
    });
  });

  it('marks the English titles of its sources as English on the Lithuanian version only', async () => {
    const { container } = await renderPost(slug, lang);
    const marked = Array.from(container.querySelectorAll('h2#sources ~ ul a span[lang="en"]'), (span) => span.textContent);
    if (lang === 'en') {
      expect(marked).toEqual([]);
      return;
    }
    const english = new Map(AI_POST_CONTENT[slug].en.sources.items.map((source) => [source.url, source.title]));
    const expected = content.sources.items
      .map((source) => englishPart(source.title, english.get(source.url)))
      .filter(Boolean);
    expect(marked).toEqual(expected);
    // English titles of English sources are marked; Lithuanian words never are
    expect(marked.length).toBeGreaterThan(0);
    for (const text of marked) expect(text).not.toMatch(/[ąčęėįšųūž]/i);
  });

  it('ends with related AI posts in the same language', async () => {
    const { container } = await renderPost(slug, lang);
    const related = container.querySelector('.related-reading') as HTMLElement;
    expect(within(related).getByRole('heading', { level: 2 }).textContent).toBe(lang === 'lt' ? 'Susiję straipsniai' : 'Related Reading');
    const links = within(related).getAllByRole('link');
    expect(links).toHaveLength(3);
    const others = AI_POST_SLUGS.filter((other) => other !== slug);
    links.forEach((link) => {
      const target = others.find((other) => link.getAttribute('href') === localizedHref(`/blog/${other}`, lang));
      expect(target).toBeDefined();
      const other = AI_BLOG_POSTS[target!];
      expect(link.textContent).toBe(`• ${lang === 'lt' ? other.lt.title : other.title}`);
    });
  });

  it('takes metadata from the registry: own canonical, both languages, locale, Person author, share image', async () => {
    const [, generateMetadata] = pages[slug];
    const metadata = await generateMetadata({ params: Promise.resolve({ lang }) });
    expect(metadata.title).toBe(version.seoTitle);
    expect(metadata.description).toBe(version.description);
    expect(metadata.metadataBase).toBeNull();
    expect(metadata.alternates?.canonical).toBe(url);
    expect(metadata.alternates?.languages).toEqual({
      en: `${SITE}/blog/${slug}`,
      lt: `${SITE}/blog/${slug}?lang=lt`,
      'x-default': `${SITE}/blog/${slug}`,
    });
    expect(metadata.authors).toEqual([{ name: AUTHOR, url: PERSON_ID }]);
    expect(metadata.openGraph).toMatchObject({
      type: 'article',
      url,
      title: version.title,
      description: version.description,
      locale: lang === 'lt' ? 'lt_LT' : 'en_US',
      alternateLocale: [lang === 'lt' ? 'en_US' : 'lt_LT'],
      publishedTime: published(slug),
      modifiedTime: updated(slug),
      section: version.category,
      tags: version.tags,
      images: [{ url: image, width: 1200, height: 630, alt: version.title, type: 'image/png' }],
    });
    expect(metadata.twitter).toMatchObject({ card: 'summary_large_image', title: version.title, images: [{ url: image, alt: version.title }] });
  });

  it('shows no en or em dash', async () => {
    const { container } = await renderPost(slug, lang);
    expect(container.innerHTML).not.toMatch(DASHES);
  });

  it('has no accessibility violations', async () => {
    const { container } = await renderPost(slug, lang);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('what the AI Act and AI tool choice posts are about, in BlogPosting', () => {
  const posting = async (slug: AiPostSlug, lang: PostLang): Promise<Record<string, unknown>> =>
    jsonLd((await renderPost(slug, lang)).container).find((node) => node['@type'] === 'BlogPosting')!;

  it.each(['en', 'lt'] as const)('AI Act (%s): names the regulation and the Lithuanian law, and cites the sources shown', async (lang) => {
    const node = await posting('ai-act-for-companies', lang);
    expect(node['about']).toMatchObject([
      { '@type': 'Legislation', legislationIdentifier: '32024R1689', legislationJurisdiction: 'EU' },
      { '@type': 'Legislation', legislationIdentifier: 'XV-1250', legislationDate: '2026-11-05', legislationJurisdiction: 'LT' },
    ]);
    expect(node['citation']).toEqual(
      AI_POST_CONTENT['ai-act-for-companies'][lang].sources.items.map(({ title, url }) => ({ '@type': 'CreativeWork', name: title, url }))
    );
  });

  it.each(['en', 'lt'] as const)('AI tool choice (%s): names the four products and carries no review or rating', async (lang) => {
    const node = await posting('choosing-ai-tools-for-business', lang);
    expect(node['mentions']).toEqual(['ChatGPT', 'Claude', 'Microsoft Copilot', 'Gemini'].map((name) => ({ '@type': 'Thing', name })));
    expect(JSON.stringify(node)).not.toMatch(/Review|Rating/);
  });
});

/**
 * Who supervises the AI literacy duty has two halves: the Commission says national authorities do, the Lithuanian law
 * does not say which one. A page that gives one half must give the other, each with its source, and so must each FAQ
 * answer, which search engines read on its own (22 Dec 2026).
 */
describe.each(['en', 'lt'] as const)('who supervises the AI literacy duty (%s)', (lang) => {
  const pages: Array<[string, Pick<AiPostContent, 'faq'>]> = [
    ...AI_POST_SLUGS.map((slug): [string, Pick<AiPostContent, 'faq'>] => [slug, AI_POST_CONTENT[slug][lang]]),
    ['services/ai-training', SERVICE_PAGE_CONTENT['ai-training'][lang]],
  ];
  const commission = lang === 'en' ? /national market surveillance authorities have been responsible for supervising/i : /nacionalinės rinkos priežiūros institucijos/;
  const law = lang === 'en' ? /does not say which (of them|authority) (supervises|does)/ : /nenurodyta, kuri (iš jų|institucija)/;
  const giving = (half: RegExp): string[] => pages.filter(([, content]) => half.test(JSON.stringify(content))).map(([name]) => name);

  it('gives both halves in every FAQ answer that says the law names no authority for it', () => {
    // The present wording and the one of the first release, which gave this half alone
    const gap = lang === 'en' ? /does not (say which|name an)[^.]*(supervises|does so)/ : /nenurodyta, kuri |kuri [^.]*prižiūri[^.]*nenurodyta/i;
    const answers = pages.flatMap(([name, { faq }]) => faq.items.map((item) => [name, inlineText(item.answer)] as const));
    const named = answers.filter(([, answer]) => gap.test(answer));
    expect(named.map(([name]) => name).sort()).toEqual(['ai-act-for-companies', 'ai-act-for-companies', 'working-with-ai']);
    for (const [, answer] of named) expect(answer).toMatch(commission);
  });

  it('gives both halves on every page that speaks of it, with links to both sources in the text', () => {
    expect(giving(commission).sort()).toEqual(['ai-act-for-companies', 'ai-agents-for-business', 'services/ai-training', 'working-with-ai']);
    expect(giving(law).sort()).toEqual(giving(commission).sort());
    for (const [name, content] of pages.filter(([page]) => giving(law).includes(page))) {
      const links = [...JSON.stringify(content).matchAll(/"href":"([^"]+)"/g)].map((match) => match[1]);
      expect([name, links]).toEqual([
        name,
        expect.arrayContaining([
          'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
          'https://www.e-tar.lt/portal/lt/legalAct/e2429c72e1c111f1ab45d33e859b1b3f',
        ]),
      ]);
    }
  });
});

describe('englishPart (English titles in Lithuanian source lines)', () => {
  it('keeps the words both versions cite for the same source, whole words only', () => {
    expect(
      englishPart('A practical guide to building agents, OpenAI, 2025 m. balandis', 'A practical guide to building agents, OpenAI, April 2025')
    ).toBe('A practical guide to building agents, OpenAI');
    expect(
      englishPart(
        'Tools, Model Context Protocol specifikacija (versija 2026-07-28), žiūrėta 2026-12-09',
        'Tools, Model Context Protocol specification (version 2026-07-28), accessed 2026-12-09'
      )
    ).toBe('Tools, Model Context Protocol');
  });

  it('marks nothing for Lithuanian sources, translated titles or sources the English post does not cite', () => {
    expect(
      englishPart(
        'Rekomendacijos saugiam dirbtinio intelekto (DI) sprendimų naudojimui organizacijose, NKSC, 2025 m.',
        'Rekomendacijos saugiam dirbtinio intelekto (DI) sprendimų naudojimui organizacijose, NKSC, 2025'
      )
    ).toBe('');
    expect(englishPart('Reglamentas (ES) 2016/679 (BDAR)', 'Regulation (EU) 2016/679 (GDPR)')).toBe('');
    expect(englishPart('AI Act, Europos Komisija', undefined)).toBe('');
  });
});

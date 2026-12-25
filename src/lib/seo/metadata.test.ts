/** @jest-environment node */
import type { Metadata } from 'next';
import { aiPostMetadata } from '@/app/[lang]/blog/ai-posts/seo';
import { AI_POST_SLUGS, isAiPostSlug } from './blog-ai-posts';
import { BLOG_POSTS, CONTENT_UPDATED, PAGES } from './data';
import { generateBlogMetadata, generateMetadata } from './utils';

/** The root layout's title template ('%s | Maxwell' in src/app/[lang]/layout.tsx) */
const TEMPLATE_SUFFIX = ' | Maxwell';
const DASHES = /[\u2013\u2014]/;

interface Rendered {
  page: string;
  title: string;
  description: string;
  ogTitle: string;
}

/**
 * The <title> a page renders. Home shares the root layout's segment, so the template does not apply to it; /lt/
 * pages use an absolute title; every other page and post gets " | Maxwell".
 */
function renderedTitle(meta: Metadata, templated: boolean): string {
  const { title } = meta;
  if (typeof title === 'string') return templated ? `${title}${TEMPLATE_SUFFIX}` : title;
  if (title && typeof title === 'object' && 'absolute' in title) return title.absolute;
  throw new Error(`unexpected title ${JSON.stringify(title)}`);
}

function render(page: string, meta: Metadata, templated: boolean): Rendered {
  return {
    page,
    title: renderedTitle(meta, templated),
    description: String(meta.description),
    ogTitle: String((meta.openGraph as { title?: unknown }).title),
  };
}

const rendered: Rendered[] = [
  ...Object.entries(PAGES).flatMap(([key, page]) => {
    const templated = key !== 'home';
    const versions = [render(key, generateMetadata(key), templated)];
    if (page.lt) versions.push(render(`${key} (lt)`, generateMetadata(key, 'lt'), templated));
    return versions;
  }),
  // The older posts are English only; the AI posts have both versions and their own metadata (ai-posts/seo.ts)
  ...Object.keys(BLOG_POSTS).flatMap((slug) =>
    isAiPostSlug(slug)
      ? [
          render(`blog/${slug}`, aiPostMetadata(slug, 'en'), true),
          render(`blog/${slug} (lt)`, aiPostMetadata(slug, 'lt'), true),
        ]
      : [render(`blog/${slug}`, generateBlogMetadata(slug), true)]
  ),
];

describe('rendered titles and descriptions', () => {
  it('cover all 89 indexable URLs', () => {
    // 35 pages (18 of them also in Lithuanian) and 20 posts (the 12 AI posts also in Lithuanian)
    expect(rendered).toHaveLength(89);
  });

  it.each(rendered.map((r) => [r.page, r] as const))('%s: title 30 to 60 characters', (_, r) => {
    expect(r.title.length).toBeGreaterThanOrEqual(30);
    expect(r.title.length).toBeLessThanOrEqual(60);
  });

  it.each(rendered.map((r) => [r.page, r] as const))('%s: description 70 to 160 characters', (_, r) => {
    expect(r.description.length).toBeGreaterThanOrEqual(70);
    expect(r.description.length).toBeLessThanOrEqual(160);
  });

  it('are unique across pages, languages and posts', () => {
    const titles = rendered.map((r) => r.title);
    const descriptions = rendered.map((r) => r.description);
    expect(titles.filter((t, i) => titles.indexOf(t) !== i)).toEqual([]);
    expect(descriptions.filter((d, i) => descriptions.indexOf(d) !== i)).toEqual([]);
  });

  it('contain no en or em dash (titles, descriptions, share titles)', () => {
    const withDash = rendered.filter((r) => DASHES.test(`${r.title} ${r.description} ${r.ogTitle}`));
    expect(withDash.map((r) => r.page)).toEqual([]);
  });

  it('home renders its titles whole, with the full brand name', () => {
    expect(renderedTitle(generateMetadata('home'), false)).toBe('AI and Automation in Vilnius | Maxwell Software Solutions');
    expect(renderedTitle(generateMetadata('home', 'lt'), false)).toBe('DI sprendimai verslui Lietuvoje | Maxwell Software Solutions');
  });

  it('home shares its title on social sites as well', () => {
    for (const lang of [undefined, 'lt']) {
      const meta = generateMetadata('home', lang);
      expect(String((meta.openGraph as { title?: unknown }).title)).toContain('Maxwell Software Solutions');
      expect(String((meta.twitter as { title?: unknown }).title)).toContain('Maxwell Software Solutions');
    }
  });
});

describe('registry', () => {
  it('has no en or em dash anywhere in page and post entries', () => {
    expect(JSON.stringify(PAGES)).not.toMatch(DASHES);
    expect(JSON.stringify(BLOG_POSTS)).not.toMatch(DASHES);
  });

  it('gives every page and post a valid YYYY-MM-DD modified date', () => {
    expect(CONTENT_UPDATED).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    const entries = [...Object.values(PAGES), ...Object.values(BLOG_POSTS)];
    for (const entry of entries) {
      expect(entry.modifiedTime).toMatch(/^\d{4}-\d{2}-\d{2}/);
      expect(Number.isNaN(Date.parse(entry.modifiedTime))).toBe(false);
    }
  });

  it('dates posts as they are shown and never modified before published', () => {
    const shown: Record<string, string> = {
      'solid-principles': '2024-12-19',
      'test-driven-development': '2024-12-19',
      'refactoring-legacy-code': '2024-12-19',
      'microservices-architecture': '2024-12-21',
      'ci-cd-pipelines': '2024-12-22',
      'api-design-best-practices': '2024-12-20',
      'code-health-audit-business-impact': '2026-03-28',
      'what-to-expect-2-week-sprint': '2026-03-28',
      ...Object.fromEntries(AI_POST_SLUGS.map((slug) => [slug, '2026-12-10'])),
      'ai-adoption-lithuania': '2026-12-11',
      'ai-use-policy': '2026-12-17',
      'ai-act-for-companies': '2026-12-22',
      'choosing-ai-tools-for-business': '2026-12-22',
    };
    expect(Object.keys(BLOG_POSTS).sort()).toEqual(Object.keys(shown).sort());
    for (const [slug, post] of Object.entries(BLOG_POSTS)) {
      expect(post.publishedTime.slice(0, 10)).toBe(shown[slug]);
      expect(Date.parse(post.modifiedTime)).toBeGreaterThanOrEqual(Date.parse(post.publishedTime));
      expect(post.slug).toBe(slug);
      expect(post.canonical).toBe(`/blog/${slug}`);
    }
  });

  it('keeps "Maxwell Software Solutions" as the author of the older posts; the AI posts are by Mantas Maxwell Brasiunas', () => {
    for (const post of Object.values(BLOG_POSTS)) {
      expect(post.author).toBe(isAiPostSlug(post.slug) ? 'Mantas Maxwell Brasiunas' : 'Maxwell Software Solutions');
    }
  });

  it('gives Lithuanian versions to the pages that render full Lithuanian text', () => {
    const bilingual = Object.entries(PAGES)
      .filter(([, page]) => page.lt)
      .map(([key]) => key);
    expect(bilingual.sort()).toEqual(
      [
        'about',
        'blog',
        'caseStudies',
        'contact',
        'home',
        'privacy',
        'security',
        'services',
        'terms',
        'customAiSolutions',
        'aiAgents',
        'processAutomation',
        'documentChecking',
        'invoiceChecking',
        'aiStrategy',
        'aiProductDevelopment',
        'aiTraining',
        'aiGlossary',
        'readAloudForCode',
        'readAloudPrivacy',
      ].sort()
    );
    const bilingualPosts = Object.values(BLOG_POSTS).filter((post) => post.lt).map((post) => post.slug);
    expect(bilingualPosts.sort()).toEqual([...AI_POST_SLUGS].sort());
  });
});

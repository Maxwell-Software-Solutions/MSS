/** @jest-environment node */
import sitemap from '@/app/sitemap';
import { aiPostMetadata } from '@/app/[lang]/blog/ai-posts/seo';
import { isAiPostSlug } from './blog-ai-posts';
import { BLOG_POSTS, PAGES } from './data';
import { generateBlogMetadata, generateMetadata } from './utils';

const SITE = 'https://www.maxwellsoftwaresolutions.com';
const entries = sitemap();

/** Registry key (and language) behind a sitemap URL, read from the URL itself */
function metadataFor(url: string): ReturnType<typeof generateMetadata> {
  const { pathname, searchParams } = new URL(url);
  const lang = searchParams.get('lang') ?? undefined;
  const post = Object.values(BLOG_POSTS).find((p) => p.canonical === pathname);
  if (post && isAiPostSlug(post.slug)) return aiPostMetadata(post.slug, lang === 'lt' ? 'lt' : 'en');
  if (post) return generateBlogMetadata(post.slug);
  const key = Object.keys(PAGES).find((k) => PAGES[k]!.canonical === pathname);
  if (!key) throw new Error(`no registry entry for ${url}`);
  return generateMetadata(key, lang);
}

describe('sitemap', () => {
  it('lists 78 unique absolute URLs on the www host', () => {
    // 28 pages (18 of them also in Lithuanian) and 20 posts (the 12 AI posts also in Lithuanian)
    const urls = entries.map((entry) => entry.url);
    expect(urls).toHaveLength(78);
    expect(new Set(urls).size).toBe(78);
    for (const url of urls) expect(url.startsWith(`${SITE}/`)).toBe(true);
    expect(urls).toEqual(expect.arrayContaining([`${SITE}/`, `${SITE}/?lang=lt`]));
  });

  it('gives every entry the registry modified date as lastModified', () => {
    for (const entry of entries) {
      expect(entry.lastModified).toBeInstanceOf(Date);
      expect(Number.isNaN((entry.lastModified as Date).getTime())).toBe(false);
      const { pathname } = new URL(entry.url);
      const source =
        Object.values(BLOG_POSTS).find((p) => p.canonical === pathname) ??
        Object.values(PAGES).find((p) => p.canonical === pathname);
      expect(entry.lastModified).toEqual(new Date(source!.modifiedTime));
    }
  });

  it('dates pages by their own last change: never in the future, and not one instant for all', () => {
    const times = entries.map((entry) => (entry.lastModified as Date).getTime());
    for (const time of times) expect(time).toBeLessThanOrEqual(Date.now());
    expect(new Set(times).size).toBeGreaterThan(1);
  });

  it('lists each URL as its own canonical (loc = canonical = og:url)', () => {
    for (const entry of entries) {
      const meta = metadataFor(entry.url);
      expect(meta.alternates?.canonical).toBe(entry.url);
      expect((meta.openGraph as { url?: string }).url).toBe(entry.url);
    }
  });

  it('gives both language versions the same en, lt and x-default alternates the pages name', () => {
    const bilingual = entries.filter((entry) => entry.alternates);
    const withLt = [...Object.values(PAGES), ...Object.values(BLOG_POSTS)].filter((page) => page.lt);
    expect(bilingual).toHaveLength(2 * withLt.length);
    for (const entry of bilingual) {
      const languages = entry.alternates?.languages;
      expect(languages).toEqual(metadataFor(entry.url).alternates?.languages);
      expect(Object.keys(languages ?? {}).sort()).toEqual(['en', 'lt', 'x-default']);
    }
  });

  it('gives English-only and Lithuanian-only pages and posts no alternates', () => {
    for (const entry of entries.filter((e) => !e.alternates)) {
      const { pathname } = new URL(entry.url);
      const page = [...Object.values(PAGES), ...Object.values(BLOG_POSTS)].find((p) => p.canonical === pathname);
      expect(page?.lt).toBeUndefined();
    }
  });
});

/** @jest-environment node */
import type { Metadata } from 'next';
import { resolveAlternates } from 'next/dist/lib/metadata/resolvers/resolve-basics';
import { resolveOpenGraph } from 'next/dist/lib/metadata/resolvers/resolve-opengraph';
import { BLOG_POSTS, PAGES } from './data';
import { PAGE_CARDS } from './page-image';
import { SEODataNotFoundError, generateBlogMetadata, generateMetadata } from './utils';

const SITE = 'https://www.maxwellsoftwaresolutions.com';
const CONTEXT = { trailingSlash: false, isStaticMetadataRouteFile: false };

type OpenGraphFields = { url?: string; locale?: string; alternateLocale?: string[]; type?: string; images?: unknown };
const og = (meta: Metadata): OpenGraphFields => meta.openGraph as OpenGraphFields;

describe('generateMetadata (genMeta)', () => {
  it('gives the English home its slash URL and the Lithuanian home ?lang=lt, absolute, with no metadataBase', () => {
    const languages = { en: `${SITE}/`, lt: `${SITE}/?lang=lt`, 'x-default': `${SITE}/` };
    const en = generateMetadata('home');
    const lt = generateMetadata('home', 'lt');
    expect(en.metadataBase).toBeNull();
    expect(lt.metadataBase).toBeNull();
    expect(en.alternates).toEqual({ canonical: `${SITE}/`, languages });
    expect(lt.alternates).toEqual({ canonical: `${SITE}/?lang=lt`, languages });
    expect(og(en).url).toBe(`${SITE}/`);
    expect(og(lt).url).toBe(`${SITE}/?lang=lt`);
  });

  it("keeps ?lang=lt on the Lithuanian home through Next's own resolvers", async () => {
    const lt = generateMetadata('home', 'lt');
    const alternates = await resolveAlternates(lt.alternates, null, Promise.resolve('/lt'), CONTEXT);
    expect(String(alternates?.canonical?.url)).toBe(`${SITE}/?lang=lt`);
    const languages = alternates?.languages as Record<string, Array<{ url: string | URL }>> | undefined;
    expect(String(languages?.lt?.[0]?.url)).toBe(`${SITE}/?lang=lt`);
    expect(String(languages?.en?.[0]?.url)).toBe(`${SITE}/`);
    expect(String(languages?.['x-default']?.[0]?.url)).toBe(`${SITE}/`);
    const openGraph = await resolveOpenGraph(lt.openGraph, null, Promise.resolve('/lt'), CONTEXT, null);
    expect(String(openGraph?.url)).toBe(`${SITE}/?lang=lt`);
  });

  it('sets og:url to the canonical and the locale to the page language on every page, in both languages', () => {
    for (const [key, page] of Object.entries(PAGES)) {
      const versions: Array<[string | undefined, string]> = [[undefined, `${SITE}${page.canonical}`]];
      if (page.lt) versions.push(['lt', `${SITE}${page.canonical}?lang=lt`]);
      for (const [lang, url] of versions) {
        const meta = generateMetadata(key, lang);
        expect(meta.metadataBase).toBeNull();
        expect(meta.alternates?.canonical).toBe(url);
        expect(og(meta).url).toBe(url);
        const lithuanian = lang === 'lt' || page.canonical.startsWith('/lt/');
        expect(og(meta).locale).toBe(lithuanian ? 'lt_LT' : 'en_US');
        // The other locale is named only where the other language version exists
        expect(og(meta).alternateLocale).toEqual(page.lt ? [lithuanian ? 'en_US' : 'lt_LT'] : undefined);
      }
    }
  });

  it("names each page version's own share image in Open Graph and Twitter, with its alt text", () => {
    const url = `${SITE}/og/lt/services.png`;
    const alt = 'Maxwell Software Solutions. DI ir programinės įrangos kūrimo paslaugos';
    const meta = generateMetadata('services', 'lt');
    expect(og(meta).images).toEqual([{ url, width: 1200, height: 630, alt, type: 'image/png' }]);
    expect((meta.twitter as { images?: unknown }).images).toEqual([{ url, alt }]);
  });

  it('gives every indexed page address an image of its own, each drawn by the /og route', () => {
    const versions = Object.entries(PAGES).flatMap(([key, page]) => (page.lt ? [[key], [key, 'lt']] : [[key]]));
    const urls = versions.map(([key, lang]) => (og(generateMetadata(key!, lang)).images as Array<{ url: string }>)[0]!.url);
    expect(new Set(urls).size).toBe(versions.length);
    expect(urls.sort()).toEqual(PAGE_CARDS.map(({ lang, name }) => `${SITE}/og/${lang}/${name}.png`).sort());
    for (const url of urls) expect(url).toMatch(/\/og\/(en|lt)\/[a-z-]+\.png$/);
    expect(urls).toContain(`${SITE}/og/en/home.png`);
    expect(urls).toContain(`${SITE}/og/lt/dokumentu-sutikrinimas.png`);
  });

  it('keeps the words on the page images without the brand and inside the letters of the image font', () => {
    // Round brackets are in both font files (their character maps hold U+0028 and U+0029)
    for (const { title } of PAGE_CARDS) {
      expect(title).toMatch(/^[A-Za-z0-9ĄČĘĖĮŠŲŪŽąčęėįšųūž .,:&()-]+$/);
      expect(title).not.toContain('Maxwell');
      expect(title.length).toBeLessThanOrEqual(60);
    }
  });

  it('gives hreflang en, lt and x-default to bilingual pages and none to English-only pages', () => {
    expect(generateMetadata('about', 'lt').alternates?.languages).toEqual({
      en: `${SITE}/about`,
      lt: `${SITE}/about?lang=lt`,
      'x-default': `${SITE}/about`,
    });
    expect(generateMetadata('advisory').alternates?.languages).toBeUndefined();
  });

  it('returns the English metadata when Lithuanian is asked for a page without a Lithuanian version', () => {
    expect(generateMetadata('codeAudit', 'lt')).toEqual(generateMetadata('codeAudit'));
  });

  it('gives /lt/ pages their whole title, the Lithuanian locale and hreflang to themselves', () => {
    const meta = generateMetadata('documentCrossCheckLt');
    const url = `${SITE}/lt/dokumentu-sutikrinimas`;
    expect(meta.title).toEqual({ absolute: PAGES.documentCrossCheckLt!.title });
    expect(meta.alternates).toEqual({ canonical: url, languages: { lt: url, 'x-default': url } });
    expect(og(meta).locale).toBe('lt_LT');
  });

  it('throws for a key that is not in the registry', () => {
    expect(() => generateMetadata('no-such-page')).toThrow(SEODataNotFoundError);
  });
});

describe('generateBlogMetadata', () => {
  it.each(Object.keys(BLOG_POSTS))('%s: article metadata with absolute URLs and the post share image', (slug) => {
    const post = BLOG_POSTS[slug]!;
    const url = `${SITE}/blog/${slug}`;
    const image = `${SITE}/blog/${slug}/opengraph-image/og`;
    const meta = generateBlogMetadata(slug);
    expect(meta.metadataBase).toBeNull();
    expect(meta.title).toBe(post.seoTitle ?? post.title);
    expect(meta.alternates).toEqual({ canonical: url });
    expect(meta.authors).toEqual([{ name: post.author, url: `${SITE}/about` }]);
    expect(meta.openGraph).toMatchObject({
      title: post.title,
      type: 'article',
      url,
      locale: 'en_US',
      siteName: 'Maxwell Software Solutions',
      publishedTime: post.publishedTime,
      modifiedTime: post.modifiedTime,
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    });
    expect(meta.twitter).toMatchObject({ card: 'summary_large_image', images: [{ url: image, alt: post.title }] });
  });

  it('throws for a slug that is not in the registry', () => {
    expect(() => generateBlogMetadata('no-such-post')).toThrow(SEODataNotFoundError);
  });
});

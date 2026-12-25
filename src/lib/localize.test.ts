import { BLOG_POSTS, PAGES } from '@/lib/seo/data';
import { BILINGUAL_PATHS, isBilingualPath, localizedHref } from './localize';

describe('BILINGUAL_PATHS', () => {
  it('lists exactly the registry pages and posts that have a Lithuanian version', () => {
    const registry = [...Object.values(PAGES), ...Object.values(BLOG_POSTS)]
      .filter((page) => page.lt)
      .map((page) => page.canonical);
    expect([...BILINGUAL_PATHS].sort()).toEqual([...registry].sort());
  });

  it('knows a bilingual path by its path only', () => {
    expect(isBilingualPath('/')).toBe(true);
    expect(isBilingualPath('/blog')).toBe(true);
    expect(isBilingualPath('/services/ai-agents')).toBe(true);
    expect(isBilingualPath('/blog/ai-agents-for-business')).toBe(true);
    for (const path of ['/blog/solid-principles', '/services/code-audit', '/lt/dokumentu-sutikrinimas', '/about/', '']) {
      expect(isBilingualPath(path)).toBe(false);
    }
  });
});

describe('localizedHref', () => {
  it('adds lang=lt to links to bilingual pages on Lithuanian pages', () => {
    expect(localizedHref('/', 'lt')).toBe('/?lang=lt');
    expect(localizedHref('/services', 'lt')).toBe('/services?lang=lt');
    expect(localizedHref('/privacy', 'lt')).toBe('/privacy?lang=lt');
    expect(localizedHref('/services/document-checking', 'lt')).toBe('/services/document-checking?lang=lt');
    expect(localizedHref('/blog/working-with-ai', 'lt')).toBe('/blog/working-with-ai?lang=lt');
  });

  it('keeps the hash and other parameters', () => {
    expect(localizedHref('/services#process-heading', 'lt')).toBe('/services?lang=lt#process-heading');
    expect(localizedHref('/contact?topic=ai#form', 'lt')).toBe('/contact?topic=ai&lang=lt#form');
    expect(localizedHref('/#contact', 'lt')).toBe('/?lang=lt#contact');
    expect(localizedHref('/about?lang=lt', 'lt')).toBe('/about?lang=lt');
  });

  it('leaves English-only pages, /lt/ pages, outside links and anchors alone', () => {
    for (const href of [
      '/services/code-audit',
      '/blog/solid-principles',
      '/lt/dokumentu-sutikrinimas',
      'https://www.linkedin.com/company/maxwell-software-solutions',
      'mailto:admin@maxwellsoftwaresolutions.com',
      '//example.com/about',
      '#main-content',
    ]) {
      expect(localizedHref(href, 'lt')).toBe(href);
    }
  });

  it('leaves every link alone on English pages', () => {
    for (const href of ['/', '/services', '/services#process-heading', '/blog/solid-principles']) {
      expect(localizedHref(href, 'en')).toBe(href);
    }
  });
});

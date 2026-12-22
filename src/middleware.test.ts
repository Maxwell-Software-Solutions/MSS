/** @jest-environment node */
import { readdirSync } from 'fs';
import { join } from 'path';
import { NextRequest } from 'next/server';
import { unstable_doesMiddlewareMatch } from 'next/experimental/testing/server';
import { config, middleware } from './middleware';
import { BLOG_POSTS, PAGES } from '@/lib/seo/data';

// NextResponse.rewrite reports where it sends the request in this header
const rewrittenTo = (response: Response | void): string | null => {
  const target = response ? response.headers.get('x-middleware-rewrite') : null;
  return target ? new URL(target).pathname : null;
};

const redirectedTo = (response: Response | void): string | null => {
  if (!response || response.status !== 308) return null;
  const target = new URL(response.headers.get('location')!);
  return target.pathname + target.search;
};

const setCookie = (response: Response | void): string | null => (response ? response.headers.get('set-cookie') : null);

// A crawler or HTTP tool: no Fetch Metadata headers
const request = (path: string, cookie?: string): NextRequest =>
  new NextRequest(`http://localhost${path}`, cookie ? { headers: { cookie } } : undefined);

// A browser opening the address (navigation)
const pageLoad = (path: string, cookie?: string): NextRequest =>
  new NextRequest(`http://localhost${path}`, { headers: { 'sec-fetch-dest': 'document', ...(cookie ? { cookie } : {}) } });

describe('middleware page language', () => {
  it('serves pages from the English build by default', () => {
    expect(rewrittenTo(middleware(request('/services')))).toBe('/en/services');
    expect(rewrittenTo(middleware(request('/')))).toBe('/en');
  });

  it('follows the language cookie', () => {
    expect(rewrittenTo(middleware(request('/about', 'language=lt')))).toBe('/lt/about');
    expect(rewrittenTo(middleware(request('/services/code-audit', 'language=lt')))).toBe('/lt/services/code-audit');
  });

  it('keeps pages under /lt/ Lithuanian whatever the cookie says', () => {
    expect(rewrittenTo(middleware(request('/lt/dokumentu-sutikrinimas', 'language=en')))).toBe(
      '/lt/lt/dokumentu-sutikrinimas'
    );
    const asked = middleware(request('/lt/dokumentu-sutikrinimas?lang=lt'));
    expect(redirectedTo(asked)).toBeNull();
    expect(rewrittenTo(asked)).toBe('/lt/lt/dokumentu-sutikrinimas');
  });

  it('lets a ?lang= link choose the language over the cookie', () => {
    expect(rewrittenTo(middleware(request('/privacy?lang=lt', 'language=en')))).toBe('/lt/privacy');
    expect(rewrittenTo(middleware(request('/privacy?lang=xx', 'language=lt')))).toBe('/lt/privacy');
  });

  it('serves every bilingual page in Lithuanian at ?lang=lt', () => {
    for (const path of ['/', '/about', '/services', '/contact', '/case-studies', '/blog', '/privacy', '/terms', '/security']) {
      const response = middleware(request(`${path}?lang=lt`));
      expect(redirectedTo(response)).toBeNull();
      expect(rewrittenTo(response)).toBe(path === '/' ? '/lt' : `/lt${path}`);
    }
  });

  it('remembers Lithuanian when a visitor arrives by ?lang=lt', () => {
    const cookie = setCookie(middleware(pageLoad('/?lang=lt')));
    expect(cookie).toMatch(/^language=lt;/);
    expect(cookie).toMatch(/Path=\/(;|$)/);
    expect(cookie).toMatch(/Max-Age=31536000(;|$)/);
    expect(cookie).toMatch(/SameSite=lax(;|$)/i);
    expect(cookie).toMatch(/Secure(;|$)/);
    // Nothing to write when the cookie already says so, nor for a plain address or a /lt/ page
    expect(setCookie(middleware(pageLoad('/about?lang=lt', 'language=lt')))).toBeNull();
    expect(setCookie(middleware(pageLoad('/about')))).toBeNull();
    expect(setCookie(middleware(pageLoad('/lt/sarasu-palyginimas')))).toBeNull();
  });

  it('gives crawlers and HTTP tools (no Fetch Metadata) the Lithuanian page but no cookie', () => {
    const crawled = middleware(request('/about?lang=lt'));
    expect(rewrittenTo(crawled)).toBe('/lt/about');
    expect(setCookie(crawled)).toBeNull();
    expect(setCookie(middleware(request('/?lang=lt')))).toBeNull();
    expect(setCookie(middleware(request('/about?lang=en', 'language=lt')))).toBeNull();
  });

  it('remembers the language on page loads only, not on the router prefetching a link', () => {
    const fetched = (dest: string): NextRequest =>
      new NextRequest('http://localhost/services?lang=lt', { headers: { 'sec-fetch-dest': dest } });
    expect(setCookie(middleware(fetched('document')))).toMatch(/^language=lt;/);
    const prefetch = middleware(fetched('empty'));
    expect(rewrittenTo(prefetch)).toBe('/lt/services');
    expect(setCookie(prefetch)).toBeNull();
  });

  it('moves ?lang=lt off pages without a Lithuanian version, keeping other parameters', () => {
    expect(redirectedTo(middleware(request('/blog/solid-principles?lang=lt')))).toBe('/blog/solid-principles');
    expect(redirectedTo(middleware(request('/services/code-audit?lang=lt')))).toBe('/services/code-audit');
    expect(redirectedTo(middleware(request('/start-a-sprint?ref=mail&lang=lt')))).toBe('/start-a-sprint?ref=mail');
    expect(setCookie(middleware(pageLoad('/services/code-audit?lang=lt')))).toBeNull();
    // Every English-only page of the registry
    for (const page of [...Object.values(PAGES), ...Object.values(BLOG_POSTS)]) {
      if (page.lt || page.canonical.startsWith('/lt/')) continue;
      expect(redirectedTo(middleware(request(`${page.canonical}?lang=lt`)))).toBe(page.canonical);
    }
  });

  it('lets an address with no page answer 404 itself, ?lang=lt or not', () => {
    for (const path of ['/no-such-page?lang=lt', '/services/no-such-page?lang=lt', '/blog/no-such-post?lang=lt']) {
      const response = middleware(pageLoad(path));
      expect(redirectedTo(response)).toBeNull();
      expect(setCookie(response)).toBeNull();
    }
    expect(rewrittenTo(middleware(request('/no-such-page')))).toBe('/en/no-such-page');
  });

  it('answers ?lang=en with the clean address and remembers English', () => {
    const response = middleware(pageLoad('/about?lang=en&ref=x', 'language=lt'));
    expect(redirectedTo(response)).toBe('/about?ref=x');
    expect(setCookie(response)).toMatch(/^language=en;.*Max-Age=31536000/);
    expect(redirectedTo(middleware(request('/?lang=en')))).toBe('/');
    expect(redirectedTo(middleware(request('/blog/solid-principles?lang=en')))).toBe('/blog/solid-principles');
  });

  it('leaves public files and the share image at their own addresses', () => {
    for (const path of ['/logo.svg', '/.well-known/security.txt', '/opengraph-image']) {
      expect(rewrittenTo(middleware(request(path)))).toBeNull();
    }
  });
});

describe('middleware old language-prefixed addresses', () => {
  it('moves /en/ and /lt/ addresses to the clean path, keeping Lithuanian by ?lang=lt', () => {
    expect(redirectedTo(middleware(request('/en/services')))).toBe('/services');
    expect(redirectedTo(middleware(request('/en/blog/some-post')))).toBe('/blog/some-post');
    expect(redirectedTo(middleware(request('/lt/services')))).toBe('/services?lang=lt');
    expect(redirectedTo(middleware(request('/lt/about')))).toBe('/about?lang=lt');
    expect(redirectedTo(middleware(request('/lt/about?ref=x')))).toBe('/about?ref=x&lang=lt');
  });

  it('reaches pages without a Lithuanian version in one hop', () => {
    expect(redirectedTo(middleware(request('/lt/blog/x')))).toBe('/blog/x');
    expect(redirectedTo(middleware(request('/lt/services/code-audit')))).toBe('/services/code-audit');
    expect(redirectedTo(middleware(request('/en/blog/x?lang=lt')))).toBe('/blog/x');
    expect(redirectedTo(middleware(request('/en/about?lang=lt')))).toBe('/about?lang=lt');
  });

  it('keeps every Lithuanian-only page under /lt/', () => {
    const pages = readdirSync(join(__dirname, 'app', '[lang]', 'lt'));
    expect(pages.length).toBeGreaterThan(0);
    for (const page of pages) {
      const response = middleware(request(`/lt/${page}`));
      expect(redirectedTo(response)).toBeNull();
      expect(rewrittenTo(response)).toBe(`/lt/lt/${page}`);
    }
  });
});

describe('middleware matcher', () => {
  const runsOn = (url: string): boolean => unstable_doesMiddlewareMatch({ config, url });

  it('runs on pages and extension-less routes', () => {
    for (const url of ['/', '/about', '/services?lang=lt', '/lt/dokumentu-sutikrinimas', '/opengraph-image', '/blog/solid-principles/opengraph-image/og', '/no-such-page']) {
      expect([url, runsOn(url)]).toEqual([url, true]);
    }
  });

  it('skips static files, the video folder and the API', () => {
    for (const url of [
      '/og/lt/home.png',
      '/video/maxwell-film-16x9.mp4',
      '/video/maxwell-film.en.vtt',
      '/llms.txt',
      '/robots.txt',
      '/sitemap.xml',
      '/manifest.webmanifest',
      '/manifest.json',
      '/icon.svg',
      '/icon1.png',
      '/favicon.ico',
      '/images/team/photo.webp',
      '/.well-known/security.txt',
      '/dd3ba9b2fb0112507cdb7a84e08aa8eb.txt',
      '/_next/static/chunks/main.js',
      '/api/scan',
    ]) {
      expect([url, runsOn(url)]).toEqual([url, false]);
    }
  });
});

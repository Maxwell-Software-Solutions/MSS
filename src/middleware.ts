import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isLithuanianPath } from '@/lib/page-language';
import { isBilingualPath } from '@/lib/localize';
import { BLOG_POSTS, PAGES } from '@/lib/seo/data';

const CANONICAL_HOST = process.env.NEXT_PUBLIC_CANONICAL_HOST ?? 'www.maxwellsoftwaresolutions.com';
const CANONICAL_PROTOCOL = 'https';
// The folders under src/app/[lang]/lt
const LITHUANIAN_ONLY_PAGES = [
  'sarasu-palyginimas',
  'dokumentu-sutikrinimas',
  'rivile-importas',
  'rivile-saskaitu-importas',
  'finvalda-importas',
  'uzsakymu-valdymas',
  'cmr-vaztarastis',
  'krovinio-vaztarastis',
  'pakavimo-lapas',
  'pvm-saskaita-faktura-pavyzdys',
  'pdf-i-excel',
];

/** The registry's pages that exist in English only (engineering pages, blog posts): no Lithuanian version at ?lang=lt */
const ENGLISH_ONLY_PAGES: ReadonlySet<string> = new Set(
  [...Object.values(PAGES), ...Object.values(BLOG_POSTS)]
    .map((page) => page.canonical)
    .filter((path) => !isBilingualPath(path) && !isLithuanianPath(path))
);

/** The cookie LanguageContext writes when a visitor switches language: it picks the build for addresses without ?lang. */
const LANGUAGE_COOKIE = 'language';
const LANGUAGE_COOKIE_OPTIONS = { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax', secure: true } as const;

const isLocalLikeHost = (host: string): boolean =>
  host.includes('localhost') || host.startsWith('127.0.0.1') || host.endsWith('.vercel.app');

/**
 * Remembers the visitor's language, unless the cookie already holds it. Only on a page load: the router's background
 * fetches (link prefetches, Sec-Fetch-Dest "empty") leave it alone, so a visitor who only looks at a Lithuanian page
 * whose menu prefetches ?lang=lt links keeps English. Clients that send no Fetch Metadata (crawlers, HTTP tools) get
 * no cookie either, so a client with a cookie jar never sees English addresses answered in Lithuanian.
 */
function rememberLanguage(response: NextResponse, request: NextRequest, language: 'en' | 'lt'): NextResponse {
  const pageLoad = request.headers.get('sec-fetch-dest') === 'document';
  if (pageLoad && request.cookies.get(LANGUAGE_COOKIE)?.value !== language) {
    response.cookies.set(LANGUAGE_COOKIE, language, LANGUAGE_COOKIE_OPTIONS);
  }
  return response;
}

/**
 * Middleware for URL normalization, canonical enforcement and the page language
 *
 * Runs on every page request before rendering to ensure:
 * - Lowercase URLs (case-insensitive routing)
 * - No duplicate slashes
 * - Consistent URL structure, one hop to the final address
 * - The page prebuilt in the visitor's language
 *
 * Uses 301 and 308 redirects to preserve SEO and pass PageRank.
 *
 * @see https://nextjs.org/docs/app/building-your-application/routing/middleware
 */
export function middleware(request: NextRequest): NextResponse | void {
  const { pathname } = request.nextUrl;
  const host = request.headers.get('host') ?? '';
  const protocol = request.headers.get('x-forwarded-proto') ?? request.nextUrl.protocol.replace(':', '');

  if (host && !isLocalLikeHost(host)) {
    if (host !== CANONICAL_HOST) {
      const url = request.nextUrl.clone();
      url.host = CANONICAL_HOST;
      url.protocol = `${CANONICAL_PROTOCOL}:`;
      return NextResponse.redirect(url, { status: 301 });
    }

    if (protocol !== CANONICAL_PROTOCOL) {
      const url = request.nextUrl.clone();
      url.protocol = `${CANONICAL_PROTOCOL}:`;
      return NextResponse.redirect(url, { status: 301 });
    }
  }

  // 1. Lowercase enforcement (case-insensitive URLs)
  // /Services to /services
  if (pathname !== pathname.toLowerCase()) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.toLowerCase();
    return NextResponse.redirect(url, { status: 301 });
  }

  // 2. Remove duplicate slashes
  // /services//pricing to /services/pricing
  if (pathname.includes('//')) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/\/+/g, '/');
    return NextResponse.redirect(url, { status: 301 });
  }

  // 3. Strip meaningless symbol-only paths (e.g., /&, /$) that crawlers sometimes discover
  if (/^\/[&$]+$/.test(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = '/';
    return NextResponse.redirect(url, { status: 301 });
  }

  // 4. Public files and the site-wide share image keep their own addresses
  if (pathname.includes('.') || pathname === '/opengraph-image') return NextResponse.next();

  const query = request.nextUrl.searchParams.get('lang');

  // 5. Old language-prefixed addresses move to the clean path in one hop (/en/services to /services, /lt/about to
  //    /about?lang=lt). Only a page with a Lithuanian version gets ?lang=lt: /lt/blog/x goes straight to /blog/x.
  //    The Lithuanian-only pages really live under /lt/ and stay.
  const legacy = /^\/(en|lt)(\/([^/]+).*)$/.exec(pathname);
  if (legacy && !(legacy[1] === 'lt' && LITHUANIAN_ONLY_PAGES.includes(legacy[3]!))) {
    const url = request.nextUrl.clone();
    url.pathname = legacy[2]!;
    url.searchParams.delete('lang');
    if ((legacy[1] === 'lt' || query === 'lt') && isBilingualPath(url.pathname)) url.searchParams.set('lang', 'lt');
    return NextResponse.redirect(url, { status: 308 });
  }

  // 6. ?lang=en is the clean address, remembered: /about?lang=en to /about with the English cookie
  if (query === 'en') {
    const url = request.nextUrl.clone();
    url.searchParams.delete('lang');
    return rememberLanguage(NextResponse.redirect(url, { status: 308 }), request, 'en');
  }

  // 7. Only bilingual pages have a Lithuanian version at ?lang=lt. On an English-only page the parameter goes and the
  //    other parameters stay (/services/code-audit?lang=lt to /services/code-audit). /lt/ pages are Lithuanian anyway,
  //    and an address with no page goes on to answer 404 itself.
  const ltOnly = isLithuanianPath(pathname);
  const bilingual = isBilingualPath(pathname);
  if (query === 'lt' && ENGLISH_ONLY_PAGES.has(pathname)) {
    const url = request.nextUrl.clone();
    url.searchParams.delete('lang');
    return NextResponse.redirect(url, { status: 308 });
  }

  // 8. Serve the page prebuilt in the visitor's language: /lt/ addresses are always Lithuanian; elsewhere ?lang=lt
  //    decides, then the language cookie. The /en or /lt prefix stays internal, the address bar keeps the clean path.
  //    Arriving on a Lithuanian version by ?lang=lt sets the cookie, so the English-only pages a visitor opens next
  //    keep the Lithuanian menu and footer, whose links lead back to the Lithuanian versions.
  const lithuanian = ltOnly || query === 'lt' || request.cookies.get(LANGUAGE_COOKIE)?.value === 'lt';
  const url = request.nextUrl.clone();
  url.pathname = `/${lithuanian ? 'lt' : 'en'}${pathname === '/' ? '' : pathname}`;
  const response = NextResponse.rewrite(url);
  return query === 'lt' && bilingual ? rememberLanguage(response, request, 'lt') : response;
}

/**
 * Configure which paths middleware runs on
 *
 * Excludes:
 * - Next.js internals (_next/static, _next/image)
 * - Static files (favicon, robots, sitemap)
 * - Public images and video directories
 * - API routes (they handle their own redirects)
 * - Files with an extension: svg, png, jpg, webp, ico, mp4, webm, vtt, txt, xml, json, webmanifest
 * Extension-less routes such as /opengraph-image and every page still pass through.
 */
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|images/|video/|api/|.*\\.(?:svg|png|jpg|webp|ico|mp4|webm|vtt|txt|xml|json|webmanifest)$).*)',
  ],
};

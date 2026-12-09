/**
 * Language-aware internal links. Small and free of other imports, so client components and the middleware can use it.
 *
 * The Lithuanian version of a bilingual page lives at the same path with `?lang=lt` (the middleware serves the page
 * prebuilt in Lithuanian). Links on Lithuanian pages carry the parameter, so visitors and crawlers stay in Lithuanian.
 */

/** Paths with a Lithuanian version at ?lang=lt. Must equal the PAGES entries that have `lt` (unit test). */
export const BILINGUAL_PATHS: ReadonlySet<string> = new Set([
  '/',
  '/about',
  '/services',
  '/contact',
  '/case-studies',
  '/blog',
  '/privacy',
  '/terms',
  '/security',
]);

/** True when the page at this path (no query, no hash) has a Lithuanian version at ?lang=lt. */
export function isBilingualPath(path: string): boolean {
  return BILINGUAL_PATHS.has(path);
}

/**
 * The address of an internal link in the page language. In Lithuanian, links to bilingual pages get `lang=lt`; other
 * parameters and the hash stay (`/services#process-heading` becomes `/services?lang=lt#process-heading`). English-only
 * pages, the Lithuanian-only pages under /lt/, outside links and every English link are returned unchanged.
 */
export function localizedHref(href: string, lang: string): string {
  if (lang !== 'lt' || !href.startsWith('/') || href.startsWith('//')) return href;
  const hashAt = href.indexOf('#');
  const hash = hashAt === -1 ? '' : href.slice(hashAt);
  const beforeHash = hashAt === -1 ? href : href.slice(0, hashAt);
  const queryAt = beforeHash.indexOf('?');
  const path = queryAt === -1 ? beforeHash : beforeHash.slice(0, queryAt);
  if (!isBilingualPath(path)) return href;
  const params = new URLSearchParams(queryAt === -1 ? '' : beforeHash.slice(queryAt + 1));
  params.set('lang', 'lt');
  return `${path}?${params.toString()}${hash}`;
}

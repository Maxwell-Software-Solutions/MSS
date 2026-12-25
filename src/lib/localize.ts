/**
 * Language-aware internal links. Small and free of other imports, so client components and the middleware can use it.
 *
 * The Lithuanian version of a bilingual page lives at the same path with `?lang=lt` (the middleware serves the page
 * prebuilt in Lithuanian). Links on Lithuanian pages carry the parameter, so visitors and crawlers stay in Lithuanian.
 */

/**
 * Paths with a Lithuanian version at ?lang=lt. Must equal the registry entries (PAGES and BLOG_POSTS) that have `lt`
 * (unit test). Written out rather than read from the registry: client components such as LocalLink and the home hero
 * use this module, and importing the registry here would ship all of it to every visitor's browser.
 */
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
  // The six AI service pages, and the invoice page that is part of document checking
  '/services/custom-ai-solutions',
  '/services/ai-agents',
  '/services/process-automation',
  '/services/document-checking',
  '/services/invoice-checking',
  '/services/ai-strategy',
  '/services/ai-product-development',
  // AI training for companies, a service page outside the six
  '/services/ai-training',
  // The AI posts
  '/blog/ai-act-for-companies',
  '/blog/choosing-ai-tools-for-business',
  '/blog/ai-use-policy',
  '/blog/ai-adoption-lithuania',
  '/blog/ai-context-engineering',
  '/blog/working-with-ai',
  '/blog/ai-security-risks',
  '/blog/data-security-for-ai',
  '/blog/datadog-ai-security-monitoring',
  '/blog/ai-business-process-automation',
  '/blog/ai-agents-for-business',
  '/blog/ai-in-software-development',
  // The AI glossary
  '/ai-glossary',
  // Our own free Windows app and its privacy policy
  '/read-aloud-for-code',
  '/read-aloud-for-code/privacy',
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

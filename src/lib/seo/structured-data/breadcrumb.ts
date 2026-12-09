import { absoluteUrl } from './ids';
import type { JsonLdNode } from './types';

export interface BreadcrumbItem {
  name: string;
  /** Site path ("/", "/services?lang=lt") or absolute URL */
  url: string;
}

/**
 * Generate BreadcrumbList schema from path items
 *
 * Item URLs come out absolute. The list's `@id` is the last item's URL plus "#breadcrumb", which is what
 * `generateWebPageSchema` points at for the same page.
 *
 * @param items - Array of breadcrumb items (name + URL), home first, the current page last
 * @returns BreadcrumbList node for JSON-LD
 */
export function generateBreadcrumbSchema(items: ReadonlyArray<BreadcrumbItem>): JsonLdNode {
  const urls = items.map((item) => absoluteUrl(item.url));
  const last = urls[urls.length - 1];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    ...(last ? { '@id': `${last}#breadcrumb` } : {}),
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: urls[index],
    })),
  };
}

/**
 * Helper: Generate breadcrumbs from URL path
 *
 * Automatically creates breadcrumb items from a URL path.
 * Supports custom title mapping for pretty names.
 *
 * @param pathname - URL pathname (e.g., "/blog/solid-principles")
 * @param titleMap - Optional mapping of slugs to display names
 * @returns Array of breadcrumb items
 */
export function breadcrumbsFromPath(pathname: string, titleMap: Record<string, string> = {}): BreadcrumbItem[] {
  const segments = pathname.split('/').filter(Boolean);

  const items: BreadcrumbItem[] = [{ name: 'Home', url: '/' }];

  let currentPath = '';
  segments.forEach((segment) => {
    currentPath += `/${segment}`;
    const name =
      titleMap[segment] ||
      segment
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

    items.push({
      name,
      url: currentPath,
    });
  });

  return items;
}

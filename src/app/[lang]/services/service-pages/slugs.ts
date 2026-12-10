import type { ServiceAnchor } from '@/lib/seo/data';

/** The six AI service pages, /services/<slug>, in the order of the services hub */
export const SERVICE_PAGE_SLUGS = [
  'custom-ai-solutions',
  'ai-agents',
  'process-automation',
  'document-checking',
  'ai-strategy',
  'ai-product-development',
] as const;

export type ServicePageSlug = (typeof SERVICE_PAGE_SLUGS)[number];

/**
 * The hub section and Service node of each page. The registry links back: `SERVICES[anchor].pageKey` names the page's
 * PAGES entry, whose canonical is `/services/<slug>` (unit test).
 */
export const SERVICE_PAGE_ANCHOR: Readonly<Record<ServicePageSlug, ServiceAnchor>> = {
  'custom-ai-solutions': 'custom-ai-solutions',
  'ai-agents': 'ai-agents',
  'process-automation': 'process-automation',
  'document-checking': 'document-checking',
  'ai-strategy': 'ai-strategy',
  'ai-product-development': 'ai-products',
};

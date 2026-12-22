import type { ServiceKey } from '@/lib/seo/data';

/**
 * The AI service pages, /services/<slug>: the six of the services hub, in its order, then AI training for companies,
 * which the hub links from its AI strategy section, and AI invoice processing and checking, linked from its document
 * checking section
 */
export const SERVICE_PAGE_SLUGS = [
  'custom-ai-solutions',
  'ai-agents',
  'process-automation',
  'document-checking',
  'ai-strategy',
  'ai-product-development',
  'ai-training',
  'invoice-checking',
] as const;

export type ServicePageSlug = (typeof SERVICE_PAGE_SLUGS)[number];

/**
 * The hub section (for the six) and Service node of each page. The registry links back: `SERVICES[anchor].pageKey`
 * names the page's PAGES entry, whose canonical is `/services/<slug>` (unit test).
 */
export const SERVICE_PAGE_ANCHOR: Readonly<Record<ServicePageSlug, ServiceKey>> = {
  'custom-ai-solutions': 'custom-ai-solutions',
  'ai-agents': 'ai-agents',
  'process-automation': 'process-automation',
  'document-checking': 'document-checking',
  'ai-strategy': 'ai-strategy',
  'ai-product-development': 'ai-products',
  'ai-training': 'ai-training',
  'invoice-checking': 'invoice-checking',
};

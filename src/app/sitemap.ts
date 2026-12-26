import type { MetadataRoute } from 'next';
import { SITE_CONFIG, PAGES, BLOG_POSTS } from '@/lib/seo/data';
import { languageAlternates } from '@/lib/seo/utils';

/** How important each page is relative to the others (default 0.5) */
const PRIORITY: Record<string, number> = {
  home: 1.0,
  services: 0.9,
  customAiSolutions: 0.8,
  aiAgents: 0.8,
  processAutomation: 0.8,
  documentChecking: 0.8,
  invoiceChecking: 0.8,
  aiStrategy: 0.8,
  aiProductDevelopment: 0.8,
  aiTraining: 0.8,
  about: 0.8,
  blog: 0.8,
  aiGlossary: 0.7,
  caseStudies: 0.8,
  servicesPackages: 0.8,
  startASprint: 0.7,
  codeAudit: 0.8,
  fractionalCTO: 0.8,
  hireDeveloper: 0.8,
  documentCrossCheckLt: 0.8,
  listCompareLt: 0.7,
  rivileImportLt: 0.7,
  rivileInvoicesLt: 0.7,
  finvaldaImportLt: 0.7,
  orderIntakeLt: 0.7,
  cmrGuideLt: 0.7,
  waybillLt: 0.7,
  packingListLt: 0.7,
  vatInvoiceLt: 0.7,
  pdfToExcelLt: 0.7,
  readAloudForCode: 0.7,
  contact: 0.7,
  privacy: 0.3,
  security: 0.3,
  terms: 0.3,
  readAloudPrivacy: 0.3,
};

/** How often each page tends to change (default monthly) */
const CHANGE_FREQUENCY: Record<string, MetadataRoute.Sitemap[number]['changeFrequency']> = {
  home: 'weekly',
  blog: 'weekly',
  privacy: 'yearly',
  security: 'yearly',
  terms: 'yearly',
  readAloudPrivacy: 'yearly',
};

/**
 * Sitemap from the central registry, served at /sitemap.xml.
 *
 * Every entry carries the registry's modified date (the day its content changed, never the build time). Pages with a
 * Lithuanian version are listed twice, each with the same en, lt and x-default alternates the pages themselves name.
 *
 * @returns Sitemap entries for all pages and blog posts
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = Object.entries(PAGES).flatMap(([key, page]): MetadataRoute.Sitemap => {
    const entry = {
      url: `${SITE_CONFIG.url}${page.canonical}`,
      lastModified: new Date(page.modifiedTime),
      changeFrequency: CHANGE_FREQUENCY[key] ?? 'monthly',
      priority: PRIORITY[key] ?? 0.5,
    };
    if (!page.lt) return [entry];
    const languages = languageAlternates(page.canonical);
    return [
      { ...entry, alternates: { languages } },
      { ...entry, url: languages.lt, alternates: { languages } },
    ];
  });

  // Posts with a Lithuanian version (the AI posts) are listed twice too, with the same alternates as the pages above
  const blogPosts = Object.values(BLOG_POSTS).flatMap((post): MetadataRoute.Sitemap => {
    const entry = {
      url: `${SITE_CONFIG.url}${post.canonical}`,
      lastModified: new Date(post.modifiedTime),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    };
    if (!post.lt) return [entry];
    const languages = languageAlternates(post.canonical);
    return [
      { ...entry, alternates: { languages } },
      { ...entry, url: languages.lt, alternates: { languages } },
    ];
  });

  return [...staticPages, ...blogPosts];
}

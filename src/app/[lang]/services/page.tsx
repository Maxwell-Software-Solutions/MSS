import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import ServicesPage from './ServicesPage';
import { HUB_CONTENT } from './hub-content';
import StructuredData from '@/app/components/StructuredData';
import { PAGES, SITE_CONFIG } from '@/lib/seo/data';
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateServiceCatalogSchema,
  generateWebPageSchema,
} from '@/lib/seo/structured-data';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return genMeta('services', (await params).lang);
}

/**
 * /services and /services?lang=lt. Structured data: breadcrumb, the page, the six AI services (Service nodes pointing
 * at their sections) and the FAQPage, built from the same questions the page shows.
 */
export default async function Page({ params }: PageProps): Promise<ReactElement> {
  const lang = (await params).lang === 'lt' ? 'lt' : 'en';
  const hub = HUB_CONTENT[lang];
  const page = PAGES.services!;
  const { title, description } = lang === 'lt' && page.lt ? page.lt : page;
  const path = lang === 'lt' ? '/services?lang=lt' : '/services';

  const breadcrumb = generateBreadcrumbSchema([
    { name: hub.breadcrumb.home, url: lang === 'lt' ? '/?lang=lt' : '/' },
    { name: hub.breadcrumb.services, url: path },
  ]);
  const webPage = generateWebPageSchema({ path, name: `${title} | Maxwell`, description, lang });
  const faq = generateFAQSchema(hub.faq.items, { id: `${SITE_CONFIG.url}${path}#faq`, lang });

  return (
    <>
      <StructuredData schema={[breadcrumb, webPage, ...generateServiceCatalogSchema(lang), faq]} />
      <ServicesPage lang={lang} />
    </>
  );
}

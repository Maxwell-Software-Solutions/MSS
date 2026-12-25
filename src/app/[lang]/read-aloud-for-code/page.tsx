import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import ReadAloudPage from './ReadAloudPage';
import { MICROSOFT_STORE_URL } from './content';
import StructuredData from '@/app/components/StructuredData';
import { PAGES, SITE_CONFIG } from '@/lib/seo/data';
import { generateBreadcrumbSchema } from '@/lib/seo/structured-data';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

const PAGE = PAGES.readAloudForCode!;
const PAGE_URL = `${SITE_CONFIG.url}${PAGE.canonical}`;

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return genMeta('readAloudForCode', (await params).lang);
}

export default function Page(): ReactElement {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Read Aloud for Code', url: PAGE.canonical },
  ]);
  const app = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${PAGE_URL}#app`,
    name: 'Read Aloud for Code',
    description: PAGE.description,
    url: PAGE_URL,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Windows 10, Windows 11',
    downloadUrl: MICROSOFT_STORE_URL,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    publisher: { '@id': `${SITE_CONFIG.url}/#organization` },
  };
  return (
    <>
      <StructuredData schema={[breadcrumb, app]} />
      <ReadAloudPage />
    </>
  );
}

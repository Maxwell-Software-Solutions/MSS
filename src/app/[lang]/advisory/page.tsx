import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import AdvisoryPage from './AdvisoryPage';
import StructuredData from '@/app/components/StructuredData';
import { generateBreadcrumbSchema } from '@/lib/seo/structured-data';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  return genMeta('advisory', (await params).lang);
}

export default function Page(): ReactElement {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'CTO-in-a-Box', url: '/advisory' },
  ]);
  return (
    <>
      <StructuredData schema={breadcrumb} />
      <AdvisoryPage />
    </>
  );
}

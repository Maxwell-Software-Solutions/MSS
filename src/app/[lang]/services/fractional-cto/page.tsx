import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import FractionalCTOPage from './FractionalCTOPage';
import StructuredData from '@/app/components/StructuredData';
import { generateBreadcrumbSchema } from '@/lib/seo/structured-data';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  return genMeta('fractionalCTO', (await params).lang);
}

export default function Page(): ReactElement {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'Fractional CTO', url: '/services/fractional-cto' },
  ]);
  return (
    <>
      <StructuredData schema={breadcrumb} />
      <FractionalCTOPage />
    </>
  );
}

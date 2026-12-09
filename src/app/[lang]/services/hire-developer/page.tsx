import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import HireDeveloperPage from './HireDeveloperPage';
import StructuredData from '@/app/components/StructuredData';
import { generateBreadcrumbSchema } from '@/lib/seo/structured-data';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  return genMeta('hireDeveloper', (await params).lang);
}

export default function Page(): ReactElement {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'Hire a Developer', url: '/services/hire-developer' },
  ]);
  return (
    <>
      <StructuredData schema={breadcrumb} />
      <HireDeveloperPage />
    </>
  );
}

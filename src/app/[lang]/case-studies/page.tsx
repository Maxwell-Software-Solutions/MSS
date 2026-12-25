import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import CaseStudiesPage from './CaseStudiesPage';
import StructuredData from '@/app/components/StructuredData';
import { PAGES } from '@/lib/seo/data';
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/seo/structured-data';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return genMeta('caseStudies', (await params).lang);
}

export default async function Page({ params }: PageProps): Promise<ReactElement> {
  const lang = (await params).lang === 'lt' ? 'lt' : 'en';
  const page = PAGES.caseStudies!;
  const { title, description } = lang === 'lt' && page.lt ? page.lt : page;
  const path = lang === 'lt' ? '/case-studies?lang=lt' : '/case-studies';
  const breadcrumb = generateBreadcrumbSchema(
    lang === 'lt'
      ? [
          { name: 'Pradžia', url: '/?lang=lt' },
          { name: 'Atvejų studijos', url: path },
        ]
      : [
          { name: 'Home', url: '/' },
          { name: 'Case Studies', url: path },
        ]
  );
  const webPage = generateWebPageSchema({ path, name: `${title} | Maxwell`, description, lang, type: 'CollectionPage' });
  return (
    <>
      <StructuredData schema={[breadcrumb, webPage]} />
      <CaseStudiesPage />
    </>
  );
}

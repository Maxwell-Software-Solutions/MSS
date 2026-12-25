import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import StructuredData from '@/app/components/StructuredData';
import { pageLanguage } from '@/lib/legal/language';
import { PAGES } from '@/lib/seo/data';
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/seo/structured-data';
import { generateMetadata as genMeta } from '@/lib/seo/utils';
import TermsPage from './TermsPage';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return genMeta('terms', (await params).lang);
}

export default async function Page({ params }: PageProps): Promise<ReactElement> {
  const lang = pageLanguage((await params).lang);
  const page = PAGES.terms!;
  const { title, description } = lang === 'lt' && page.lt ? page.lt : page;
  const path = lang === 'lt' ? '/terms?lang=lt' : '/terms';
  const breadcrumb = generateBreadcrumbSchema(
    lang === 'lt'
      ? [
          { name: 'Pradžia', url: '/?lang=lt' },
          { name: 'Naudojimo sąlygos', url: path },
        ]
      : [
          { name: 'Home', url: '/' },
          { name: 'Terms of Use', url: path },
        ]
  );
  const webPage = generateWebPageSchema({ path, name: `${title} | Maxwell`, description, lang });
  return (
    <>
      <StructuredData schema={[breadcrumb, webPage]} />
      <TermsPage requestedLanguage={lang} />
    </>
  );
}

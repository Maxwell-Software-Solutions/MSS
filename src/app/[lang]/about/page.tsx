import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import AboutPageComponent from './AboutPage';
import StructuredData from '@/app/components/StructuredData';
import { PAGES } from '@/lib/seo/data';
import { generateBreadcrumbSchema, generatePersonSchemas, generateWebPageSchema } from '@/lib/seo/structured-data';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return genMeta('about', (await params).lang);
}

export default async function Page({ params }: PageProps): Promise<ReactElement> {
  const lang = (await params).lang === 'lt' ? 'lt' : 'en';
  const page = PAGES.about!;
  const { title, description } = lang === 'lt' && page.lt ? page.lt : page;
  const path = lang === 'lt' ? '/about?lang=lt' : '/about';
  const breadcrumb = generateBreadcrumbSchema(
    lang === 'lt'
      ? [
          { name: 'Pradžia', url: '/?lang=lt' },
          { name: 'Apie mus', url: path },
        ]
      : [
          { name: 'Home', url: '/' },
          { name: 'About', url: path },
        ]
  );
  const webPage = generateWebPageSchema({ path, name: `${title} | Maxwell`, description, lang, type: 'AboutPage' });
  return (
    <>
      <StructuredData schema={[breadcrumb, webPage, ...generatePersonSchemas(lang)]} />
      <AboutPageComponent lang={lang} />
    </>
  );
}

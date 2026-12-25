import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import BlogIndexContent from './BlogIndexContent';
import StructuredData from '@/app/components/StructuredData';
import { PAGES } from '@/lib/seo/data';
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/seo/structured-data';
import { generateMetadata as genMeta } from '@/lib/seo/utils';
import { loadServerTranslations } from '@/lib/server-translations';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return genMeta('blog', (await params).lang);
}

export default async function BlogIndexPage({ params }: PageProps): Promise<ReactElement> {
  const lang = (await params).lang === 'lt' ? 'lt' : 'en';
  const page = PAGES.blog!;
  const { title, description } = lang === 'lt' && page.lt ? page.lt : page;
  const path = lang === 'lt' ? '/blog?lang=lt' : '/blog';
  const breadcrumb = generateBreadcrumbSchema(
    lang === 'lt'
      ? [
          { name: 'Pradžia', url: '/?lang=lt' },
          { name: 'Tinklaraštis', url: path },
        ]
      : [
          { name: 'Home', url: '/' },
          { name: 'Blog', url: path },
        ]
  );
  const webPage = generateWebPageSchema({ path, name: `${title} | Maxwell`, description, lang, type: 'CollectionPage' });
  const translations = await loadServerTranslations(lang);
  return (
    <>
      <StructuredData schema={[breadcrumb, webPage]} />
      <BlogIndexContent lang={lang} translations={translations} />
    </>
  );
}

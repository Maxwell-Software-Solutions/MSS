import type { Metadata, Viewport } from 'next';
import type { ReactElement } from 'react';
import HomeContent from './HomeContent';
import StructuredData from '@/app/components/StructuredData';
import { PAGES } from '@/lib/seo/data';
import { generateServiceCatalogSchema, generateWebPageSchema } from '@/lib/seo/structured-data';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

interface PageProps {
  params: Promise<{ lang: string }>;
}

// Phone browsers tint their toolbars to match the dark hero
export const viewport: Viewport = { themeColor: '#0a0a0a' };

/**
 * Homepage metadata from central registry
 * Uses utility function to generate from PAGES.home
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return genMeta('home', (await params).lang);
}

export default async function Home({ params }: PageProps): Promise<ReactElement> {
  const lang = (await params).lang === 'lt' ? 'lt' : 'en';
  const page = PAGES.home!;
  // The home page title is used whole (it shares the root layout's segment, so no " | Maxwell" template)
  const { title, description } = lang === 'lt' && page.lt ? page.lt : page;
  return (
    <>
      <StructuredData
        schema={[
          generateWebPageSchema({ path: lang === 'lt' ? '/?lang=lt' : '/', name: title, description, lang }),
          ...generateServiceCatalogSchema(lang),
        ]}
      />
      <HomeContent />
    </>
  );
}

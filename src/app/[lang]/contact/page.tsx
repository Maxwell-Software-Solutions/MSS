import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import ContactClient from './ContactClient';
import StructuredData from '@/app/components/StructuredData';
import { PAGES } from '@/lib/seo/data';
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/seo/structured-data';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return genMeta('contact', (await params).lang);
}

export default async function ContactPage({ params }: PageProps): Promise<ReactElement> {
  const lang = (await params).lang === 'lt' ? 'lt' : 'en';
  const page = PAGES.contact!;
  const { title, description } = lang === 'lt' && page.lt ? page.lt : page;
  const path = lang === 'lt' ? '/contact?lang=lt' : '/contact';
  const breadcrumb = generateBreadcrumbSchema(
    lang === 'lt'
      ? [
          { name: 'Pradžia', url: '/?lang=lt' },
          { name: 'Kontaktai', url: path },
        ]
      : [
          { name: 'Home', url: '/' },
          { name: 'Contact', url: path },
        ]
  );
  const webPage = generateWebPageSchema({ path, name: `${title} | Maxwell`, description, lang, type: 'ContactPage' });
  return (
    <>
      <StructuredData schema={[breadcrumb, webPage]} />
      <ContactClient />
    </>
  );
}

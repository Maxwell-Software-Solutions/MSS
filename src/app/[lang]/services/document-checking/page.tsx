import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import ServicePage from '../service-pages/ServicePage';
import { servicePageLang } from '../service-pages';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

interface PageProps {
  params: Promise<{ lang: string }>;
}

/** /services/document-checking in English and /services/document-checking?lang=lt in Lithuanian, both from the registry */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return genMeta('documentChecking', (await params).lang);
}

export default async function Page({ params }: PageProps): Promise<ReactElement> {
  return <ServicePage slug="document-checking" lang={servicePageLang((await params).lang)} />;
}

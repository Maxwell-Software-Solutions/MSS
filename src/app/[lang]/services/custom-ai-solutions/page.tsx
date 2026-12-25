import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import ServicePage from '../service-pages/ServicePage';
import { servicePageLang } from '../service-pages';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

interface PageProps {
  params: Promise<{ lang: string }>;
}

/** /services/custom-ai-solutions in English and /services/custom-ai-solutions?lang=lt in Lithuanian, both from the registry */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return genMeta('customAiSolutions', (await params).lang);
}

export default async function Page({ params }: PageProps): Promise<ReactElement> {
  return <ServicePage slug="custom-ai-solutions" lang={servicePageLang((await params).lang)} />;
}

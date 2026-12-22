import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import ServicePage from '../service-pages/ServicePage';
import { servicePageLang } from '../service-pages';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

interface PageProps {
  params: Promise<{ lang: string }>;
}

/** /services/invoice-checking in English and /services/invoice-checking?lang=lt in Lithuanian, both from the registry */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return genMeta('invoiceChecking', (await params).lang);
}

export default async function Page({ params }: PageProps): Promise<ReactElement> {
  return <ServicePage slug="invoice-checking" lang={servicePageLang((await params).lang)} />;
}

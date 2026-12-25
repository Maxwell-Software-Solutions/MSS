import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import LegalDocument from '@/app/components/legal/LegalDocument';
import { pageLanguage } from '@/lib/legal/language';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return genMeta('readAloudPrivacy', (await params).lang);
}

/** The app's own privacy policy, the address the Microsoft Store listing links to. */
export default async function Page({ params }: PageProps): Promise<ReactElement> {
  return <LegalDocument kind="readAloudPrivacy" requestedLanguage={pageLanguage((await params).lang)} />;
}

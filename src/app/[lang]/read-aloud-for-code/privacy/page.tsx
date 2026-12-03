import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import LegalDocument from '@/app/components/legal/LegalDocument';
import { LEGAL_DOCS } from '@/lib/legal';
import { pageLanguage } from '@/lib/legal/language';
import { PAGES } from '@/lib/seo/data';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { title, description } = LEGAL_DOCS.readAloudPrivacy[pageLanguage((await params).lang)].meta;
  return { title, description, alternates: { canonical: PAGES.readAloudPrivacy!.canonical } };
}

/** The app's own privacy policy, the address the Microsoft Store listing links to. */
export default async function Page({ params }: PageProps): Promise<ReactElement> {
  return <LegalDocument kind="readAloudPrivacy" requestedLanguage={pageLanguage((await params).lang)} />;
}

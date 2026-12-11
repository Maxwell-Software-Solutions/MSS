import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import GlossaryPage from './GlossaryPage';
import { GLOSSARY_PAGE_KEY, glossaryLang } from '.';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

interface PageProps {
  params: Promise<{ lang: string }>;
}

/** /ai-glossary in English and /ai-glossary?lang=lt in Lithuanian, both from the registry (PAGES.aiGlossary) */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return genMeta(GLOSSARY_PAGE_KEY, (await params).lang);
}

export default async function Page({ params }: PageProps): Promise<ReactElement> {
  return <GlossaryPage lang={glossaryLang((await params).lang)} />;
}

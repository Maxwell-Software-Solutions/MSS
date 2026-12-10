import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import AiPost from '../ai-posts/AiPost';
import { postLang } from '../ai-posts';
import { aiPostMetadata } from '../ai-posts/seo';

const SLUG = 'ai-business-process-automation';

interface PageProps {
  params: Promise<{ lang: string }>;
}

/** English at /blog/ai-business-process-automation, Lithuanian at /blog/ai-business-process-automation?lang=lt */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return aiPostMetadata(SLUG, postLang((await params).lang));
}

export default async function Page({ params }: PageProps): Promise<ReactElement> {
  return <AiPost slug={SLUG} lang={postLang((await params).lang)} />;
}

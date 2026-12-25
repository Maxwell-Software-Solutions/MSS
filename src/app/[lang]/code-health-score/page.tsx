import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import CodeHealthScorePage from './CodeHealthScorePage';
import StructuredData from '@/app/components/StructuredData';
import { generateBreadcrumbSchema } from '@/lib/seo/structured-data';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  return genMeta('codeHealthScore', (await params).lang);
}

export default function Page(): ReactElement {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Code Health Score', url: '/code-health-score' },
  ]);
  return (
    <>
      <StructuredData schema={breadcrumb} />
      <CodeHealthScorePage />
    </>
  );
}

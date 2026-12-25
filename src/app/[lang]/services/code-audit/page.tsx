import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import CodeAuditPage from './CodeAuditPage';
import StructuredData from '@/app/components/StructuredData';
import { generateBreadcrumbSchema } from '@/lib/seo/structured-data';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  return genMeta('codeAudit', (await params).lang);
}

export default function Page(): ReactElement {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'Code Audit', url: '/services/code-audit' },
  ]);
  return (
    <>
      <StructuredData schema={breadcrumb} />
      <CodeAuditPage />
    </>
  );
}

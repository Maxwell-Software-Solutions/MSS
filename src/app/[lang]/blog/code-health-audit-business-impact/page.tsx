import type { ReactElement } from 'react';
import CodeHealthAuditPost from './CodeHealthAuditPost';
import StructuredData from '@/app/components/StructuredData';
import { generateBlogPostingSchema, generateBreadcrumbSchema } from '@/lib/seo/structured-data';
import { generateBlogMetadata } from '@/lib/seo/utils';

const SLUG = 'code-health-audit-business-impact';

export const metadata = generateBlogMetadata(SLUG);

export default function Page(): ReactElement {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: 'How to Know When Your Codebase Is Slowing Down Your Business', url: `/blog/${SLUG}` },
  ]);
  return (
    <>
      <StructuredData schema={[breadcrumb, generateBlogPostingSchema(SLUG)]} />
      <CodeHealthAuditPost />
    </>
  );
}

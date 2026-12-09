import type { ReactElement } from 'react';
import CICDPost from './CICDPost';
import StructuredData from '@/app/components/StructuredData';
import { generateBlogPostingSchema, generateBreadcrumbSchema } from '@/lib/seo/structured-data';
import { generateBlogMetadata } from '@/lib/seo/utils';

const SLUG = 'ci-cd-pipelines';

export const metadata = generateBlogMetadata(SLUG);

export default function Page(): ReactElement {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: 'Modern CI/CD Pipelines', url: `/blog/${SLUG}` },
  ]);
  return (
    <>
      <StructuredData schema={[breadcrumb, generateBlogPostingSchema(SLUG)]} />
      <CICDPost />
    </>
  );
}

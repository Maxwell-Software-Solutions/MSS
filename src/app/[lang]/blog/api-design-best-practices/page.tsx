import type { ReactElement } from 'react';
import APIDesignPost from './APIDesignPost';
import StructuredData from '@/app/components/StructuredData';
import { generateBlogPostingSchema, generateBreadcrumbSchema } from '@/lib/seo/structured-data';
import { generateBlogMetadata } from '@/lib/seo/utils';

const SLUG = 'api-design-best-practices';

export const metadata = generateBlogMetadata(SLUG);

export default function Page(): ReactElement {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: 'API Design Best Practices', url: `/blog/${SLUG}` },
  ]);
  return (
    <>
      <StructuredData schema={[breadcrumb, generateBlogPostingSchema(SLUG)]} />
      <APIDesignPost />
    </>
  );
}

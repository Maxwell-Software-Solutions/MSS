import type { ReactElement } from 'react';
import MicroservicesPost from './MicroservicesPost';
import StructuredData from '@/app/components/StructuredData';
import { generateBlogPostingSchema, generateBreadcrumbSchema } from '@/lib/seo/structured-data';
import { generateBlogMetadata } from '@/lib/seo/utils';

const SLUG = 'microservices-architecture';

export const metadata = generateBlogMetadata(SLUG);

export default function Page(): ReactElement {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: 'Microservices Architecture', url: `/blog/${SLUG}` },
  ]);
  return (
    <>
      <StructuredData schema={[breadcrumb, generateBlogPostingSchema(SLUG)]} />
      <MicroservicesPost />
    </>
  );
}

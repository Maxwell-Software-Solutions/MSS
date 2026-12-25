import type { ReactElement } from 'react';
import TwoWeekSprintPost from './TwoWeekSprintPost';
import StructuredData from '@/app/components/StructuredData';
import { generateBlogPostingSchema, generateBreadcrumbSchema } from '@/lib/seo/structured-data';
import { generateBlogMetadata } from '@/lib/seo/utils';

const SLUG = 'what-to-expect-2-week-sprint';

export const metadata = generateBlogMetadata(SLUG);

export default function Page(): ReactElement {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: 'What to Expect From a 2-Week Software Sprint', url: `/blog/${SLUG}` },
  ]);
  return (
    <>
      <StructuredData schema={[breadcrumb, generateBlogPostingSchema(SLUG)]} />
      <TwoWeekSprintPost />
    </>
  );
}

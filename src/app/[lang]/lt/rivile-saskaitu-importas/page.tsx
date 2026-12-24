import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import GuidePage from '@/app/components/guides/GuidePage';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

export const metadata: Metadata = genMeta('rivileInvoicesLt', 'lt');

export default function Page(): ReactElement {
  return <GuidePage page="rivileInvoicesLt" />;
}

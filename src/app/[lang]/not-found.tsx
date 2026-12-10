import Link from '@/app/components/IntentLink';
import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import { PageContainer, PageHeader } from '@/app/components/ui';

// Its own title instead of the home page's, and noindex like the 404 status (the layout's robots say index)
export const metadata: Metadata = { title: 'Page not found', robots: { index: false, follow: true } };

/**
 * Shown inside the site's header and footer when a page calls notFound(). Addresses that match no page at all get
 * src/app/global-not-found.tsx instead.
 */
export default function NotFound(): ReactElement {
  return (
    <PageContainer>
      <PageHeader eyebrow="404" title="Page not found" subtitle="There is no page at this address." />
      <div className="page-actions">
        <Link href="/" className="btn btn-accent">
          Home page
        </Link>
      </div>
    </PageContainer>
  );
}

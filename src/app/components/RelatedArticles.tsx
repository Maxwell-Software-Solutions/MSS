import type { ReactElement } from 'react';
import Link from 'next/link';
import { getRelatedPosts } from '@/lib/seo/utils';

interface RelatedArticlesProps {
  currentSlug: string;
  limit?: number;
}

/**
 * Links to the closest other posts, last thing in a post (same look as the contents list at the top).
 *
 * Posts come from the central registry ranked by `getRelatedPosts`: same category, shared tags, shared keywords.
 * Only titles are shown, so nothing here can disagree with what the linked post says about itself.
 *
 * @param currentSlug - The current blog post slug
 * @param limit - Maximum number of related posts to display (default: 3)
 *
 * @example
 * ```tsx
 * <RelatedArticles currentSlug="solid-principles" limit={3} />
 * ```
 */
export default function RelatedArticles({ currentSlug, limit = 3 }: RelatedArticlesProps): ReactElement | null {
  const relatedPosts = getRelatedPosts(currentSlug, limit);

  if (relatedPosts.length === 0) return null;

  return (
    <section className="toc related-reading" aria-labelledby="related-articles-heading">
      <h2 id="related-articles-heading">Related Reading</h2>
      <ul>
        {relatedPosts.map((post) => (
          <li key={post.slug}>
            <Link href={post.canonical}>• {post.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

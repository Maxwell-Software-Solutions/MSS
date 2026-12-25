import { BLOG_POSTS, SITE_CONFIG } from '../data';
import { toSchemaDateTime } from './date';
import { ORG_ID, SITE, WEBSITE_ID, absoluteUrl, ref } from './ids';
import { personId } from './person';
import type { JsonLdNode } from './types';

/** Google shows at most 110 characters of a headline */
const HEADLINE_MAX = 110;

/** Per-post share image (src/app/[lang]/blog/[slug]/opengraph-image.tsx), 1200 x 630 */
export function blogImageUrl(slug: string): string {
  return `${SITE}/blog/${slug}/opengraph-image/og`;
}

/**
 * BlogPosting node for a post in the registry: headline (the visible H1), dates, author, publisher, image.
 *
 * Posts by the company name the Organization as author; posts by a founder name that founder's Person node on /about.
 *
 * @param slug - Blog post slug (e.g., "solid-principles")
 * @returns BlogPosting node for JSON-LD
 * @throws Error if the post is not in the registry
 */
export function generateBlogPostingSchema(slug: string): JsonLdNode {
  const post = BLOG_POSTS[slug];
  if (!post) {
    throw new Error(`Blog post not found: ${slug}`);
  }
  const url = absoluteUrl(post.canonical);
  const headline =
    post.title.length <= HEADLINE_MAX ? post.title : post.title.slice(0, HEADLINE_MAX).replace(/\s+\S*$/, '');
  const author =
    post.author === SITE_CONFIG.name
      ? ref(ORG_ID)
      : { '@type': 'Person', '@id': personId(post.author), name: post.author, url: personId(post.author) };

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    isPartOf: ref(WEBSITE_ID),
    inLanguage: 'en',
    headline,
    description: post.description,
    datePublished: toSchemaDateTime(post.publishedTime),
    dateModified: toSchemaDateTime(post.modifiedTime),
    author,
    publisher: ref(ORG_ID),
    image: { '@type': 'ImageObject', url: blogImageUrl(slug), width: 1200, height: 630 },
    articleSection: post.category,
    ...(post.tags ? { keywords: post.tags } : {}),
  };
}

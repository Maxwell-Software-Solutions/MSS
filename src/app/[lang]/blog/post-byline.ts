import { BLOG_POSTS } from '@/lib/seo/data';

/**
 * Byline, dates and reading time of a post exactly as the registry holds them, so the visible dates match the sitemap
 * lastmod and the BlogPosting datePublished and dateModified, and the reading time the blog card and the share image.
 *
 * @param slug - Blog post slug (a key of BLOG_POSTS)
 * @throws Error if the post is not in the registry
 */
export function postByline(slug: string): { published: string; updated: string; author: string; readTime: string } {
  const post = BLOG_POSTS[slug];
  if (!post) {
    throw new Error(`Blog post not found: ${slug}`);
  }
  return { published: post.publishedTime, updated: post.modifiedTime, author: post.author, readTime: post.readTime };
}

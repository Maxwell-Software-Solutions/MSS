/**
 * SEO Utility Functions
 *
 * Helper functions for generating Next.js metadata objects from central data registry.
 * Provides type-safe metadata generation with error handling and validation.
 *
 * @module seo/utils
 */

import type { Metadata } from 'next';
import { SITE_CONFIG, PAGES, BLOG_POSTS, isValidPageKey, isValidBlogSlug, type BlogPostMeta } from './data';

// ============================================================================
// Error Classes
// ============================================================================

/**
 * Custom error for SEO data not found scenarios
 */
export class SEODataNotFoundError extends Error {
  constructor(type: 'page' | 'blog', identifier: string) {
    super(`${type} not found in SEO registry: "${identifier}"`);
    this.name = 'SEODataNotFoundError';
  }
}

// ============================================================================
// Metadata Generation Functions
// ============================================================================

/** The site's share image. A page's own openGraph replaces the layout's, so every page that sets one names this too. */
export const SITE_OG_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: `${SITE_CONFIG.name}: ${SITE_CONFIG.title}`,
};

/**
 * Generate Next.js Metadata object from page key
 *
 * @param pageKey - Key from PAGES registry
 * @returns Next.js Metadata object
 * @throws {SEODataNotFoundError} If page key doesn't exist
 *
 * @example
 * ```ts
 * // In page.tsx
 * export const metadata = generateMetadata('about');
 * ```
 */
export function generateMetadata(pageKey: string, lang?: string): Metadata {
  if (!isValidPageKey(pageKey)) {
    throw new SEODataNotFoundError('page', pageKey);
  }

  const page = PAGES[pageKey]!;
  const image = SITE_OG_IMAGE;
  // A page with Lithuanian metadata has two indexable versions: the clean path (English) and ?lang=lt (Lithuanian)
  const ltPath = `${page.canonical}?lang=lt`;
  const isLt = lang === 'lt' && !!page.lt;
  const { title, description } = isLt ? page.lt! : page;
  const canonical = isLt ? ltPath : page.canonical;

  return {
    title,
    description,
    keywords: page.keywords,
    alternates: {
      canonical,
      ...(page.lt ? { languages: { en: page.canonical, lt: ltPath, 'x-default': page.canonical } } : {}),
    },
    openGraph: {
      title,
      description,
      type: page.ogType || 'website',
      url: `${SITE_CONFIG.url}${canonical}`,
      siteName: SITE_CONFIG.name,
      locale: isLt ? SITE_CONFIG.alternateLocale : SITE_CONFIG.locale,
      images: [image],
      ...(page.publishedTime ? { publishedTime: page.publishedTime } : {}),
      ...(page.modifiedTime ? { modifiedTime: page.modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      site: SITE_CONFIG.social.twitter,
      title,
      description,
      images: [image.url],
    },
  };
}

/**
 * Generate blog post metadata with article-specific fields
 *
 * @param slug - Blog post slug
 * @returns Next.js Metadata object with article schema
 * @throws {SEODataNotFoundError} If blog post doesn't exist
 *
 * @example
 * ```ts
 * // In blog/[slug]/page.tsx
 * export async function generateMetadata({ params }: { params: { slug: string } }) {
 *   return generateBlogMetadata(params.slug);
 * }
 * ```
 */
export function generateBlogMetadata(slug: string): Metadata {
  if (!isValidBlogSlug(slug)) {
    throw new SEODataNotFoundError('blog', slug);
  }

  const post = BLOG_POSTS[slug]!;

  return {
    title: `${post.title} — ${SITE_CONFIG.name}`,
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: post.author, url: SITE_CONFIG.url }],
    alternates: {
      canonical: post.canonical,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.publishedTime,
      modifiedTime: post.modifiedTime || post.publishedTime,
      authors: [post.author],
      section: post.section,
      tags: post.tags,
      url: `${SITE_CONFIG.url}${post.canonical}`,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  };
}

// ============================================================================
// Data Retrieval Functions
// ============================================================================

/**
 * Get all blog post slugs for sitemap/static path generation
 *
 * @returns Array of all blog post slugs
 *
 * @example
 * ```ts
 * // For generateStaticParams
 * export function generateStaticParams() {
 *   return getAllBlogSlugs().map(slug => ({ slug }));
 * }
 * ```
 */
export function getAllBlogSlugs(): string[] {
  return Object.keys(BLOG_POSTS);
}

/**
 * Get all blog posts sorted by publication date (newest first)
 *
 * @returns Array of blog post metadata sorted by date
 */
export function getAllBlogPosts(): BlogPostMeta[] {
  return Object.values(BLOG_POSTS).sort(
    (a, b) => new Date(b.publishedTime).getTime() - new Date(a.publishedTime).getTime()
  );
}

/**
 * Get blog posts by category
 *
 * @param category - Category to filter by
 * @returns Array of blog posts in the specified category
 */
export function getPostsByCategory(category: string): BlogPostMeta[] {
  return getAllBlogPosts().filter((post) => post.category === category);
}

/**
 * Get blog posts by tag
 *
 * @param tag - Tag to filter by
 * @returns Array of blog posts with the specified tag
 */
export function getPostsByTag(tag: string): BlogPostMeta[] {
  return getAllBlogPosts().filter((post) => post.tags?.includes(tag));
}

// ============================================================================
// Related Content Functions
// ============================================================================

/**
 * Scoring algorithm for content relevance
 */
interface ScoredContent<T> {
  item: T;
  score: number;
}

/**
 * Calculate relevance score between two blog posts
 *
 * @param current - Current blog post
 * @param candidate - Candidate related post
 * @returns Relevance score (higher = more related)
 */
function calculatePostRelevance(current: BlogPostMeta, candidate: BlogPostMeta): number {
  let score = 0;

  // Same category is highly relevant
  if (candidate.category === current.category) {
    score += 10;
  }

  // Count matching tags
  if (current.tags && candidate.tags) {
    const matchingTags = candidate.tags.filter((tag) => current.tags?.includes(tag));
    score += matchingTags.length * 5;
  }

  // Keywords overlap (bonus points)
  const currentKeywords = new Set(current.keywords.map((k) => k.toLowerCase()));
  const matchingKeywords = candidate.keywords.filter((k) => currentKeywords.has(k.toLowerCase()));
  score += matchingKeywords.length * 2;

  return score;
}

/**
 * Get related blog posts based on tags, category, and keywords
 *
 * Uses scoring algorithm:
 * - Same category: +10 points
 * - Matching tag: +5 points per tag
 * - Matching keyword: +2 points per keyword
 *
 * @param currentSlug - Current blog post slug
 * @param limit - Maximum number of related posts to return (default: 3)
 * @returns Array of related blog posts sorted by relevance
 *
 * @example
 * ```ts
 * const relatedPosts = getRelatedPosts('solid-principles', 3);
 * ```
 */
export function getRelatedPosts(currentSlug: string, limit = 3): BlogPostMeta[] {
  if (!isValidBlogSlug(currentSlug)) {
    console.warn(`Invalid blog slug for related posts: ${currentSlug}`);
    return [];
  }

  const current = BLOG_POSTS[currentSlug]!;
  const allPosts = Object.values(BLOG_POSTS).filter((post) => post.slug !== currentSlug);

  // Score each post by relevance
  const scored: ScoredContent<BlogPostMeta>[] = allPosts.map((post) => ({
    item: post,
    score: calculatePostRelevance(current, post),
  }));

  // Sort by score (descending) and return top N
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.item);
}

// ============================================================================
// Validation Functions
// ============================================================================

/**
 * Validate all SEO data for consistency
 * Useful for build-time validation
 *
 * @returns Validation result with any errors found
 */
export function validateSEOData(): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Validate blog posts
  Object.entries(BLOG_POSTS).forEach(([key, post]) => {
    if (post.slug !== key) {
      errors.push(`Blog post key mismatch: "${key}" !== "${post.slug}"`);
    }
    if (post.description.length > 160) {
      errors.push(`Blog post "${key}" description too long: ${post.description.length} chars`);
    }
    if (!post.publishedTime) {
      errors.push(`Blog post "${key}" missing publishedTime`);
    }
  });

  // Validate pages
  Object.entries(PAGES).forEach(([key, page]) => {
    if (page.description.length > 160) {
      errors.push(`Page "${key}" description too long: ${page.description.length} chars`);
    }
    if (!page.canonical.startsWith('/')) {
      errors.push(`Page "${key}" canonical must start with /: "${page.canonical}"`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
  };
}

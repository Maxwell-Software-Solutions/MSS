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

/** Absolute URL of a site path: "/" gives "https://www.maxwellsoftwaresolutions.com/" */
const absolute = (path: string): string => `${SITE_CONFIG.url}${path}`;

/** The site's share image, absolute. A page's own openGraph replaces the layout's, so every page names it. */
export const SITE_OG_IMAGE = {
  url: absolute('/opengraph-image'),
  width: 1200,
  height: 630,
  alt: `${SITE_CONFIG.name}: ${SITE_CONFIG.title}`,
  type: 'image/png',
};

/** English and Lithuanian URLs of a page with a Lithuanian version (the same path with ?lang=lt) */
export function languageAlternates(canonical: string): { en: string; lt: string; 'x-default': string } {
  const en = absolute(canonical);
  return { en, lt: absolute(`${canonical}?lang=lt`), 'x-default': en };
}

/**
 * Generate Next.js Metadata object from page key
 *
 * Every URL is absolute and `metadataBase` is null: Next writes a URL resolved against metadataBase as the bare origin
 * when its path is "/", which would drop "?lang=lt" from the Lithuanian home
 * (next/dist/lib/metadata/resolvers/resolve-url.js). Without a base, absolute URLs are written exactly as given.
 *
 * @param pageKey - Key from PAGES registry
 * @param lang - Page language; 'lt' gives the Lithuanian version of a page that has one, else the English metadata
 * @returns Next.js Metadata object
 * @throws {SEODataNotFoundError} If page key doesn't exist
 *
 * @example
 * ```ts
 * // In page.tsx
 * export async function generateMetadata({ params }) {
 *   return genMeta('about', (await params).lang);
 * }
 * ```
 */
export function generateMetadata(pageKey: string, lang?: string): Metadata {
  if (!isValidPageKey(pageKey)) {
    throw new SEODataNotFoundError('page', pageKey);
  }

  const page = PAGES[pageKey]!;
  // Pages under /lt/ exist in Lithuanian only: whole title, Lithuanian locale, hreflang to themselves
  const ltOnly = page.canonical.startsWith('/lt/');
  const bilingual = !!page.lt;
  const isLt = (lang === 'lt' && bilingual) || ltOnly;
  const { title, description } = lang === 'lt' && page.lt ? page.lt : page;
  const languages = bilingual
    ? languageAlternates(page.canonical)
    : ltOnly
      ? { lt: absolute(page.canonical), 'x-default': absolute(page.canonical) }
      : undefined;
  const url = lang === 'lt' && bilingual ? languageAlternates(page.canonical).lt : absolute(page.canonical);
  const locale = isLt ? SITE_CONFIG.alternateLocale : SITE_CONFIG.locale;

  return {
    metadataBase: null,
    title: ltOnly ? { absolute: title } : title,
    description,
    keywords: page.keywords,
    alternates: {
      canonical: url,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      title,
      description,
      type: page.ogType ?? 'website',
      url,
      siteName: SITE_CONFIG.name,
      locale,
      // Only pages that exist in both languages name the other locale
      ...(bilingual ? { alternateLocale: [isLt ? SITE_CONFIG.locale : SITE_CONFIG.alternateLocale] } : {}),
      images: [SITE_OG_IMAGE],
      ...(page.publishedTime ? { publishedTime: page.publishedTime } : {}),
      modifiedTime: page.modifiedTime,
    },
    twitter: {
      card: 'summary_large_image',
      site: SITE_CONFIG.social.twitter,
      title,
      description,
      images: [SITE_OG_IMAGE.url],
    },
  };
}

/**
 * Generate blog post metadata with article-specific fields
 *
 * `<title>` is the short `seoTitle` (the root template adds " | Maxwell"); og:title is the visible H1. The share image
 * is the post's own (`/blog/<slug>/opengraph-image/og`). Absolute URLs and no metadataBase, as in generateMetadata.
 *
 * @param slug - Blog post slug
 * @returns Next.js Metadata object
 * @throws {SEODataNotFoundError} If blog post doesn't exist
 *
 * @example
 * ```ts
 * // In blog/solid-principles/page.tsx
 * export const metadata = generateBlogMetadata('solid-principles');
 * ```
 */
export function generateBlogMetadata(slug: string): Metadata {
  if (!isValidBlogSlug(slug)) {
    throw new SEODataNotFoundError('blog', slug);
  }

  const post = BLOG_POSTS[slug]!;
  const url = absolute(post.canonical);
  const image = {
    url: absolute(`/blog/${slug}/opengraph-image/og`),
    width: 1200,
    height: 630,
    alt: post.title,
    type: 'image/png',
  };

  return {
    metadataBase: null,
    title: post.seoTitle ?? post.title,
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: post.author, url: absolute('/about') }],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      url,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      publishedTime: post.publishedTime,
      modifiedTime: post.modifiedTime,
      authors: [post.author],
      ...(post.section ? { section: post.section } : {}),
      ...(post.tags ? { tags: post.tags } : {}),
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      site: SITE_CONFIG.social.twitter,
      title: post.title,
      description: post.description,
      images: [image.url],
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

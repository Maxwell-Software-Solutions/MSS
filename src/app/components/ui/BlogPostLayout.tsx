import type { ReactElement, ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';

/** The company, author of every post written before the founders signed their own */
export const DEFAULT_POST_AUTHOR = 'Maxwell Software Solutions';

/** The day of an ISO date or date-time ("2024-12-19T00:00:00.000Z" gives "2024-12-19") */
export function isoDate(value: string): string {
  return value.slice(0, 10);
}

/**
 * A post date as readers see it: "December 19, 2024" in English, "2024 m. gruodžio 19 d." in Lithuanian.
 * Read as a UTC day, so the server and every visitor's browser print the same day.
 */
export function formatPostDate(value: string, lang: 'en' | 'lt' = 'en'): string {
  return new Intl.DateTimeFormat(lang === 'lt' ? 'lt-LT' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate(value)}T00:00:00Z`));
}

interface ArticleHeaderProps {
  title: string;
  /** ISO date of first publication (the registry's `publishedTime`) */
  published: string;
  /** ISO date of the last content change (the registry's `modifiedTime`); shown when it differs from `published` */
  updated?: string | undefined;
  /** Byline, linked to the About page */
  author?: string | undefined;
  readTime: string;
  category: string;
}

/** Post header: back link, title, then byline, published and updated dates, reading time and category. */
export function ArticleHeader({
  title,
  published,
  updated,
  author = DEFAULT_POST_AUTHOR,
  readTime,
  category,
}: ArticleHeaderProps): ReactElement {
  const publishedDay = isoDate(published);
  const updatedDay = updated && isoDate(updated) !== publishedDay ? isoDate(updated) : undefined;
  return (
    <header className="article-head">
      <nav>
        <Link href="/blog" className="article-back">
          ← Back to Insights
        </Link>
      </nav>
      <h1>{title}</h1>
      <div className="article-meta">
        <span>
          By <Link href="/about">{author}</Link>
        </span>
        <span aria-hidden="true">•</span>
        <span>
          Published <time dateTime={publishedDay}>{formatPostDate(publishedDay)}</time>
        </span>
        {updatedDay && (
          <>
            <span aria-hidden="true">•</span>
            <span>
              Updated <time dateTime={updatedDay}>{formatPostDate(updatedDay)}</time>
            </span>
          </>
        )}
        <span aria-hidden="true">•</span>
        <span>{readTime}</span>
        <span aria-hidden="true">•</span>
        <span>{category}</span>
      </div>
    </header>
  );
}

interface BlogPostLayoutProps extends ArticleHeaderProps {
  heroImage: string;
  heroAlt: string;
  children: ReactNode;
}

/**
 * Article page: header with byline and dates, the hero art (loaded first), then the reading column.
 * The posts are English only; lang="en" keeps them English for screen readers and translators when a visitor with the
 * Lithuanian cookie gets them inside the Lithuanian menu and footer (<html lang="lt">).
 */
export function BlogPostLayout({ heroImage, heroAlt, children, ...header }: BlogPostLayoutProps): ReactElement {
  return (
    <article className="article" lang="en">
      <ArticleHeader {...header} />

      <div className="art article-art">
        <Image src={heroImage} alt={heroAlt} fill className="object-cover" priority fetchPriority="high" />
      </div>

      <div className="prose-flow">{children}</div>
    </article>
  );
}

export default BlogPostLayout;

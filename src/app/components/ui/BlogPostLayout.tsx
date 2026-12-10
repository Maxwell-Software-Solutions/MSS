import type { ReactElement, ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { localizedHref } from '@/lib/localize';

/** The company, author of every post written before the founders signed their own */
export const DEFAULT_POST_AUTHOR = 'Maxwell Software Solutions';

/** Language of a post version. The older posts exist in English only; the AI posts in English and Lithuanian. */
export type PostLanguage = 'en' | 'lt';

/** The header's fixed words, per post language */
const HEADER_TEXT: Record<PostLanguage, { back: string; by: string; published: string; updated: string }> = {
  en: { back: '← Back to Insights', by: 'By', published: 'Published', updated: 'Updated' },
  lt: { back: '← Atgal į tinklaraštį', by: 'Autorius:', published: 'Paskelbta', updated: 'Atnaujinta' },
};

/** The day of an ISO date or date-time ("2024-12-19T00:00:00.000Z" gives "2024-12-19") */
export function isoDate(value: string): string {
  return value.slice(0, 10);
}

/**
 * A post date as readers see it: "December 19, 2024" in English, "2024 m. gruodžio 19 d." in Lithuanian.
 * Read as a UTC day, so the server and every visitor's browser print the same day.
 */
export function formatPostDate(value: string, lang: PostLanguage = 'en'): string {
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
  /** Byline, linked to `authorHref` */
  author?: string | undefined;
  /** Where the byline leads: the About page, or a founder's card on it ("/about#mantas-maxwell-brasiunas") */
  authorHref?: string | undefined;
  readTime: string;
  category: string;
  /** Language of this version of the post: header words, date format and the language of its links */
  lang?: PostLanguage | undefined;
}

/**
 * Post header: back link, title, then byline, published and updated dates, reading time and category. In Lithuanian
 * the links lead to the Lithuanian blog and About page (`?lang=lt`), so readers stay in their language.
 */
export function ArticleHeader({
  title,
  published,
  updated,
  author = DEFAULT_POST_AUTHOR,
  authorHref = '/about',
  readTime,
  category,
  lang = 'en',
}: ArticleHeaderProps): ReactElement {
  const text = HEADER_TEXT[lang];
  const publishedDay = isoDate(published);
  const updatedDay = updated && isoDate(updated) !== publishedDay ? isoDate(updated) : undefined;
  return (
    <header className="article-head">
      <nav>
        <Link href={localizedHref('/blog', lang)} className="article-back">
          {text.back}
        </Link>
      </nav>
      <h1>{title}</h1>
      <div className="article-meta">
        <span>
          {text.by} <Link href={localizedHref(authorHref, lang)}>{author}</Link>
        </span>
        <span aria-hidden="true">•</span>
        <span>
          {text.published} <time dateTime={publishedDay}>{formatPostDate(publishedDay, lang)}</time>
        </span>
        {updatedDay && (
          <>
            <span aria-hidden="true">•</span>
            <span>
              {text.updated} <time dateTime={updatedDay}>{formatPostDate(updatedDay, lang)}</time>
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
 * The article carries its own language (`lang`, English unless given): an English-only post keeps lang="en" when a
 * visitor with the Lithuanian cookie gets it inside the Lithuanian menu and footer (<html lang="lt">), so screen
 * readers and translators read it as English; a Lithuanian version says lang="lt".
 */
export function BlogPostLayout({ heroImage, heroAlt, children, ...header }: BlogPostLayoutProps): ReactElement {
  return (
    <article className="article" lang={header.lang ?? 'en'}>
      <ArticleHeader {...header} />

      <div className="art article-art">
        <Image src={heroImage} alt={heroAlt} fill className="object-cover" priority fetchPriority="high" />
      </div>

      <div className="prose-flow">{children}</div>
    </article>
  );
}

export default BlogPostLayout;

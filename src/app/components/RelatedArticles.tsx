import type { ReactElement } from 'react';
import Link from '@/app/components/IntentLink';
import { getRelatedPosts } from '@/lib/seo/utils';
import { AI_BLOG_POSTS, AI_POST_SLUGS, isAiPostSlug, type AiPostSlug } from '@/lib/seo/blog-ai-posts';
import { localizedHref } from '@/lib/localize';

type Lang = 'en' | 'lt';

const HEADING: Record<Lang, string> = { en: 'Related Reading', lt: 'Susiję straipsniai' };

interface RelatedLink {
  slug: string;
  href: string;
  title: string;
}

/**
 * The AI posts closest to an AI post, in both languages: same category first, then shared tags (the English
 * category and tags rank, so both versions list the same posts in the same order).
 */
function relatedAiPosts(currentSlug: AiPostSlug, limit: number): AiPostSlug[] {
  const current = AI_BLOG_POSTS[currentSlug];
  const score = (slug: AiPostSlug): number => {
    const post = AI_BLOG_POSTS[slug];
    const sharedTags = post.tags.filter((tag) => current.tags.includes(tag)).length;
    return (post.category === current.category ? 10 : 0) + sharedTags * 5;
  };
  return AI_POST_SLUGS.filter((slug) => slug !== currentSlug)
    .map((slug, order) => ({ slug, order, score: score(slug) }))
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, limit)
    .map(({ slug }) => slug);
}

function relatedLinks(currentSlug: string, limit: number, lang: Lang): RelatedLink[] {
  if (isAiPostSlug(currentSlug)) {
    return relatedAiPosts(currentSlug, limit).map((slug) => {
      const post = AI_BLOG_POSTS[slug];
      return { slug, href: localizedHref(post.canonical, lang), title: lang === 'lt' ? post.lt.title : post.title };
    });
  }
  return getRelatedPosts(currentSlug, limit).map((post) => ({ slug: post.slug, href: post.canonical, title: post.title }));
}

interface RelatedArticlesProps {
  currentSlug: string;
  limit?: number;
  /** Language of the post version; a Lithuanian AI post lists the Lithuanian versions of its related posts */
  lang?: Lang;
}

/**
 * Links to the closest other posts, last thing in a post (same look as the contents list at the top).
 *
 * An AI post lists other AI posts (they exist in both languages, so a Lithuanian reader stays in Lithuanian); the
 * older posts come from the central registry ranked by `getRelatedPosts`: same category, shared tags, shared
 * keywords. Only titles are shown, so nothing here can disagree with what the linked post says about itself.
 *
 * @param currentSlug - The current blog post slug
 * @param limit - Maximum number of related posts to display (default: 3)
 * @param lang - Language of the post version (default: English)
 *
 * @example
 * ```tsx
 * <RelatedArticles currentSlug="solid-principles" limit={3} />
 * ```
 */
export default function RelatedArticles({ currentSlug, limit = 3, lang = 'en' }: RelatedArticlesProps): ReactElement | null {
  const links = relatedLinks(currentSlug, limit, lang);

  if (links.length === 0) return null;

  return (
    <section className="toc related-reading" aria-labelledby="related-articles-heading">
      <h2 id="related-articles-heading">{HEADING[lang]}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.slug}>
            <Link href={link.href}>
              <span>
                <span aria-hidden="true">• </span>
                {link.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

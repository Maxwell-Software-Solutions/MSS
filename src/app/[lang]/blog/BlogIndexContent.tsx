import type { ReactElement } from 'react';
import Link from '@/app/components/IntentLink';
import { LineIcon } from '@/app/components/ui/LineIcon';
import { ArtImage, formatPostDate, isoDate } from '@/app/components/ui/BlogPostLayout';
import { AI_BLOG_POSTS, AI_POST_SLUGS } from '@/lib/seo/blog-ai-posts';
import { BLOG_POSTS } from '@/lib/seo/data';
import { localizedHref } from '@/lib/localize';
import { AI_POST_ART } from './ai-posts';

type Lang = 'en' | 'lt';

interface OlderCard {
  /** Key of BLOG_POSTS: link, publication date */
  slug: string;
  /** Translation keys blog.<key>.duration, .category, .title, .excerpt */
  key: string;
  imageSrc: string;
  imageAlt: Record<Lang, string>;
}

/** The older posts (English only), newest first. On /blog?lang=lt their cards are in Lithuanian. */
const olderCards: OlderCard[] = [
  {
    slug: 'code-health-audit-business-impact',
    key: 'codeHealth',
    imageSrc: '/images/blog/card-code-health.svg',
    imageAlt: {
      en: 'Abstract heartbeat pulse over circuit board pattern representing code health',
      lt: 'Abstrakti pulso kreivė virš spausdintinės plokštės rašto, simbolizuojanti kodo sveikatą',
    },
  },
  {
    slug: 'what-to-expect-2-week-sprint',
    key: 'sprint',
    imageSrc: '/images/blog/card-sprint.svg',
    imageAlt: {
      en: 'Abstract kanban board with growing velocity bars representing a sprint',
      lt: 'Abstrakti kanban lenta su augančiais spartos stulpeliais, simbolizuojanti sprintą',
    },
  },
  {
    slug: 'solid-principles',
    key: 'solid',
    imageSrc: '/images/blog/card-solid.svg',
    imageAlt: {
      en: 'Abstract coloured vertical blocks representing the five SOLID principles',
      lt: 'Abstraktūs spalvoti vertikalūs blokai, simbolizuojantys penkis SOLID principus',
    },
  },
  {
    slug: 'test-driven-development',
    key: 'tdd',
    imageSrc: '/images/blog/card-tdd.svg',
    imageAlt: {
      en: 'Abstract red green and blue circles representing the TDD cycle',
      lt: 'Abstraktūs raudoni, žali ir mėlyni apskritimai, simbolizuojantys TDD ciklą',
    },
  },
  {
    slug: 'refactoring-legacy-code',
    key: 'refactoring',
    imageSrc: '/images/blog/card-refactoring.svg',
    imageAlt: {
      en: 'Abstract before and after code blocks showing transformation',
      lt: 'Abstraktūs kodo blokai prieš pertvarkymą ir po jo',
    },
  },
  {
    slug: 'api-design-best-practices',
    key: 'api',
    imageSrc: '/images/blog/card-api-design.svg',
    imageAlt: {
      en: 'Abstract network of connected endpoint nodes representing API design',
      lt: 'Abstraktus sujungtų API galinių taškų tinklas, simbolizuojantis API projektavimą',
    },
  },
  {
    slug: 'microservices-architecture',
    key: 'microservices',
    imageSrc: '/images/blog/card-microservices.svg',
    imageAlt: {
      en: 'Abstract hexagonal honeycomb grid representing microservices',
      lt: 'Abstraktus šešiakampių korio tinklelis, simbolizuojantis mikroservisus',
    },
  },
  {
    slug: 'ci-cd-pipelines',
    key: 'cicd',
    imageSrc: '/images/blog/card-cicd.svg',
    imageAlt: {
      en: 'Abstract pipeline flow with coloured stage nodes representing CI/CD',
      lt: 'Abstraktus vamzdyno srautas su spalvotais etapų mazgais, simbolizuojantis CI/CD',
    },
  },
];

/** One card as shown, in the page language */
interface Card {
  slug: string;
  href: string;
  /** Set on a Lithuanian page when the card opens an English-only post; the card then says "(anglų k.)" */
  hrefLang?: 'en';
  published: string;
  readTime: string;
  category: string;
  title: string;
  excerpt: string;
  imageSrc: string;
  imageAlt: string;
}

/**
 * Every card, newest first: the AI posts (both languages; on /blog?lang=lt their Lithuanian text, linking their
 * Lithuanian versions), then the older English-only posts (Lithuanian card text from the dictionary on /blog?lang=lt).
 */
function cardsFor(lang: Lang, t: (key: string) => string): Card[] {
  const aiCards = AI_POST_SLUGS.map((slug): Card => {
    const post = AI_BLOG_POSTS[slug];
    const version = lang === 'lt' ? post.lt : post;
    const href = localizedHref(post.canonical, lang);
    return {
      slug,
      href,
      // Until the post's Lithuanian version is routed, a Lithuanian card would open the English one: say so
      ...(lang === 'lt' && !href.includes('lang=lt') ? { hrefLang: 'en' as const } : {}),
      published: post.publishedTime,
      readTime: version.readTime,
      category: version.category,
      title: version.title,
      excerpt: version.excerpt,
      imageSrc: AI_POST_ART[slug].src,
      imageAlt: AI_POST_ART[slug].alt[lang],
    };
  });
  const older = olderCards.flatMap((card): Card[] => {
    const post = BLOG_POSTS[card.slug];
    if (!post) return [];
    return [
      {
        slug: card.slug,
        href: post.canonical,
        ...(lang === 'lt' ? { hrefLang: 'en' as const } : {}),
        published: post.publishedTime,
        readTime: `${Number.parseInt(post.readTime, 10)} ${t('blog.minRead')}`,
        category: t(`blog.${card.key}.category`),
        title: t(`blog.${card.key}.title`),
        excerpt: t(`blog.${card.key}.excerpt`),
        imageSrc: card.imageSrc,
        imageAlt: card.imageAlt[lang],
      },
    ];
  });
  // Stable sort: the AI posts share a day and keep their order; ties keep the AI posts first
  return [...aiCards, ...older].sort((a, b) => Date.parse(isoDate(b.published)) - Date.parse(isoDate(a.published)));
}

const eyebrow: Record<Lang, string> = { en: 'Blog', lt: 'Tinklaraštis' };

/** The line under the lead that points to the AI glossary, in the page language */
const glossaryNote: Record<Lang, { before: string; link: string; after: string }> = {
  en: {
    before: 'Not sure what a term means? Our ',
    link: 'AI glossary',
    after: ' gives plain definitions of the AI terms business owners meet, from AI agents to the EU AI Act.',
  },
  lt: {
    before: 'Nesate tikri, ką reiškia terminas? Mūsų ',
    link: 'DI terminų žodyne',
    after: ' paaiškiname DI terminus, su kuriais susiduria įmonių vadovai: nuo DI agentų iki ES DI akto.',
  },
};

interface BlogIndexContentProps {
  lang: Lang;
  /** The page language's dictionary (loadServerTranslations) */
  translations: Record<string, string>;
}

/**
 * The blog index, rendered on the server in the page language. Dates come from the registry (the sitemap and the posts
 * show the same day). The first card's art is the largest thing in the first screen, so it loads first.
 */
export default function BlogIndexContent({ lang, translations }: BlogIndexContentProps): ReactElement {
  const t = (key: string): string => translations[key] ?? key;

  return (
    <>
      <header className="wrap page-head">
        <div className="eyebrow">{eyebrow[lang]}</div>
        <h1>{t('blog.title')}</h1>
        <p className="lead">{t('blog.subtitle')}</p>
        <p>
          {glossaryNote[lang].before}
          <Link href={localizedHref('/ai-glossary', lang)} className="link">
            {glossaryNote[lang].link}
          </Link>
          {glossaryNote[lang].after}
        </p>
      </header>

      <div className="section">
        <div className="wrap post-list">
          {cardsFor(lang, t).map((card, index) => (
            <article key={card.slug}>
              <Link href={card.href} className="post" hrefLang={card.hrefLang}>
                <div className="post-text">
                  <div className="work-meta">
                    <time dateTime={isoDate(card.published)}>{formatPostDate(card.published, lang)}</time>
                    <span aria-hidden="true">•</span>
                    <span>{card.readTime}</span>
                    <span aria-hidden="true">•</span>
                    <span>{card.category}</span>
                  </div>
                  <h2>{card.title}</h2>
                  <p>{card.excerpt}</p>
                  <div className="more">
                    {t('blog.readMore')}
                    {card.hrefLang && ' (anglų k.)'}
                    <LineIcon name="arrow" />
                  </div>
                </div>
                <div className="art">
                  <ArtImage src={card.imageSrc} alt={card.imageAlt} priority={index === 0} />
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}

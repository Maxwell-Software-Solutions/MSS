import type { ReactElement } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { LineIcon } from '@/app/components/ui';
import { formatPostDate, isoDate } from '@/app/components/ui/BlogPostLayout';
import { BLOG_POSTS } from '@/lib/seo/data';

type Lang = 'en' | 'lt';

interface BlogCard {
  /** Key of BLOG_POSTS: link, publication date */
  slug: string;
  /** Translation keys blog.<key>.duration, .category, .title, .excerpt */
  key: string;
  imageSrc: string;
  imageAlt: Record<Lang, string>;
}

/** The posts, newest first. The posts themselves are in English; on /blog?lang=lt the cards are in Lithuanian. */
const cards: BlogCard[] = [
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

const eyebrow: Record<Lang, string> = { en: 'Engineering Insights', lt: 'Tinklaraštis' };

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
      </header>

      <div className="section">
        <div className="wrap post-list">
          {cards.map((card, index) => {
            const post = BLOG_POSTS[card.slug];
            if (!post) return null;
            return (
              <article key={card.slug}>
                <Link href={post.canonical} className="post" hrefLang={lang === 'lt' ? 'en' : undefined}>
                  <div className="post-text">
                    <div className="work-meta">
                      <time dateTime={isoDate(post.publishedTime)}>{formatPostDate(post.publishedTime, lang)}</time>
                      <span aria-hidden="true">•</span>
                      <span>
                        {t(`blog.${card.key}.duration`)} {t('blog.minRead')}
                      </span>
                      <span aria-hidden="true">•</span>
                      <span>{t(`blog.${card.key}.category`)}</span>
                    </div>
                    <h2>{t(`blog.${card.key}.title`)}</h2>
                    <p>{t(`blog.${card.key}.excerpt`)}</p>
                    <div className="more">
                      {t('blog.readMore')}
                      <LineIcon name="arrow" />
                    </div>
                  </div>
                  <div className="art">
                    {index === 0 ? (
                      <Image
                        src={card.imageSrc}
                        alt={card.imageAlt[lang]}
                        fill
                        className="object-cover"
                        priority
                        fetchPriority="high"
                      />
                    ) : (
                      <Image src={card.imageSrc} alt={card.imageAlt[lang]} fill className="object-cover" />
                    )}
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </>
  );
}

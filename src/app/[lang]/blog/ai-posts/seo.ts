import type { Metadata } from 'next';
import { AI_BLOG_POSTS, type AiPostSlug } from '@/lib/seo/blog-ai-posts';
import { SITE_CONFIG } from '@/lib/seo/data';
import {
  generateBlogPostingSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateWebPageSchema,
  personId,
  type JsonLdNode,
} from '@/lib/seo/structured-data';
import { languageAlternates } from '@/lib/seo/utils';
import { AI_POST_ART, AI_POST_CONTENT } from '.';
import { adoptionDataSchemas } from './adoption-data';
import { inlineText, type FaqItem, type PostLang } from './types';

/** Open Graph locale of each version */
const LOCALE: Record<PostLang, string> = { en: SITE_CONFIG.locale, lt: SITE_CONFIG.alternateLocale };

/** Absolute address of a version: /blog/<slug> in English, /blog/<slug>?lang=lt in Lithuanian */
export function aiPostUrl(slug: AiPostSlug, lang: PostLang): string {
  return languageAlternates(AI_BLOG_POSTS[slug].canonical)[lang];
}

/** The version's share image: the post's own (src/app/[lang]/blog/[slug]/opengraph-image.tsx), in its language */
export function aiPostImageUrl(slug: AiPostSlug, lang: PostLang): string {
  return `${SITE_CONFIG.url}/blog/${slug}/opengraph-image/${lang === 'lt' ? 'og-lt' : 'og'}`;
}

/** The registry fields of one version (the Lithuanian ones mirror the English ones) */
function version(slug: AiPostSlug, lang: PostLang): {
  title: string;
  seoTitle: string;
  description: string;
  keywords: string[];
  category: string;
  tags: string[];
} {
  const post = AI_BLOG_POSTS[slug];
  return lang === 'lt' ? post.lt : post;
}

/**
 * Metadata of an AI post version. Both versions name each other (hreflang en, lt and x-default) and are their own
 * canonical; <title> is the short `seoTitle` (the root template adds " | Maxwell"), og:title the visible H1. Absolute
 * URLs and no metadataBase, as in the registry's generateMetadata.
 */
export function aiPostMetadata(slug: AiPostSlug, lang: PostLang): Metadata {
  const post = AI_BLOG_POSTS[slug];
  const { title, seoTitle, description, keywords, category, tags } = version(slug, lang);
  const url = aiPostUrl(slug, lang);
  const image = { url: aiPostImageUrl(slug, lang), width: 1200, height: 630, alt: title, type: 'image/png' };

  return {
    metadataBase: null,
    title: seoTitle,
    description,
    keywords,
    authors: [{ name: post.author, url: personId(post.author) }],
    alternates: {
      canonical: url,
      languages: languageAlternates(post.canonical),
    },
    openGraph: {
      title,
      description,
      type: 'article',
      url,
      siteName: SITE_CONFIG.name,
      locale: LOCALE[lang],
      alternateLocale: [LOCALE[lang === 'lt' ? 'en' : 'lt']],
      publishedTime: post.publishedTime,
      modifiedTime: post.modifiedTime,
      authors: [post.author],
      section: category,
      tags,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      site: SITE_CONFIG.social.twitter,
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

/**
 * What a post is about, for its BlogPosting node: the AI Act post names the two laws it explains and cites its sources;
 * the tool choice post names the four products it compares (names only: no Review or rating, the post ranks nothing).
 */
function subject(slug: AiPostSlug, lang: PostLang): Record<string, unknown> {
  if (slug === 'ai-act-for-companies') {
    return {
      about: [
        {
          '@type': 'Legislation',
          name:
            lang === 'lt'
              ? 'Reglamentas (ES) 2024/1689 (Dirbtinio intelekto aktas)'
              : 'Regulation (EU) 2024/1689 (Artificial Intelligence Act)',
          legislationIdentifier: '32024R1689',
          legislationJurisdiction: 'EU',
          sameAs: 'http://data.europa.eu/eli/reg/2024/1689/oj',
        },
        {
          '@type': 'Legislation',
          name: 'Įstatymas dėl Europos Sąjungos Dirbtinio intelekto akto įgyvendinimo',
          legislationIdentifier: 'XV-1250',
          legislationDate: '2026-11-05',
          legislationJurisdiction: 'LT',
          sameAs: 'https://data.e-tar.lt/eli/valst/ist/tar/2026/18063/op',
        },
      ],
      citation: AI_POST_CONTENT[slug][lang].sources.items.map(({ title, url }) => ({ '@type': 'CreativeWork', name: title, url })),
    };
  }
  if (slug === 'choosing-ai-tools-for-business') {
    return { mentions: ['ChatGPT', 'Claude', 'Microsoft Copilot', 'Gemini'].map((name) => ({ '@type': 'Thing', name })) };
  }
  return {};
}

/**
 * JSON-LD of an AI post version: BreadcrumbList (Lithuanian names and addresses on the Lithuanian version), the
 * WebPage (as on the site's other bilingual pages: its language, breadcrumb, main picture and the other language
 * version), BlogPosting with the Person author and the version's language as the page's main entity, and FAQPage from
 * the FAQ items the page shows. The data post adds its chart (ImageObject) and its data file (Dataset); the AI Act and
 * tool choice posts say in BlogPosting what they are about.
 *
 * BlogPosting comes from the registry's generator; the Lithuanian version swaps in its own address, headline,
 * description, section, keywords and language. Both nodes name the post's hero art as their picture, not the share image:
 * Google advises against pictures with text in them there, and the share image shows the title.
 */
export function aiPostSchemas(slug: AiPostSlug, lang: PostLang, faq: readonly FaqItem[]): JsonLdNode[] {
  const post = AI_BLOG_POSTS[slug];
  const { title, seoTitle, description, category, tags } = version(slug, lang);
  const url = aiPostUrl(slug, lang);
  const path = lang === 'lt' ? `${post.canonical}?lang=lt` : post.canonical;

  const breadcrumb = generateBreadcrumbSchema(
    lang === 'lt'
      ? [
          { name: 'Pradžia', url: '/?lang=lt' },
          { name: 'Tinklaraštis', url: '/blog?lang=lt' },
          { name: title, url: path },
        ]
      : [
          { name: 'Home', url: '/' },
          { name: 'Blog', url: '/blog' },
          { name: title, url: path },
        ]
  );

  const art = { url: `${SITE_CONFIG.url}${AI_POST_ART[slug].src}`, width: 1200, height: 630 };

  // The posts are not in PAGES, so the generator finds no registry entry: date and translation link are set here
  const webPage: JsonLdNode = {
    ...generateWebPageSchema({
      path,
      name: `${seoTitle} | Maxwell`,
      description,
      lang,
      dateModified: post.modifiedTime,
      mainEntity: `${url}#article`,
      image: art,
    }),
    ...(lang === 'lt'
      ? { translationOfWork: { '@id': `${aiPostUrl(slug, 'en')}#webpage` } }
      : { workTranslation: { '@id': `${aiPostUrl(slug, 'lt')}#webpage` } }),
  };

  const posting: JsonLdNode = {
    ...generateBlogPostingSchema(slug),
    '@id': `${url}#article`,
    url,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    inLanguage: lang,
    headline: title,
    description,
    articleSection: category,
    keywords: tags,
    image: { '@type': 'ImageObject', ...art },
    ...subject(slug, lang),
  };

  const faqPage = generateFAQSchema(
    faq.map((item) => ({ question: item.question, answer: inlineText(item.answer) })),
    { id: `${url}#faq`, lang }
  );

  const data = slug === 'ai-adoption-lithuania' ? adoptionDataSchemas(lang, url, aiPostUrl(slug, 'en')) : [];

  return [breadcrumb, webPage, posting, faqPage, ...data];
}

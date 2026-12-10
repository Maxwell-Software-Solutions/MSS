import type { ReactElement, ReactNode } from 'react';
import LocalLink from '@/app/components/LocalLink';
import RelatedArticles from '@/app/components/RelatedArticles';
import StructuredData from '@/app/components/StructuredData';
import { BlogPostLayout } from '@/app/components/ui/BlogPostLayout';
import { TableOfContents } from '@/app/components/ui/TableOfContents';
import { AI_BLOG_POSTS, type AiPostSlug } from '@/lib/seo/blog-ai-posts';
import { founderAnchor } from '@/lib/seo/structured-data';
import { AI_POST_ART, AI_POST_CONTENT } from '.';
import { aiPostSchemas } from './seo';
import type { Block, Inline, PostLang } from './types';

/** Fixed words around the post text, per language */
const TEXT: Record<PostLang, { contents: string; newTab: string }> = {
  en: { contents: 'Table of Contents', newTab: '(opens in a new tab)' },
  lt: { contents: 'Turinys', newTab: '(atsidaro naujame skirtuke)' },
};

/** A link to another site, opened in a new tab and announced as such */
function OutsideLink({ href, lang, children }: { href: string; lang: PostLang; children: ReactNode }): ReactElement {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> {TEXT[lang].newTab}</span>
    </a>
  );
}

/** Inline runs to React: internal links go through LocalLink, so the Lithuanian version links Lithuanian pages */
function renderInline(runs: readonly Inline[], lang: PostLang): ReactNode[] {
  return runs.map((run, index) => {
    if (typeof run === 'string') return run;
    if ('strong' in run) return <strong key={index}>{run.strong}</strong>;
    if ('em' in run) return <em key={index}>{run.em}</em>;
    return run.href.startsWith('/') ? (
      <LocalLink key={index} href={run.href}>
        {run.link}
      </LocalLink>
    ) : (
      <OutsideLink key={index} href={run.href} lang={lang}>
        {run.link}
      </OutsideLink>
    );
  });
}

function renderBlock(block: Block, index: number, lang: PostLang): ReactElement {
  switch (block.type) {
    case 'h2':
      return (
        <h2 key={index} id={block.id}>
          {block.text}
        </h2>
      );
    case 'h3':
      return (
        <h3 key={index} id={block.id}>
          {block.text}
        </h3>
      );
    case 'p':
      return <p key={index}>{renderInline(block.content, lang)}</p>;
    case 'ul':
    case 'ol': {
      const List = block.type;
      return (
        <List key={index}>
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item, lang)}</li>
          ))}
        </List>
      );
    }
    case 'table':
      return (
        <div key={index} className="table-scroll my-6" tabIndex={0}>
          <table className="table">
            <thead>
              <tr>
                {block.head.map((cell, cellIndex) => (
                  <th key={cellIndex} scope="col">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

interface AiPostProps {
  slug: AiPostSlug;
  lang: PostLang;
}

/**
 * An AI post in one language, rendered on the server: H1, byline linked to the author's card on /about, published and
 * updated dates, the opening paragraphs, the "In short" points, contents, the body, the FAQ (also FAQPage JSON-LD from
 * the same items), the sources and related posts. JSON-LD: BreadcrumbList, BlogPosting (Person author), FAQPage.
 */
export default function AiPost({ slug, lang }: AiPostProps): ReactElement {
  const post = AI_BLOG_POSTS[slug];
  const meta = lang === 'lt' ? post.lt : post;
  const content = AI_POST_CONTENT[slug][lang];
  const art = AI_POST_ART[slug];
  const contents = [
    ...content.body.flatMap((block) => (block.type === 'h2' ? [{ href: `#${block.id}`, label: block.text }] : [])),
    { href: '#faq', label: content.faq.heading },
    { href: '#sources', label: content.sources.heading },
  ];

  return (
    <>
      <StructuredData schema={aiPostSchemas(slug, lang, content.faq.items)} />
      <BlogPostLayout
        title={content.title}
        published={post.publishedTime}
        updated={post.modifiedTime}
        author={post.author}
        authorHref={`/about#${founderAnchor(post.author)}`}
        readTime={meta.readTime}
        category={meta.category}
        lang={lang}
        heroImage={art.src}
        heroAlt={art.alt[lang]}
      >
        {content.intro.map((paragraph, index) => (
          <p key={index}>{renderInline(paragraph, lang)}</p>
        ))}

        <div className="note my-6">
          <p>
            <strong>{content.summary.label}</strong>
          </p>
          <ul>
            {content.summary.items.map((item, index) => (
              <li key={index}>{renderInline(item, lang)}</li>
            ))}
          </ul>
        </div>

        <TableOfContents items={contents} title={TEXT[lang].contents} />

        {content.body.map((block, index) => renderBlock(block, index, lang))}

        <h2 id="faq">{content.faq.heading}</h2>
        {content.faq.items.map((item) => (
          <div key={item.question} className="qa-item">
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}

        <h2 id="sources">{content.sources.heading}</h2>
        {content.sources.note && <p>{content.sources.note}</p>}
        <ul>
          {content.sources.items.map((source, index) => (
            <li key={index}>
              <OutsideLink href={source.url} lang={lang}>
                {source.title}
              </OutsideLink>
            </li>
          ))}
        </ul>

        <RelatedArticles currentSlug={slug} lang={lang} />
      </BlogPostLayout>
    </>
  );
}

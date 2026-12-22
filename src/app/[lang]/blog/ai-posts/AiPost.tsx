import { Fragment, type ReactElement, type ReactNode } from 'react';
import LocalLink from '@/app/components/LocalLink';
import RelatedArticles from '@/app/components/RelatedArticles';
import StructuredData from '@/app/components/StructuredData';
import { BlogPostLayout } from '@/app/components/ui/BlogPostLayout';
import { TableOfContents } from '@/app/components/ui/TableOfContents';
import { AI_BLOG_POSTS, type AiPostSlug } from '@/lib/seo/blog-ai-posts';
import { founderAnchor } from '@/lib/seo/structured-data';
import { AI_POST_ART, AI_POST_CONTENT } from '.';
import BarChart, { DataTable } from './BarChart';
import { aiPostSchemas } from './seo';
import type { Block, Inline, PostLang, SourceItem } from './types';

/** Fixed words around the post text, per language */
const TEXT: Record<PostLang, { contents: string; newTab: string; fullSize: string }> = {
  en: { contents: 'Table of Contents', newTab: '(opens in a new tab)', fullSize: '(opens the full-size image)' },
  lt: { contents: 'Turinys', newTab: '(atsidaro naujame skirtuke)', fullSize: '(atidaro viso dydžio paveikslėlį)' },
};

/** Lithuanian letters: words that have them are Lithuanian, whatever the English post cites */
const LT_LETTERS = /[ąčęėįšųūž]/i;
const LETTER = /[a-z0-9ąčęėįšųūž]/i;

/**
 * The start of a Lithuanian post's source line that the English post cites word for word for the same address: the
 * source's own English title (and publisher). Marked lang="en", so screen readers read it as English. Empty when the
 * two share nothing or the shared words are Lithuanian (a Lithuanian source cited under its own title in both).
 */
export function englishPart(citation: string, english: string | undefined): string {
  if (!english) return '';
  let n = 0;
  while (n < citation.length && n < english.length && citation[n] === english[n]) n += 1;
  let shared = citation.slice(0, n);
  // The two differ inside a word: keep whole words only
  if (n > 0 && n < citation.length && LETTER.test(citation[n]!) && LETTER.test(citation[n - 1]!)) {
    shared = shared.slice(0, Math.max(shared.lastIndexOf(' '), 0));
  }
  shared = shared.replace(/[\s,(]+$/, '');
  return LT_LETTERS.test(shared) ? '' : shared;
}

/** A link to another site, opened in a new tab and announced as such */
function OutsideLink({ href, lang, children }: { href: string; lang: PostLang; children: ReactNode }): ReactElement {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> {TEXT[lang].newTab}</span>
    </a>
  );
}

/**
 * Inline runs to React: internal links go through LocalLink, so the Lithuanian version links Lithuanian pages. A data
 * file (public/data) is a plain download link: it is not a page the router could open or prefetch.
 */
function renderInline(runs: readonly Inline[], lang: PostLang): ReactNode[] {
  return runs.map((run, index) => {
    if (typeof run === 'string') return run;
    if ('strong' in run) return <strong key={index}>{run.strong}</strong>;
    if ('em' in run) return <em key={index}>{run.em}</em>;
    if (run.href.startsWith('/data/')) {
      return (
        <a key={index} href={run.href} download>
          {run.link}
        </a>
      );
    }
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
            {block.caption && <caption className="sr-only">{block.caption}</caption>}
            <thead>
              <tr>
                {block.head.map((cell, cellIndex) =>
                  // The blank corner over the row labels is no header: screen readers would announce an empty one
                  cell ? (
                    <th key={cellIndex} scope="col">
                      {cell}
                    </th>
                  ) : (
                    <td key={cellIndex} />
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) =>
                    cellIndex === 0 ? (
                      <th key={cellIndex} scope="row">
                        {cell}
                      </th>
                    ) : (
                      <td key={cellIndex}>{cell}</td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'barChart':
      return <BarChart key={index} chart={block} lang={lang} />;
    case 'image':
      return (
        <figure key={index} id={block.id} className="my-8">
          <a href={block.src} className="block">
            {/* eslint-disable-next-line @next/next/no-img-element -- search engines and readers get the file itself, under its own name */}
            <img
              src={block.src}
              alt={block.alt}
              width={block.width}
              height={block.height}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-2xl"
            />
            <span className="sr-only"> {TEXT[lang].fullSize}</span>
          </a>
          <figcaption className="mt-2 text-sm">{block.caption}</figcaption>
          <DataTable caption={block.caption} head={block.table.head} rows={block.table.rows} lang={lang} />
        </figure>
      );
  }
}

interface AiPostProps {
  slug: AiPostSlug;
  lang: PostLang;
}

/** A contents entry for each H2 among the blocks */
function headings(blocks: readonly Block[]): Array<{ href: string; label: string }> {
  return blocks.flatMap((block) => (block.type === 'h2' ? [{ href: `#${block.id}`, label: block.text }] : []));
}

/** The sources in runs, a new one at each source that names a group; a post without groups has one run */
function sourceGroups(items: readonly SourceItem[]): SourceItem[][] {
  return items.reduce<SourceItem[][]>((groups, item) => {
    if (item.group || groups.length === 0) groups.push([]);
    groups[groups.length - 1]!.push(item);
    return groups;
  }, []);
}

/**
 * An AI post in one language, rendered on the server: H1, byline linked to the author's card on /about, published and
 * updated dates, the opening paragraphs, the "In short" points, contents, the body with the "Key points" box right
 * before "How we can help", the FAQ (also FAQPage JSON-LD from the same items), the sources and related posts. JSON-LD:
 * see aiPostSchemas in seo.ts.
 */
export default function AiPost({ slug, lang }: AiPostProps): ReactElement {
  const post = AI_BLOG_POSTS[slug];
  const meta = lang === 'lt' ? post.lt : post;
  const content = AI_POST_CONTENT[slug][lang];
  const art = AI_POST_ART[slug];
  // On the Lithuanian version, the English post's source lines by address (to mark English titles)
  const englishSources = new Map(
    lang === 'lt' ? AI_POST_CONTENT[slug].en.sources.items.map((source) => [source.url, source.title] as const) : []
  );
  // "How we can help" is the body's last H2: the "Key points" box closes the article right before it
  const help = content.body.findLastIndex((block) => block.type === 'h2');
  const article = content.body.slice(0, help);
  const closing = content.body.slice(help);
  const contents = [
    ...headings(article),
    { href: '#key-points', label: content.keyPoints.heading },
    ...headings(closing),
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
        wideArt={art.wide}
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

        {article.map((block, index) => renderBlock(block, index, lang))}

        {/* A real H2 (listed in the contents) that looks like the "In short" label, so the two boxes read as a pair */}
        <div className="note my-6">
          <h2 id="key-points" className="text-[1em] leading-[inherit] font-semibold tracking-normal">
            {content.keyPoints.heading}
          </h2>
          <ul>
            {content.keyPoints.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        {closing.map((block, index) => renderBlock(block, help + index, lang))}

        <h2 id="faq">{content.faq.heading}</h2>
        {content.faq.items.map((item) => (
          <div key={item.question} className="qa-item">
            <h3>{item.question}</h3>
            <p>{typeof item.answer === 'string' ? item.answer : renderInline(item.answer, lang)}</p>
          </div>
        ))}

        <h2 id="sources">{content.sources.heading}</h2>
        {content.sources.note && <p>{content.sources.note}</p>}
        {sourceGroups(content.sources.items).map((group, groupIndex) => (
          <Fragment key={groupIndex}>
            {group[0]?.group && (
              <p>
                <strong>{group[0].group}</strong>
              </p>
            )}
            <ul>
              {group.map((source, index) => {
                const english = englishPart(source.title, englishSources.get(source.url));
                return (
                  <li key={index}>
                    <OutsideLink href={source.url} lang={lang}>
                      {english ? (
                        <>
                          <span lang="en">{english}</span>
                          {source.title.slice(english.length)}
                        </>
                      ) : (
                        source.title
                      )}
                    </OutsideLink>
                  </li>
                );
              })}
            </ul>
          </Fragment>
        ))}

        <RelatedArticles currentSlug={slug} lang={lang} />
      </BlogPostLayout>
    </>
  );
}

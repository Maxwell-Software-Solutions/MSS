import type { ReactElement, ReactNode } from 'react';
import LocalLink from '@/app/components/LocalLink';
import StructuredData from '@/app/components/StructuredData';
import { ButtonLink } from '@/app/components/ui/ButtonLink';
import { FaqSection } from '@/app/components/ui/FaqSection';
import { CheckIcon } from '@/app/components/ui/LineIcon';
import { localizedHref } from '@/lib/localize';
import { SERVICE_PAGE_CONTENT, SERVICE_PAGE_CTA, SERVICE_PAGE_TEXT } from '.';
import { servicePageSchemas } from './seo';
import type { ServicePageSlug } from './slugs';
import { inlineText, type Block, type Inline, type ServicePageLang, type SourceItem } from './types';

/** A link to another site, opened in a new tab and announced as such (as on the AI posts and the glossary) */
export function OutsideLink({ href, lang, children }: { href: string; lang: ServicePageLang; children: ReactNode }): ReactElement {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link">
      {children}
      <span className="sr-only"> {SERVICE_PAGE_TEXT[lang].newTab}</span>
    </a>
  );
}

/**
 * Inline runs to React. Site links go through LocalLink, so the Lithuanian version links the Lithuanian pages; a source
 * on another site opens in a new tab, and a file under /data/ is downloaded.
 */
export function renderInline(runs: readonly Inline[], lang: ServicePageLang): ReactNode[] {
  return runs.map((run, index) => {
    if (typeof run === 'string') return run;
    if ('strong' in run) return <strong key={index}>{run.strong}</strong>;
    if (run.href.startsWith('/data/')) {
      return (
        <a key={index} href={run.href} download className="link">
          {run.link}
        </a>
      );
    }
    if (run.href.startsWith('/')) {
      return (
        <LocalLink key={index} href={run.href} className="link">
          {run.link}
        </LocalLink>
      );
    }
    return (
      <OutsideLink key={index} href={run.href} lang={lang}>
        {run.link}
      </OutsideLink>
    );
  });
}

/** A list item with the site's check mark */
function checkItem(item: readonly Inline[], index: number, lang: ServicePageLang): ReactElement {
  return (
    <li key={index}>
      <CheckIcon />
      <span>{renderInline(item, lang)}</span>
    </li>
  );
}

/** A section block: paragraphs in the body text style, lists with the site's check marks, steps numbered, pictures, tables */
export function renderBlock(block: Block, index: number, lang: ServicePageLang): ReactElement {
  const gap = index === 0 ? '' : 'mt-4 ';
  switch (block.type) {
    case 'p':
      return (
        <p key={index} className={`${gap}measure text-secondary`}>
          {renderInline(block.content, lang)}
        </p>
      );
    case 'ul':
      return (
        <ul key={index} className={`${gap}checks`}>
          {block.items.map((item, itemIndex) => checkItem(item, itemIndex, lang))}
        </ul>
      );
    case 'ol':
      return (
        <ol key={index} className={`${gap}steps`}>
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex} className="step">
              <div className="step-index" aria-hidden="true">
                <span>{String(itemIndex + 1).padStart(2, '0')}</span>
              </div>
              <div>
                <p className="mt-0">{renderInline(item, lang)}</p>
              </div>
            </li>
          ))}
        </ol>
      );
    case 'figure':
      return (
        <figure key={index} className="mt-6">
          {/* eslint-disable-next-line @next/next/no-img-element -- a plain file address, so image search finds it by its name */}
          <img
            src={block.src}
            alt={block.alt}
            width={block.width}
            height={block.height}
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-2xl border border-border-strong"
          />
          <figcaption className="mt-3 text-sm text-muted">{block.caption}</figcaption>
        </figure>
      );
    case 'table':
      return (
        <table key={index} className={`${gap}table table-stack`}>
          <caption className="sr-only">{block.caption}</caption>
          <thead>
            <tr>
              {block.head.map((cell) => (
                <th key={cell} scope="col">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} data-label={block.head[cellIndex]}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
  }
}

/** A source line: on the Lithuanian version, an English title is marked as English for screen readers */
export function sourceTitle(source: SourceItem): ReactNode {
  if (!source.en || !source.title.startsWith(source.en)) return source.title;
  return (
    <>
      <span lang="en">{source.en}</span>
      {source.title.slice(source.en.length)}
    </>
  );
}

interface ServicePageProps {
  slug: ServicePageSlug;
  lang: ServicePageLang;
}

/**
 * One AI service page in one language, rendered on the server with the hub's layout: the H1, the lead and any short
 * list under it with a contact button, then the summary box and the opening's last paragraphs where the copy has them,
 * each H2 section beside its heading, the FAQ (also FAQPage JSON-LD from the same items), the sources where the copy
 * cites any, and the closing band with the contact button. JSON-LD: BreadcrumbList, WebPage, Service, FAQPage.
 */
export default function ServicePage({ slug, lang }: ServicePageProps): ReactElement {
  const content = SERVICE_PAGE_CONTENT[slug][lang];
  const contact = localizedHref('/contact', lang);
  const cta = SERVICE_PAGE_CTA[slug][lang];
  const [lead, ...moreIntro] = content.intro;

  return (
    <>
      <StructuredData schema={servicePageSchemas(slug, lang)} />

      <header className="wrap page-head">
        <div className="eyebrow">{SERVICE_PAGE_TEXT[lang].eyebrow}</div>
        <h1>{content.h1}</h1>
        {lead && <p className="lead">{renderInline(lead, lang)}</p>}
        {moreIntro.map((paragraph, index) => (
          <p key={index}>{renderInline(paragraph, lang)}</p>
        ))}
        {content.introList && (
          <ul className="checks mt-5">{content.introList.map((item, index) => checkItem(item, index, lang))}</ul>
        )}
        <div className="page-actions">
          <ButtonLink href={contact} size="lg">
            {cta}
          </ButtonLink>
        </div>
        {content.summary && (
          <div className="note measure mt-8">
            <p>
              <strong>{content.summary.label}</strong>
            </p>
            <ul className="checks mt-3">
              {content.summary.items.map((item, index) => checkItem(item, index, lang))}
            </ul>
          </div>
        )}
        {content.afterSummary?.map((paragraph, index) => (
          <p key={index} className="measure mt-6 text-secondary">
            {renderInline(paragraph, lang)}
          </p>
        ))}
      </header>

      {content.sections.map((section) => (
        <section key={section.id} aria-labelledby={section.id} className="section">
          <div className="wrap">
            <div className="split split-sticky border-t border-border-strong pt-6">
              <h2 id={section.id}>{section.heading}</h2>
              <div>{section.blocks.map((block, index) => renderBlock(block, index, lang))}</div>
            </div>
          </div>
        </section>
      ))}

      {/* The FAQPage structured data comes from the same items (servicePageSchemas), each answer as plain text */}
      <FaqSection
        id="faq"
        title={content.faq.heading}
        items={content.faq.items.map((item) => ({
          question: item.question,
          answer: inlineText(item.answer),
          content: typeof item.answer === 'string' ? undefined : renderInline(item.answer, lang),
        }))}
        tone
      />

      {content.sources && (
        <section aria-labelledby="sources" className="section">
          <div className="wrap">
            <div className="split split-sticky border-t border-border-strong pt-6">
              <h2 id="sources">{content.sources.heading}</h2>
              <ul className="rows text-sm">
                {content.sources.items.map((source) => (
                  <li key={source.url}>
                    <OutsideLink href={source.url} lang={lang}>
                      {sourceTitle(source)}
                    </OutsideLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <section className="band" aria-labelledby={content.cta.id}>
        <div className="wrap band-split">
          <h2 id={content.cta.id}>{content.cta.heading}</h2>
          {content.cta.blocks.map((block, index) =>
            block.type === 'p' ? <p key={index}>{renderInline(block.content, lang)}</p> : renderBlock(block, index, lang)
          )}
          <div className="band-actions">
            <ButtonLink href={contact} size="lg">
              {cta}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

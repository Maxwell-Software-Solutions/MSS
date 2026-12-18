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
import { inlineText, type Block, type Inline, type ServicePageLang } from './types';

/** Inline runs to React. Links go through LocalLink, so the Lithuanian version links the Lithuanian pages. */
function renderInline(runs: readonly Inline[]): ReactNode[] {
  return runs.map((run, index) => {
    if (typeof run === 'string') return run;
    if ('strong' in run) return <strong key={index}>{run.strong}</strong>;
    return (
      <LocalLink key={index} href={run.href} className="link">
        {run.link}
      </LocalLink>
    );
  });
}

/** A section block: paragraphs in the body text style, lists with the site's check marks, steps numbered, pictures */
function renderBlock(block: Block, index: number): ReactElement {
  const gap = index === 0 ? '' : 'mt-4 ';
  switch (block.type) {
    case 'p':
      return (
        <p key={index} className={`${gap}measure text-secondary`}>
          {renderInline(block.content)}
        </p>
      );
    case 'ul':
      return (
        <ul key={index} className={`${gap}checks`}>
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex}>
              <CheckIcon />
              <span>{renderInline(item)}</span>
            </li>
          ))}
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
                <p className="mt-0">{renderInline(item)}</p>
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
  }
}

interface ServicePageProps {
  slug: ServicePageSlug;
  lang: ServicePageLang;
}

/**
 * One AI service page in one language, rendered on the server with the hub's layout: the H1, the lead and any short
 * list under it with a contact button, each H2 section beside its heading, the FAQ (also FAQPage JSON-LD from the same
 * items) and the closing band with the contact button. JSON-LD: BreadcrumbList, WebPage, Service, FAQPage.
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
        {lead && <p className="lead">{renderInline(lead)}</p>}
        {moreIntro.map((paragraph, index) => (
          <p key={index}>{renderInline(paragraph)}</p>
        ))}
        {content.introList && (
          <ul className="checks mt-5">
            {content.introList.map((item, index) => (
              <li key={index}>
                <CheckIcon />
                <span>{renderInline(item)}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="page-actions">
          <ButtonLink href={contact} size="lg">
            {cta}
          </ButtonLink>
        </div>
      </header>

      {content.sections.map((section) => (
        <section key={section.id} aria-labelledby={section.id} className="section">
          <div className="wrap">
            <div className="split split-sticky border-t border-border-strong pt-6">
              <h2 id={section.id}>{section.heading}</h2>
              <div>{section.blocks.map(renderBlock)}</div>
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
          content: typeof item.answer === 'string' ? undefined : renderInline(item.answer),
        }))}
        tone
      />

      <section className="band" aria-labelledby={content.cta.id}>
        <div className="wrap band-split">
          <h2 id={content.cta.id}>{content.cta.heading}</h2>
          {content.cta.blocks.map((block, index) =>
            block.type === 'p' ? <p key={index}>{renderInline(block.content)}</p> : renderBlock(block, index)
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

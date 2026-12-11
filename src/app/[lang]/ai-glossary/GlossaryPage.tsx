import type { ReactElement, ReactNode } from 'react';
import LocalLink from '@/app/components/LocalLink';
import StructuredData from '@/app/components/StructuredData';
import { formatPostDate, isoDate } from '@/app/components/ui/BlogPostLayout';
import { ButtonLink } from '@/app/components/ui/ButtonLink';
import { localizedHref } from '@/lib/localize';
import { AI_POSTS_AUTHOR } from '@/lib/seo/blog-ai-posts';
import { PAGES } from '@/lib/seo/data';
import { founderAnchor } from '@/lib/seo/structured-data';
import { englishPart } from '../blog/ai-posts/AiPost';
import { GLOSSARY_CONTENT, GLOSSARY_PAGE_KEY, glossaryIndex, glossarySections } from '.';
import { glossarySchemas } from './seo';
import type { GlossaryLang } from './types';

/** Element ids of the page's own parts; term and section ids never take these (glossary.test.tsx) */
export const PAGE_IDS = { allTerms: 'all-terms', sources: 'sources', cta: 'glossary-cta' } as const;

/** A link to another site, opened in a new tab and announced as such */
function OutsideLink({ href, note, children }: { href: string; note: string; children: ReactNode }): ReactElement {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link">
      {children}
      <span className="sr-only"> {note}</span>
    </a>
  );
}

interface GlossaryPageProps {
  lang: GlossaryLang;
}

/**
 * The AI glossary in one language, rendered on the server: H1, lead and byline (linked to the author's card on /about)
 * with the date of the last change; the section list and an A to Z list of every term; each section with its terms,
 * every term an H3 <dfn> with its definition, a question to ask and links to the service page or article where it
 * fits; the sources; the closing band with the contact button. JSON-LD: BreadcrumbList, WebPage, DefinedTermSet.
 *
 * Every term has a stable anchor, the same in both languages: /ai-glossary#rag and /ai-glossary?lang=lt#rag.
 */
export default function GlossaryPage({ lang }: GlossaryPageProps): ReactElement {
  const content = GLOSSARY_CONTENT[lang];
  const { labels } = content;
  const sections = glossarySections(lang);
  const updated = isoDate(PAGES[GLOSSARY_PAGE_KEY]!.modifiedTime);
  const [lead, ...moreIntro] = content.intro;
  // On the Lithuanian version, the English source lines by address (to mark English titles for screen readers)
  const englishSources = new Map(
    lang === 'lt' ? GLOSSARY_CONTENT.en.sources.items.map((source) => [source.url, source.title] as const) : []
  );
  const contents = [
    ...sections.map((section) => ({ href: `#${section.id}`, label: section.heading })),
    { href: `#${PAGE_IDS.sources}`, label: content.sources.heading },
  ];

  return (
    <>
      <StructuredData schema={glossarySchemas(lang)} />

      <header className="wrap page-head">
        <div className="eyebrow">{content.eyebrow}</div>
        <h1>{content.h1}</h1>
        {lead && <p className="lead">{lead}</p>}
        {moreIntro.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        <p>
          {labels.by}{' '}
          <LocalLink href={`/about#${founderAnchor(AI_POSTS_AUTHOR)}`} className="link">
            {AI_POSTS_AUTHOR}
          </LocalLink>
          <span aria-hidden="true"> • </span>
          {labels.updated} <time dateTime={updated}>{formatPostDate(updated, lang)}</time>
        </p>
      </header>

      <div className="wrap">
        <nav aria-label={labels.contents} className="toc">
          <p className="mb-3 font-medium text-foreground">{labels.contents}</p>
          <ul className="toc-columns">
            {contents.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby={PAGE_IDS.allTerms}>
          <h2 id={PAGE_IDS.allTerms} className="text-base font-medium">
            {labels.allTerms}
          </h2>
          <ul className="tag-list mt-4">
            {glossaryIndex(lang).map(({ id, term }) => (
              <li key={id}>
                <a href={`#${id}`} className="tag hover:text-foreground">
                  {term}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {sections.map((section) => (
        <section key={section.id} aria-labelledby={section.id} className="section">
          <div className="wrap">
            <div className="split split-sticky border-t border-border-strong pt-6">
              <div>
                <h2 id={section.id}>{section.heading}</h2>
                <p className="mt-4 measure text-secondary">{section.intro}</p>
              </div>
              <div className="rows">
                {section.terms.map((term) => (
                  <div key={term.id} id={term.id}>
                    <h3>
                      <dfn className="not-italic">{term.term}</dfn>
                      {term.english && (
                        <span className="font-normal text-secondary">
                          {' '}
                          (angl. <span lang="en">{term.english}</span>)
                        </span>
                      )}
                    </h3>
                    <p>{term.definition}</p>
                    <p className="text-sm">
                      <strong className="font-medium text-foreground">{labels.ask}</strong> {term.ask}
                    </p>
                    <p className="text-sm">
                      {labels.more}{' '}
                      {term.links.map((link, index) => (
                        <span key={link.href}>
                          {index > 0 && ', '}
                          <LocalLink href={link.href} className="link">
                            {link.label}
                          </LocalLink>{' '}
                          ({labels[link.kind]})
                        </span>
                      ))}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section aria-labelledby={PAGE_IDS.sources} className="section">
        <div className="wrap">
          <div className="split border-t border-border-strong pt-6">
            <div>
              <h2 id={PAGE_IDS.sources}>{content.sources.heading}</h2>
              <p className="mt-4 measure text-secondary">{content.sources.note}</p>
            </div>
            <ul className="rows text-sm">
              {content.sources.items.map((source, index) => {
                const english = englishPart(source.title, englishSources.get(source.url));
                return (
                  <li key={index}>
                    <OutsideLink href={source.url} note={labels.newTab}>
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
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby={PAGE_IDS.cta}>
        <div className="wrap band-split">
          <h2 id={PAGE_IDS.cta}>{content.cta.heading}</h2>
          <p>{content.cta.text}</p>
          <div className="band-actions">
            <ButtonLink href={localizedHref('/contact', lang)} size="lg">
              {content.cta.button}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

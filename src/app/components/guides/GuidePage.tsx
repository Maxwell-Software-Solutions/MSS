import type { ReactElement } from 'react';
import StructuredData from '@/app/components/StructuredData';
import { BookingLink } from '@/app/components/ui/BookingLink';
import { FaqSection } from '@/app/components/ui/FaqSection';
import { PAGES, SITE_CONFIG } from '@/lib/seo/data';
import { generateBreadcrumbSchema, generateFAQSchema, generateWebPageSchema } from '@/lib/seo/structured-data';
import { OutsideLink, renderBlock, renderInline, sourceTitle } from '@/app/[lang]/services/service-pages/ServicePage';
import { inlineText } from '@/app/[lang]/services/service-pages/types';
import { GUIDES, type GuideKey } from './guides';

/** Every guide, in the order of the registry: each page lists the others, so a reader and a search engine reach them all */
const OTHER_GUIDES = Object.keys(GUIDES) as GuideKey[];

/** One Lithuanian guide: the opening, its sections, the questions, the sources and the closing band with the call booking */
export default function GuidePage({ page: key }: { page: GuideKey }): ReactElement {
  const guide = GUIDES[key];
  const page = PAGES[key]!;
  const [lead, ...more] = guide.intro;

  return (
    <>
      <StructuredData
        schema={[
          generateBreadcrumbSchema([
            { name: 'Pradžia', url: '/?lang=lt' },
            { name: guide.crumb, url: page.canonical },
          ]),
          generateWebPageSchema({ path: page.canonical, name: page.title, description: page.description, lang: 'lt' }),
          generateFAQSchema(
            guide.faq.map((item) => ({ question: item.question, answer: inlineText(item.answer) })),
            { id: `${SITE_CONFIG.url}${page.canonical}#faq`, lang: 'lt' }
          ),
        ]}
      />

      <header className="wrap page-head">
        <div className="eyebrow">Gidas</div>
        <h1>{guide.h1}</h1>
        <p className="lead">{renderInline(lead!, 'lt')}</p>
        {more.map((paragraph, index) => (
          <p key={index}>{renderInline(paragraph, 'lt')}</p>
        ))}
      </header>

      {guide.sections.map((section) => (
        <section key={section.id} aria-labelledby={section.id} className="section">
          <div className="wrap">
            <div className="split split-sticky border-t border-border-strong pt-6">
              <h2 id={section.id}>{section.heading}</h2>
              <div>{section.blocks.map((block, index) => renderBlock(block, index, 'lt'))}</div>
            </div>
          </div>
        </section>
      ))}

      <FaqSection
        id="faq"
        title="Dažni klausimai"
        items={guide.faq.map((item) => ({ question: item.question, answer: inlineText(item.answer) }))}
        tone
      />

      <section aria-labelledby="sources" className="section">
        <div className="wrap">
          <div className="split split-sticky border-t border-border-strong pt-6">
            <h2 id="sources">Šaltiniai</h2>
            <ul className="rows text-sm">
              {guide.sources.map((source) => (
                <li key={source.url}>
                  <OutsideLink href={source.url} lang="lt">
                    {sourceTitle(source)}
                  </OutsideLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="kiti-gidai" className="section">
        <div className="wrap">
          <div className="split split-sticky border-t border-border-strong pt-6">
            <h2 id="kiti-gidai">Kiti gidai</h2>
            <ul className="rows">
              {OTHER_GUIDES.filter((other) => other !== key).map((other) => (
                <li key={other}>{renderInline([{ link: GUIDES[other].h1, href: PAGES[other]!.canonical }], 'lt')}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby={guide.cta.id}>
        <div className="wrap band-split">
          <h2 id={guide.cta.id}>{guide.cta.heading}</h2>
          <p>{guide.cta.text}</p>
          <div className="band-actions">
            <BookingLink newTab="(atsidaro naujame skirtuke)" className="btn btn-accent btn-lg">
              Susitarti dėl nemokamo 30 min. pokalbio
            </BookingLink>
          </div>
        </div>
      </section>
    </>
  );
}

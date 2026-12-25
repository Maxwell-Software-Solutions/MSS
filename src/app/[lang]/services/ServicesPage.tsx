import { Fragment, type ReactElement, type ReactNode } from 'react';
import Link from '@/app/components/IntentLink';
import { ButtonLink } from '@/app/components/ui/ButtonLink';
import { FaqSection } from '@/app/components/ui/FaqSection';
import { ServiceCard } from '@/app/components/ui/ServiceCard';
import { localizedHref } from '@/lib/localize';
import { HUB_CONTENT, type HubLang, type RichText } from './hub-content';

interface ServicesPageProps {
  lang: HubLang;
}

/**
 * The services hub: the six AI services first, each in its own section with its own call to action and a link to the
 * service's own page, then how we work, the software engineering services with links to their pages, the questions
 * buyers ask, and the closing call.
 *
 * A server component: every word is in the server HTML of both language builds, and nothing here needs JavaScript.
 * The copy lives in hub-content.ts; the page file builds the structured data from the same content.
 */
export default function ServicesPage({ lang }: ServicesPageProps): ReactElement {
  const hub = HUB_CONTENT[lang];
  // Links to pages with a Lithuanian version keep the Lithuanian page language; other links stay as written
  const href = (path: string): string => localizedHref(path, lang);
  const rich = (text: RichText): ReactNode =>
    typeof text === 'string'
      ? text
      : text.map((part, index) => (
          <Fragment key={index}>
            {typeof part === 'string' ? (
              part
            ) : (
              <Link href={href(part.href)} className="link">
                {part.text}
              </Link>
            )}
          </Fragment>
        ));

  return (
    <>
      <header className="wrap page-head">
        <div className="eyebrow">{hub.hero.eyebrow}</div>
        <h1>{hub.hero.title}</h1>
        <p className="lead">{hub.hero.lead}</p>
        <p>{hub.hero.description}</p>
        <p>{hub.hero.note}</p>
        <p className="measure mt-3 text-sm text-muted">{hub.hero.location}</p>
      </header>

      {hub.sections.map((section) => (
        <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="section">
          <div className="wrap">
            <div className="split split-sticky border-t border-border-strong pt-6">
              <h2 id={`${section.id}-heading`}>{section.heading}</h2>
              <div>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? 'lead' : 'measure mt-4 text-secondary'}>
                    {rich(paragraph)}
                  </p>
                ))}
                <div className="page-actions">
                  <ButtonLink href={href(section.cta.href)} variant="accent">
                    {section.cta.text}
                  </ButtonLink>
                  <Link href={href(section.page.href)} className="link">
                    {section.page.text}
                  </Link>
                  {section.more?.map((link) => (
                    <Link key={link.href} href={href(link.href)} className="link">
                      {link.text}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* The four steps are the home page's, word for word; the footer links here (/services#process-heading) */}
      <section aria-labelledby="process-heading" className="section section-tone">
        <div className="wrap">
          <div className="section-head section-head-split">
            <h2 id="process-heading">{hub.process.heading}</h2>
            <p className="lead">{hub.process.description}</p>
          </div>
          <ol className="steps steps-4">
            {hub.process.steps.map((step, index) => (
              <li key={step.title} className="step">
                <div className="step-index" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="block-gap measure text-secondary">{hub.process.note}</p>
        </div>
      </section>

      <section id="engineering" aria-labelledby="engineering-heading" className="section">
        <div className="wrap">
          <div className="section-head section-head-split">
            <h2 id="engineering-heading">{hub.engineering.heading}</h2>
            <p className="lead">{hub.engineering.intro}</p>
          </div>
          <div className="columns columns-3">
            {hub.engineering.cards.map((card) => (
              <ServiceCard key={card.title} title={card.title} summary={card.body} meta={card.tagline} />
            ))}
          </div>
          <div className="columns columns-3 block-gap">
            {hub.engineering.links.map((card) => (
              <ServiceCard
                key={card.title}
                title={card.title}
                href={card.href ? href(card.href) : undefined}
                summary={rich(card.text)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* The FAQPage structured data is built in page.tsx from the same items */}
      <FaqSection id="faq" title={hub.faq.heading} items={[...hub.faq.items]} tone />

      <section className="band" aria-labelledby="services-cta-heading">
        <div className="wrap band-split">
          <h2 id="services-cta-heading">{hub.cta.title}</h2>
          <p>{hub.cta.body}</p>
          <div className="band-actions">
            <Link href={href(hub.cta.primary.href)} className="btn btn-accent btn-lg">
              {hub.cta.primary.text}
            </Link>
            <Link href={href(hub.cta.secondary.href)} className="btn btn-lg">
              {hub.cta.secondary.text}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

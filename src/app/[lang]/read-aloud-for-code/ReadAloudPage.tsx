'use client';

import LocalLink from '@/app/components/LocalLink';
import type { ReactElement } from 'react';
import './read-aloud.css';
import StoreBadge from './StoreBadge';
import { DEMO_VIDEO, PRIVACY_PATH, READ_ALOUD_CONTENT } from './content';
import { CONTACT_EMAIL, CONTACT_EMAIL_MAILTO } from '@/app/[lang]/contact/contact.constants';
import { LineIcon } from '@/app/components/ui';
import { useLanguage } from '@/lib/LanguageContext';

/** The slot for the 30-second demo: the video once `DEMO_VIDEO` is set, a placeholder until then. */
function DemoSlot({ label, placeholder, caption }: { label: string; placeholder: string; caption: string }): ReactElement {
  return (
    <figure className="ra-demo" aria-label={label}>
      <div className="ra-demo-frame">
        {DEMO_VIDEO ? (
          <video
            src={DEMO_VIDEO.src}
            poster={DEMO_VIDEO.poster}
            controls
            playsInline
            preload="none"
            aria-describedby="ra-demo-caption"
          />
        ) : (
          <div className="ra-demo-placeholder">
            <LineIcon name="video" />
            <p>{placeholder}</p>
          </div>
        )}
      </div>
      {DEMO_VIDEO && <figcaption id="ra-demo-caption">{caption}</figcaption>}
    </figure>
  );
}

export default function ReadAloudPage(): ReactElement {
  const { language } = useLanguage();
  const c = READ_ALOUD_CONTENT[language];

  return (
    <div lang={language}>
      <header className="wrap page-head">
        <div className="ra-hero">
          <div className="ra-hero-copy">
            <div className="eyebrow">{c.eyebrow}</div>
            <h1>{c.title}</h1>
            <p className="lead">{c.lead}</p>
            <p>{c.body}</p>
            <div className="page-actions">
              <StoreBadge language={language} />
            </div>
            <p className="form-note">
              {c.free}{' '}
              <LocalLink href={PRIVACY_PATH} className="link">
                {c.privacy.link}
              </LocalLink>
              .
            </p>
          </div>
          <DemoSlot {...c.video} />
        </div>
      </header>

      <section aria-labelledby="features-heading" className="section">
        <div className="wrap">
          <div className="section-head section-head-split">
            <h2 id="features-heading">{c.features.heading}</h2>
            <p className="lead">{c.features.lead}</p>
          </div>
          <div className="columns columns-3">
            {c.features.items.map((item) => (
              <article key={item.title} className="service">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="connect-heading" className="section section-tone">
        <div className="wrap">
          <div className="section-head section-head-split">
            <h2 id="connect-heading">{c.connect.heading}</h2>
            <p className="lead">{c.connect.lead}</p>
          </div>
          <ol className="steps steps-3">
            {c.connect.steps.map((step, index) => (
              <li key={step.title} className="step">
                <div className="step-index">{index + 1}</div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="requirements-heading" className="section">
        <div className="wrap split">
          <h2 id="requirements-heading">{c.requirements.heading}</h2>
          <dl className="ra-specs">
            {c.requirements.rows.map((row) => (
              <div key={row.term}>
                <dt>{row.term}</dt>
                <dd>{row.def}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="privacy-heading" className="section section-tone">
        <div className="wrap split">
          <h2 id="privacy-heading">{c.privacy.heading}</h2>
          <div className="ra-privacy">
            <p className="lead">{c.privacy.body}</p>
            <p>
              <LocalLink href={PRIVACY_PATH} className="link">
                {c.privacy.link}
              </LocalLink>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="section">
        <div className="wrap split split-sticky">
          <h2 id="faq-heading">{c.faq.heading}</h2>
          <div>
            {c.faq.items.map((item) => (
              <div key={item.question} className="qa-item">
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </div>
            ))}
            <p className="ra-trademark">{c.trademark}</p>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="get-heading">
        <div className="wrap band-split">
          <h2 id="get-heading">{c.band.heading}</h2>
          <p>
            {c.band.body} {c.band.contact}{' '}
            <a href={CONTACT_EMAIL_MAILTO} className="link">
              {CONTACT_EMAIL}
            </a>
          </p>
          <div className="band-actions">
            <StoreBadge language={language} tone="light" />
          </div>
        </div>
      </section>
    </div>
  );
}

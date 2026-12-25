import type { ReactElement, ReactNode } from 'react';
import Image from 'next/image';
import { founders } from './founders-data';
import Link from '@/app/components/IntentLink';
import { CheckIcon } from '@/app/components/ui';
import { CONTACT_EMAIL, CONTACT_EMAIL_MAILTO, CONTACT_PHONE, CONTACT_PHONE_TEL } from '../contact/contact.constants';
import { COMPANY } from '@/lib/legal/company';
import { founderAnchor } from '@/lib/seo/structured-data';
import { localizedHref } from '@/lib/localize';
import { serverTranslations } from '@/lib/server-translations';

interface AboutPageProps {
  lang?: 'en' | 'lt';
}

/**
 * The About page, rendered on the server in the page language: no translation keys reach the browser and the
 * Lithuanian build is Lithuanian in its server HTML. Each founder card's id is the fragment of that founder's Person
 * `@id` in the JSON-LD (/about#mantas-maxwell-brasiunas).
 */
export default function AboutPage({ lang = 'en' }: AboutPageProps): ReactElement {
  const dictionary = serverTranslations(lang);
  const t = (key: string): string => dictionary[key] ?? key;

  // The same facts as the footer, the JSON-LD and llms.txt, from the same constants
  const facts: Array<{ label: string; value: ReactNode }> = [
    { label: t('about.facts.legalName'), value: `${COMPANY.registerName} (${t('about.facts.legalForm')})` },
    { label: t('about.facts.code'), value: `${COMPANY.code}, ${t('about.facts.register')}` },
    { label: t('about.facts.registered'), value: <time dateTime="2025-10-03">{t('about.facts.registeredDate')}</time> },
    { label: t('about.facts.office'), value: `${COMPANY.street}, ${COMPANY.city}, ${t('footer.legal.country')}` },
    {
      label: t('about.facts.founders'),
      value: founders.map((f, i) => (
        <span key={f.name}>
          {i > 0 && ', '}
          <a className="link" href={`#${founderAnchor(f.name)}`}>
            {f.name}
          </a>
        </span>
      )),
    },
    {
      label: t('about.facts.services'),
      value: (
        <>
          {t('about.facts.servicesList.before')}
          <Link className="link" href={localizedHref('/services/ai-training', lang)}>
            {t('about.facts.servicesList.training')}
          </Link>
          {t('about.facts.servicesList.after')}
        </>
      ),
    },
    { label: t('about.facts.languages'), value: t('about.facts.languagesList') },
    {
      label: t('about.facts.contact'),
      value: (
        <>
          <a className="link" href={CONTACT_EMAIL_MAILTO}>
            {CONTACT_EMAIL}
          </a>
          {', '}
          <a className="link" href={CONTACT_PHONE_TEL}>
            {CONTACT_PHONE}
          </a>
        </>
      ),
    },
  ];

  return (
    <>
      <header className="wrap page-head">
        <div className="eyebrow">{t('about.eyebrow')}</div>
        <h1>{t('about.title')}</h1>
        <p className="lead">{t('about.intro')}</p>
        <p>{t('about.description')}</p>
      </header>

      <section className="section" aria-labelledby="principles-heading">
        <div className="wrap split">
          <h2 id="principles-heading">{t('about.principles.heading')}</h2>
          <ul className="checks rows">
            <li>
              <CheckIcon />
              <div>
                <strong className="font-medium text-foreground">{t('about.principles.correctness.title')}</strong>
                <span> {t('about.principles.correctness.body')}</span>
              </div>
            </li>
            <li>
              <CheckIcon />
              <div>
                <strong className="font-medium text-foreground">{t('about.principles.observability.title')}</strong>
                <span> {t('about.principles.observability.body')}</span>
              </div>
            </li>
            <li>
              <CheckIcon />
              <div>
                <strong className="font-medium text-foreground">{t('about.principles.automation.title')}</strong>
                <span> {t('about.principles.automation.body')}</span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="facts-heading">
        <div className="wrap split">
          <h2 id="facts-heading">{t('about.facts.heading')}</h2>
          <dl className="rows">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm text-muted">{fact.label}</dt>
                <dd className="mt-1 text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section-tone" aria-labelledby="founders-heading">
        <div className="wrap">
          <div className="section-head section-head-split">
            <div className="eyebrow">{t('about.team.eyebrow')}</div>
            <h2 id="founders-heading">{t('about.founders.heading')}</h2>
            <p className="lead">{t('about.founders.description')}</p>
          </div>

          <div className="columns columns-3">
            {founders.map((f) => {
              const firstName = f.name.split(' ')[0]?.toLowerCase() || 'founder';
              const initials = f.name
                .split(' ')
                .map((word) => word.charAt(0))
                .join('');
              const founderKey = firstName;

              return (
                <div key={f.name} id={founderAnchor(f.name)} className="person">
                  <div className={`person-photo person-photo-${firstName}`}>
                    {f.photo ? (
                      <Image
                        src={f.photo}
                        alt={t(`about.founder.${founderKey}.alt`)}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 40vw"
                        className="object-cover"
                      />
                    ) : (
                      <span className="person-monogram" aria-hidden="true">
                        {initials}
                      </span>
                    )}
                  </div>
                  <div>
                    <h3>{t(`about.founder.${founderKey}.name`)}</h3>
                    <p className="person-role">{t(`about.founder.${founderKey}.role`)}</p>
                    <p className="person-bio">{t(`about.founder.${founderKey}.bio`)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

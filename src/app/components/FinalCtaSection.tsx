'use client';

import type { ReactElement } from 'react';
import { ButtonLink } from './ui/ButtonLink';
import { useLanguage } from '@/lib/LanguageContext';
import { localizedHref } from '@/lib/localize';

export default function FinalCtaSection(): ReactElement {
  const { t, language } = useLanguage();

  return (
    <section className="band" aria-labelledby="final-cta-heading">
      <div className="wrap band-split">
        <h2 id="final-cta-heading">{t('finalCta.heading')}</h2>
        <p>
          <span className="copy-long">{t('finalCta.body')}</span>
          <span className="copy-short">{t('finalCta.body.short')}</span>
        </p>
        <div className="band-actions">
          <ButtonLink href={localizedHref('/contact', language)} variant="accent" size="lg">
            {t('finalCta.primary')}
          </ButtonLink>
          <ButtonLink href={localizedHref('/services', language)} variant="ghost" size="lg" className="link-quiet">
            {t('finalCta.secondary')}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

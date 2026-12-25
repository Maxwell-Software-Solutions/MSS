'use client';
import type { ReactElement } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { localizedHref } from '@/lib/localize';
import CTA from '@/app/components/ui/CTA';
import RealAiWork from '@/app/components/RealAiWork';

export default function CaseStudiesPage(): ReactElement {
  const { t, language } = useLanguage();

  return (
    <>
      <header className="wrap page-head">
        <div className="eyebrow">{t('nav.caseStudies')}</div>
        <h1>{t('realWork.heading.page')}</h1>
        <p className="lead">
          <span className="copy-long">{t('realWork.lead')}</span>
          <span className="copy-short">{t('realWork.lead.short')}</span>
        </p>
      </header>

      <RealAiWork variant="page" />

      <CTA
        title={t('finalCta.heading')}
        body={t('finalCta.body')}
        primary={{ href: localizedHref('/contact', language), label: t('finalCta.primary') }}
        secondary={{ href: localizedHref('/services', language), label: t('finalCta.secondary') }}
      />
    </>
  );
}

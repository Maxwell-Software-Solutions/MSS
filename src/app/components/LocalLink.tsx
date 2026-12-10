'use client';

import type { ReactElement } from 'react';
import IntentLink, { type IntentLinkProps } from './IntentLink';
import { useLanguage } from '@/lib/LanguageContext';
import { localizedHref } from '@/lib/localize';

export type LocalLinkProps = IntentLinkProps;

/**
 * next/link that keeps the page language: on a Lithuanian page, a link to a bilingual page gets `?lang=lt`.
 * The prebuilt Lithuanian pages render with the Lithuanian language, so their server HTML already holds the
 * Lithuanian addresses, and a click stays inside the Lithuanian build. Takes the same props as next/link, and like
 * IntentLink prefetches on intent (hover, touch, focus), not whenever it comes near the screen.
 */
export default function LocalLink({ href, ...props }: LocalLinkProps): ReactElement {
  const { language } = useLanguage();
  return <IntentLink href={typeof href === 'string' ? localizedHref(href, language) : href} {...props} />;
}

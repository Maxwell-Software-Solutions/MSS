'use client';

import Link from 'next/link';
import type { ComponentProps, ReactElement } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { localizedHref } from '@/lib/localize';

export type LocalLinkProps = ComponentProps<typeof Link>;

/**
 * next/link that keeps the page language: on a Lithuanian page, a link to a bilingual page gets `?lang=lt`.
 * The prebuilt Lithuanian pages render with the Lithuanian language, so their server HTML already holds the
 * Lithuanian addresses, and a click stays inside the Lithuanian build. Takes the same props as next/link.
 */
export default function LocalLink({ href, ...props }: LocalLinkProps): ReactElement {
  const { language } = useLanguage();
  return <Link href={typeof href === 'string' ? localizedHref(href, language) : href} {...props} />;
}

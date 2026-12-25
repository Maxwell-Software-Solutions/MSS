'use client';

import { useCallback, type MouseEvent } from 'react';
import { useSelectedLayoutSegments } from 'next/navigation';
import { useLanguage } from '@/lib/LanguageContext';
import { isLithuanianPath } from '@/lib/page-language';
import { isBilingualPath, localizedHref } from '@/lib/localize';

type Language = 'en' | 'lt';

/** The switch names the other language in that language. The visible code ("LT", "EN") is part of the name. */
export const LANGUAGE_SWITCH_LABEL: Readonly<Record<Language, string>> = {
  lt: 'Lietuvių kalba (LT)',
  en: 'English (EN)',
};

export interface LanguageToggle {
  /** The interface language now */
  language: Language;
  /** The language the switch leads to */
  next: Language;
  /**
   * Address of this page in the other language: a page with a Lithuanian version links to it (`/about?lang=lt`, back
   * to `/about`), a Lithuanian-only page under /lt/ links to the English home. Null on English-only pages, which
   * switch the interface in place.
   */
  href: string | null;
  /** Accessible name of the switch, in the language it leads to */
  label: string;
  /** Click handler of the switch */
  toggleLanguage: (event?: MouseEvent<HTMLElement>) => void;
}

/**
 * The header's and the phone menu's language switch. The path comes from the layout segments, which read the same in
 * the prebuilt page and in the browser (the /en or /lt build prefix is not one of them).
 */
export function useLanguageToggle(): LanguageToggle {
  const { language, setLanguage } = useLanguage();
  const path = `/${useSelectedLayoutSegments().join('/')}`;
  const next: Language = language === 'en' ? 'lt' : 'en';
  const href = isLithuanianPath(path)
    ? next === 'en'
      ? '/'
      : path
    : isBilingualPath(path)
      ? next === 'lt'
        ? localizedHref(path, 'lt')
        : path
      : null;

  const toggleLanguage = useCallback(
    (event?: MouseEvent<HTMLElement>) => {
      // A new tab or window opens the link by itself and leaves this page as it is
      if (event && (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
      if (href && event) {
        // Remember the choice (cookie and local storage) before the browser asks for the page: the English version of
        // a page has the same address as the Lithuanian one, the cookie tells them apart. The address is opened here
        // because the language change re-renders this link with the other address, which can happen before the
        // browser follows a default link click.
        event.preventDefault();
        setLanguage(next);
        window.location.assign(href);
        return;
      }
      setLanguage(next);
    },
    [href, next, setLanguage]
  );

  return { language, next, href, label: LANGUAGE_SWITCH_LABEL[next], toggleLanguage };
}

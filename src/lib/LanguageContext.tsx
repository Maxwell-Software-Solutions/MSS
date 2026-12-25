'use client';

import { createContext, startTransition, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

type Language = 'en' | 'lt';
type Dictionary = Record<string, string>;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
  initialLanguage?: Language;
  criticalTranslations?: Record<string, string>;
}

// Each language's whole dictionary is a chunk of its own, fetched only when a page reads a key the server did not send
// or when the visitor switches language. Pages whose keys all come from the server never fetch it.
const dictionaries: Record<Language, () => Promise<Dictionary>> = {
  en: () => import('@/lib/translations/en.json').then((mod) => mod.default as Dictionary),
  lt: () => import('@/lib/translations/lt.json').then((mod) => mod.default as Dictionary),
};

function whenIdle(task: () => void): void {
  if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(task, { timeout: 2000 });
  else window.setTimeout(task, 1);
}

interface Strings {
  language: Language;
  translations: Dictionary;
  /** the whole dictionary of `language`, not only the keys the server sent */
  complete: boolean;
}

export function LanguageProvider({
  children,
  initialLanguage,
  criticalTranslations = {},
}: LanguageProviderProps): React.ReactElement {
  // The server's strings first, so the first render matches the server HTML exactly and nothing renders twice
  const [strings, setStrings] = useState<Strings>(() => ({
    language: initialLanguage ?? 'en',
    translations: criticalTranslations,
    complete: false,
  }));
  // the language chosen last: a dictionary that arrives after a newer choice is dropped
  const chosen = useRef<Language>(strings.language);
  // the language whose dictionary is already on its way, so each is asked for once
  const asked = useRef<Language | null>(null);

  const fetchDictionary = useCallback((lang: Language): void => {
    asked.current = lang;
    dictionaries[lang]()
      .then((translations) => {
        if (chosen.current !== lang) return;
        startTransition(() => setStrings({ language: lang, translations, complete: true }));
      })
      .catch((error: unknown) => {
        console.error(`Failed to load translations for ${lang}:`, error);
        // keep whatever translations we have; the switch itself still happens
        if (chosen.current !== lang) return;
        startTransition(() => setStrings((current) => (current.language === lang ? current : { ...current, language: lang })));
      });
  }, []);

  // Load language preference from localStorage on mount if no initialLanguage provided
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem('language');
    } catch {
      // storage blocked: the server's language stands
    }
    const stored = saved === 'en' || saved === 'lt' ? saved : null;
    if (!initialLanguage && stored && stored !== chosen.current) {
      chosen.current = stored;
      fetchDictionary(stored);
    }
    // Ensure document lang matches selected/preferred language after mount
    document.documentElement.setAttribute('lang', initialLanguage ?? stored ?? 'en');
    // only run on mount or when initialLanguage changes
  }, [initialLanguage, fetchDictionary]);

  const setLanguage = useCallback(
    (lang: Language) => {
      chosen.current = lang;
      fetchDictionary(lang);
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem('language', lang);
        } catch {
          // storage blocked: the cookie below still carries the choice
        }
        // Persist language in a cookie so SSR can read it on next request
        const secure = window.location.protocol === 'https:' ? '; Secure' : '';
        document.cookie = `language=${lang}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax${secure}`;
        document.documentElement.setAttribute('lang', lang);

        // Announce language change for screen readers
        const announcement = lang === 'en' ? 'Language changed to English' : 'Kalba pakeista į lietuvių';
        const announcer = document.createElement('div');
        announcer.setAttribute('role', 'status');
        announcer.setAttribute('aria-live', 'polite');
        announcer.className = 'sr-only';
        announcer.textContent = announcement;
        document.body.appendChild(announcer);
        setTimeout(() => document.body.removeChild(announcer), 1000);
      }
    },
    [fetchDictionary]
  );

  const { language, translations, complete } = strings;
  const t = useCallback(
    (key: string): string => {
      const value = translations[key];
      if (value) return value;
      // A key the server did not send: bring in the whole dictionary once, when the browser is idle, and show it then
      if (!complete && asked.current !== language && typeof window !== 'undefined') {
        asked.current = language;
        whenIdle(() => fetchDictionary(language));
      }
      return key;
    },
    [translations, complete, language, fetchDictionary]
  );

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

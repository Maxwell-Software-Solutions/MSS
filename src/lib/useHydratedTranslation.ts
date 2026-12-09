import { useCallback } from 'react';
import { useLanguage } from './LanguageContext';

/**
 * Translation with a fallback for keys the server did not send.
 * Returns the translated text when the key is known (the server-injected critical translations, or the whole dictionary
 * once it has loaded) and the fallback otherwise. The server and the first client render therefore produce the same
 * text, and nothing renders again after mount.
 */
export function useHydratedTranslation(): (key: string, fallback: string) => string {
  const { t } = useLanguage();

  /**
   * Hydration-safe translation function
   * @param key Translation key
   * @param fallback Fallback text to use when the key is not (yet) known
   * @returns Translated text or fallback
   */
  return useCallback(
    (key: string, fallback: string): string => {
      const translated = t(key);
      // If we got back the key itself, no translation was found
      return translated !== key ? translated : fallback;
    },
    [t]
  );
}

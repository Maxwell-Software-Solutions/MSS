import { readFileSync } from 'fs';
import { join } from 'path';
import en from './translations/en.json';
import lt from './translations/lt.json';
import { getCriticalTranslations, serverTranslations } from './server-translations';

const dictionaries: Array<[string, Record<string, string>]> = [
  ['en', en as Record<string, string>],
  ['lt', lt as Record<string, string>],
];

/**
 * Client components rendered on pages that exist in both languages (/, /about, /services, /contact, /case-studies,
 * /blog and the legal pages). The server sends them only the critical translations, so every key they read must be
 * among those: then the Lithuanian server HTML is Lithuanian and the browser never fetches a whole dictionary.
 * Not listed: the About page and the services hub render on the server with no translation keys in the browser, and
 * about/FounderCard.tsx is not rendered anywhere (list it here if it ever is).
 */
const BILINGUAL_CLIENT_COMPONENTS = [
  'src/app/[lang]/HomeContent.tsx',
  'src/app/components/hero/HeroStage.tsx',
  'src/app/components/CalendlyCTA.tsx',
  'src/app/components/PromoFilm.tsx',
  'src/app/components/DeferredSections.tsx',
  'src/app/components/DarkShowcaseSection.tsx',
  'src/app/components/RealAiWork.tsx',
  'src/app/components/FinalCtaSection.tsx',
  'src/app/[lang]/case-studies/CaseStudiesPage.tsx',
  'src/app/[lang]/contact/contactForm.tsx',
  'src/app/[lang]/contact/ContactHero.tsx',
  'src/app/[lang]/contact/ContactFormCard.tsx',
  'src/app/[lang]/contact/ContactDetailsCard.tsx',
  'src/app/[lang]/contact/ContactStatusMessage.tsx',
  'src/app/components/HeaderNav.tsx',
  'src/app/components/navigation/MobileMenu.tsx',
  'src/app/components/AppFooter.tsx',
  'src/app/components/ThemeToggle.tsx',
  'src/app/components/ScheduleCallButton.tsx',
  'src/app/[lang]/blog/BlogIndexContent.tsx',
  'src/lib/useLanguageToggle.ts',
];

/** Translation keys a source file names: quoted keys, and keys built in a template (`about.founder.${key}.name`). */
function keysNamedIn(path: string, dictionary: Record<string, string>): string[] {
  const source = readFileSync(join(process.cwd(), path), 'utf8');
  const keys = new Set<string>();
  for (const match of source.matchAll(/(['"`])([A-Za-z0-9_]+(?:\.(?:[A-Za-z0-9_]|\$\{[^}]*\})+)+)\1/g)) {
    const name = match[2] ?? '';
    if (name.includes('${')) {
      const pattern = new RegExp(
        `^${name
          .split(/\$\{[^}]*\}/)
          .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
          .join('[^.]+')}$`
      );
      Object.keys(dictionary)
        .filter((key) => pattern.test(key))
        .forEach((key) => keys.add(key));
    } else if (name in dictionary) {
      keys.add(name);
    }
  }
  return [...keys];
}

describe('translations', () => {
  it('carry the same keys in English and Lithuanian', () => {
    const english = Object.keys(en).sort();
    const lithuanian = Object.keys(lt).sort();
    expect(lithuanian).toEqual(english);
  });

  it.each(dictionaries)('%s: no key is empty', (_language, dictionary) => {
    const empty = Object.entries(dictionary)
      .filter(([, value]) => !value.trim())
      .map(([key]) => key);
    expect(empty).toEqual([]);
  });

  it.each(dictionaries)('%s: the removed proof leaves no keys behind', (_language, dictionary) => {
    const stale = Object.keys(dictionary).filter((key) =>
      [
        'stats.',
        'socialProof.',
        'projects.',
        'caseStudies.',
        'caseStudiesPage.',
        'contactForm.service.',
        'contactForm.timeline.',
        'contactForm.budget.',
      ].some((prefix) => key.startsWith(prefix))
    );
    expect(stale).toEqual([]);
  });

  it.each(dictionaries)('%s: every Real AI work key is sent with the server-rendered page', (_language, dictionary) => {
    const keys = Object.keys(dictionary).filter((key) => key.startsWith('realWork.'));
    expect(keys.length).toBeGreaterThanOrEqual(20);
    const critical = getCriticalTranslations(dictionary);
    expect(keys.filter((key) => critical[key] !== dictionary[key])).toEqual([]);
  });

  it.each(dictionaries)('%s: every key a component on a bilingual page reads is sent with the page', (_language, dictionary) => {
    const critical = getCriticalTranslations(dictionary);
    const named = BILINGUAL_CLIENT_COMPONENTS.flatMap((path) => keysNamedIn(path, dictionary).map((key) => [path, key]));
    expect(named.length).toBeGreaterThan(150);
    expect(named.filter(([, key]) => critical[key as string] !== dictionary[key as string])).toEqual([]);
  });

  it.each(dictionaries)('%s: the server components get the whole dictionary', (language, dictionary) => {
    expect(serverTranslations(language as 'en' | 'lt')).toEqual(dictionary);
  });

  it('writes AI as DI throughout the Lithuanian Real AI work copy', () => {
    const text = Object.entries(lt)
      .filter(([key]) => key.startsWith('realWork.'))
      .map(([, value]) => value)
      .join(' ');
    expect(text).toMatch(/\bDI\b/);
    expect(text).not.toMatch(/\bAI\b/);
  });
});

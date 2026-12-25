import en from './translations/en.json';
import lt from './translations/lt.json';

type Language = 'en' | 'lt';

// Imported rather than read from disk: Vercel's server functions don't ship src/, so a file read returned nothing
const bundledTranslations: Record<Language, Record<string, string>> = { en, lt };

/**
 * Load translations for server-side rendering
 */
export async function loadServerTranslations(language: Language): Promise<Record<string, string>> {
  return serverTranslations(language);
}

/** The whole dictionary of a language, synchronously, for server components such as the About page. */
export function serverTranslations(language: Language): Record<string, string> {
  return bundledTranslations[language] ?? {};
}

/**
 * Get critical translations for server-side injection
 * These are the most visible keys that cause jarring flashes
 */
export function getCriticalTranslations(translations: Record<string, string>): Record<string, string> {
  const criticalKeys = [
    // Navigation (highest priority - visible on every page)
    'nav.services',
    'nav.caseStudies',
    'nav.about',
    'nav.blog',
    'nav.founders',
    'cta.scheduleCall',
    'cta.bookCall',
    'cta.bookCall.aria',
    'footer.tagline',
    'footer.description',

    // Footer: provider details and legal links, on every page
    'footer.privacy',
    'footer.terms',
    'footer.security',
    'footer.legal.heading',
    'footer.legal.code',
    'footer.legal.register',
    'footer.legal.office',
    'footer.legal.country',
    'footer.legal.email',
    'a11y.skipToContent',
    'nav.menuOpen',
    'nav.menuClose',
    'nav.theme',
    'footer.email',
    'footer.phone',
    'footer.hoursLabel',
    'footer.company',
    'footer.resources',
    'footer.connect',
    'footer.process',
    'footer.insights',
    'footer.glossary',
    'footer.rights',

    // Homepage hero (P0: must render server-side for Google to see H1)
    'hero.title',
    'hero.subtitle',
    'hero.subtitle.short',
    'hero.cta.primary',
    'hero.cta.secondary',
    'hero.values',
    'hero.motion.pause',
    'hero.motion.play',
    'hero.calendly.cta',
    'hero.calendly.aria',

    // Homepage film after the hero
    'promoFilm.heading',
    'promoFilm.playWithSound',
    'promoFilm.play',
    'promoFilm.pause',
    'promoFilm.soundOn',
    'promoFilm.soundOff',
    'promoFilm.watchAgain',


    // Homepage engineering foundation
    'value.evals.title',
    'value.evals.body',
    'value.foundations.title',
    'value.foundations.body',
    'value.monitoring.title',
    'value.monitoring.body',
    'value.rollout.title',
    'value.rollout.body',
    'value.label',

    // Homepage AI services
    'capabilities.eyebrow',
    'capabilities.heading',
    'capabilities.description',
    'capabilities.description.short',
    'capabilities.adoption.title',
    'capabilities.adoption.body',
    'capabilities.agents.title',
    'capabilities.agents.body',
    'capabilities.products.title',
    'capabilities.products.body',
    'capabilities.innovation.title',
    'capabilities.innovation.body',

    // Homepage AI agents
    'showcase.heading',
    'showcase.description',
    'showcase.description.short',
    'showcase.connected.title',
    'showcase.connected.body',
    'showcase.control.title',
    'showcase.control.body',
    'showcase.measured.title',
    'showcase.measured.body',

    // Homepage closing call to action
    'finalCta.heading',
    'finalCta.body',
    'finalCta.body.short',
    'finalCta.primary',
    'finalCta.secondary',

    // Homepage about section
    'about.section.heading',
    'about.section.description',
    'about.section.cta',

    // Homepage process section
    'process.heading',
    'process.step1.title',
    'process.step1.body',
    'process.step2.title',
    'process.step2.body',
    'process.step3.title',
    'process.step3.body',
    'process.step4.title',
    'process.step4.body',

    // Real AI work (home page and case studies page) and the founder note
    'realWork.eyebrow',
    'realWork.heading',
    'realWork.heading.page',
    'realWork.lead',
    'realWork.lead.short',
    'realWork.newTab',
    'realWork.lawfirm.meta',
    'realWork.lawfirm.title',
    'realWork.lawfirm.body',
    'realWork.lawfirm.note',
    'realWork.cattery.meta',
    'realWork.cattery.title',
    'realWork.cattery.body',
    'realWork.orchestrator.meta',
    'realWork.orchestrator.title',
    'realWork.orchestrator.body',
    'realWork.neonova.meta',
    'realWork.neonova.title',
    'realWork.neonova.body',
    'realWork.founder.label',
    'realWork.founder.lead',
    'realWork.founder.about',

    // Homepage contact section
    'contact.heading',
    'contact.description',
    'contact.description.short',
    'contact.cta.primary',
    'contact.cta.secondary',
    'contact.linkedin.label',
    'contact.linkedin.company',

    // Not listed: the About page and the blog index render on the server with the whole dictionary, and the services
    // hub keeps its copy in services/hub-content.ts. Only keys read in the browser on pages that exist in both
    // languages belong here (server-translations.test.ts checks them).
  ];

  // Whole groups for pages that read keys without a fallback, so their server HTML never shows a raw key
  const criticalPrefixes = ['contactPage.', 'contactForm.', 'footer.'];

  const critical: Record<string, string> = {};
  for (const key of criticalKeys) {
    if (translations[key]) {
      critical[key] = translations[key];
    }
  }
  for (const [key, value] of Object.entries(translations)) {
    if (value && criticalPrefixes.some((prefix) => key.startsWith(prefix))) critical[key] = value;
  }

  return critical;
}

/** @jest-environment node */
import type { ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { LanguageProvider } from '@/lib/LanguageContext';
import { getCriticalTranslations } from '@/lib/server-translations';
import en from '@/lib/translations/en.json';
import lt from '@/lib/translations/lt.json';
import AdvisoryPage from './AdvisoryPage';
import CodeHealthScorePage from '../code-health-score/CodeHealthScorePage';
import StartASprintPage from '../start-a-sprint/StartASprintPage';
import CodeAuditPage from '../services/code-audit/CodeAuditPage';
import FractionalCTOPage from '../services/fractional-cto/FractionalCTOPage';
import HireDeveloperPage from '../services/hire-developer/HireDeveloperPage';
import ServicesPackagesPage from '../services/packages/ServicesPackagesPage';

/**
 * The kept software engineering pages (English only). Their server HTML shows the fallbacks written in the components;
 * after hydration the browser loads the dictionary and shows its values. The two must be the same text.
 */

type Dictionary = Record<string, string>;
const EN = en as Dictionary;
const LT = lt as Dictionary;

const PAGES: Array<[string, () => ReactElement, string, boolean]> = [
  ['/advisory', () => <AdvisoryPage />, 'Async technical advice for startup founders', true],
  ['/code-health-score', () => <CodeHealthScorePage />, 'Code Health Score', false],
  ['/start-a-sprint', () => <StartASprintPage />, 'Ship your MVP in 2 weeks. Fixed price.', true],
  ['/services/code-audit', () => <CodeAuditPage />, 'Code audit: find out what is slowing your team down', true],
  ['/services/fractional-cto', () => <FractionalCTOPage />, 'Fractional CTO: technical leadership without a full-time hire', true],
  ['/services/hire-developer', () => <HireDeveloperPage />, 'Hire senior React and Node.js developers for your team', true],
  ['/services/packages', () => <ServicesPackagesPage />, 'Choose the right software engineering package', false],
];

function html(page: () => ReactElement, language: 'en' | 'lt', translations: Dictionary): string {
  return renderToString(
    <LanguageProvider initialLanguage={language} criticalTranslations={translations}>
      {page()}
    </LanguageProvider>
  );
}

/** Text of an HTML fragment: tags dropped, React's entity escapes undone. */
function text(fragment: string): string {
  return fragment
    .replace(/<[^>]+>/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

const h1Of = (page: string): string[] => [...page.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => text(m[1] ?? ''));

describe.each(PAGES)('%s', (_path, page, h1, hasFaq) => {
  const server = html(page, 'en', getCriticalTranslations(EN));

  it('shows the same text in the server HTML as after the dictionary loads', () => {
    expect(html(page, 'en', EN)).toBe(server);
  });

  it(`has one h1: "${h1}"`, () => {
    expect(h1Of(server)).toEqual([h1]);
  });

  it('has no en or em dash in its text', () => {
    const scripts = [...server.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1] ?? '');
    expect(`${text(server)} ${scripts.join(' ')}`).not.toMatch(/[\u2013\u2014]/);
  });

  it(hasFaq ? 'marks up its visible FAQ as FAQPage' : 'has no FAQPage', () => {
    const faqs = [...server.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map((m) => JSON.parse(m[1] ?? '{}') as { '@type'?: string; mainEntity?: Array<{ name: string; acceptedAnswer: { text: string } }> })
      .filter((node) => node['@type'] === 'FAQPage');
    if (!hasFaq) {
      expect(faqs).toEqual([]);
      return;
    }
    expect(faqs).toHaveLength(1);
    const visible = [...server.matchAll(/<div class="qa-item"><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/div>/g)].map((m) => [
      text(m[1] ?? ''),
      text(m[2] ?? ''),
    ]);
    expect(visible.length).toBeGreaterThanOrEqual(3);
    expect(faqs[0]?.mainEntity?.map((q) => [q.name, q.acceptedAnswer.text])).toEqual(visible);
  });

  it('shows a Lithuanian h1 to visitors whose language is Lithuanian', () => {
    const [heading] = h1Of(html(page, 'lt', LT));
    expect(heading).not.toBe(h1);
  });
});

/** The links of a page as [text, address] */
const linksOf = (page: string): string[][] =>
  [...page.matchAll(/<a [^>]*?href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => [text(m[2] ?? ''), m[1] ?? '']);

it('links the packages that have their own page to it', () => {
  expect(linksOf(html(() => <ServicesPackagesPage />, 'en', EN))).toEqual(
    expect.arrayContaining([
      ['Code Health Audit', '/services/code-audit'],
      ['Engineering Partner Retainer', '/services/hire-developer'],
      ['Fractional CTO', '/services/fractional-cto'],
    ])
  );
});

it('says on the hire-a-developer page where each engagement link leads, in both languages', () => {
  expect(linksOf(html(() => <HireDeveloperPage />, 'en', EN))).toEqual(
    expect.arrayContaining([
      ['Learn more about Sprint-in-a-Box', '/start-a-sprint'],
      ['Learn more about the Engineering Partner Retainer', '/services/packages#engineering-partner-retainer'],
    ])
  );
  expect(linksOf(html(() => <HireDeveloperPage />, 'lt', LT))).toEqual(
    expect.arrayContaining([
      ['Daugiau apie „Sprint-in-a-Box“', '/start-a-sprint'],
      ['Daugiau apie inžinerijos partnerio abonementą', '/services/packages#engineering-partner-retainer'],
    ])
  );
});

/**
 * Google had not indexed the code audit, fractional CTO, hire-a-developer and packages pages by 17 Dec 2026. Each now
 * links, in its text, to the related engineering pages and articles, so every one of them is reached from several.
 */
it.each([
  [
    '/services/code-audit',
    () => <CodeAuditPage />,
    [
      '/blog/microservices-architecture',
      '/services/ai-product-development',
      '/code-health-score',
      '/blog/code-health-audit-business-impact',
      '/start-a-sprint',
      '/services/hire-developer',
      '/services/fractional-cto',
      '/blog/refactoring-legacy-code',
      '/blog/api-design-best-practices',
      '/blog/ci-cd-pipelines',
    ],
  ],
  [
    '/services/fractional-cto',
    () => <FractionalCTOPage />,
    [
      '/advisory',
      '/services/hire-developer',
      '/services/code-audit',
      '/services/ai-strategy',
      '/blog/microservices-architecture',
      '/blog/ai-in-software-development',
    ],
  ],
  [
    '/services/hire-developer',
    () => <HireDeveloperPage />,
    ['/blog/ci-cd-pipelines', '/blog/test-driven-development', '/services/ai-product-development', '/services/fractional-cto'],
  ],
  [
    '/services/packages',
    () => <ServicesPackagesPage />,
    ['/services/code-audit', '/start-a-sprint', '/services/hire-developer', '/services/fractional-cto', '/advisory', '/blog/ci-cd-pipelines'],
  ],
  ['/advisory', () => <AdvisoryPage />, ['/services/fractional-cto', '/services/code-audit']],
  ['/start-a-sprint', () => <StartASprintPage />, ['/blog/what-to-expect-2-week-sprint', '/services/hire-developer']],
  ['/code-health-score', () => <CodeHealthScorePage />, ['/services/code-audit', '/blog/code-health-audit-business-impact']],
] as const)('%s links the related pages in its text, in both languages', (_path, page, targets) => {
  for (const [language, dictionary] of [['en', EN], ['lt', LT]] as const) {
    const hrefs = linksOf(html(page, language, dictionary)).map(([, href]) => href);
    for (const target of targets) expect(hrefs).toContain(target);
  }
});

it('promises the NDA before any code or data, in both languages', () => {
  const nda: Array<[() => ReactElement, RegExp, RegExp]> = [
    [() => <HireDeveloperPage />, /non-disclosure agreement before we receive code or data/, /Prieš gaudami kodą ar duomenis pasirašome konfidencialumo sutartį/],
    [() => <FractionalCTOPage />, /We sign a non-disclosure agreement first\. In the first one to two weeks/, /Pirmiausia pasirašome konfidencialumo sutartį\. Per pirmąsias/],
    [() => <CodeAuditPage />, /We sign a non-disclosure agreement first\. Then you give us read-only access/, /Pirmiausia pasirašome konfidencialumo sutartį\. Tada suteikiate/],
  ];
  for (const [page, english, lithuanian] of nda) {
    expect(text(html(page, 'en', EN))).toMatch(english);
    expect(text(html(page, 'lt', LT))).toMatch(lithuanian);
  }
});

it('offers free calls of 30 minutes, the length of the booking page, in both languages', () => {
  for (const dictionary of [EN, LT]) {
    const short = Object.entries(dictionary).filter(([, value]) => /\b15[- ]?min/.test(value));
    expect(short).toEqual([]);
  }
  for (const [page] of [[() => <AdvisoryPage />], [() => <CodeAuditPage />], [() => <CodeHealthScorePage />]] as const) {
    expect(html(page, 'en', EN)).not.toMatch(/\b15[- ]?min/);
  }
});

it('says on the code audit page what /security says about client material, in both languages', () => {
  const audit = (dictionary: Dictionary, lang: 'en' | 'lt'): string => text(html(() => <CodeAuditPage />, lang, dictionary));
  expect(audit(EN, 'en')).toContain('we delete or return your material, as you choose, except what the law requires us to keep');
  expect(audit(LT, 'lt')).toContain('ištriname arba grąžiname, kaip pasirinksite, išskyrus tai, ką privalome saugoti pagal teisės aktus');
  expect(audit(EN, 'en')).not.toMatch(/encrypted/);
  expect(audit(LT, 'lt')).not.toMatch(/šifruojam/);
});

it('describes the retainer on /advisory as the packages page does, in both languages', () => {
  expect(EN['packages.retainer.include1']).toBe('Dedicated senior engineer, 3 to 5 days/week');
  expect(EN['advisory.faq.a4']).toMatch(/dedicated senior engineer, 3 to 5 days a week/);
  expect(LT['packages.retainer.include1']).toBe('Skirtas vyresnysis inžinierius, 3-5 dienos/savaitę');
  expect(LT['advisory.faq.a4']).toMatch(/3-5 dienas per savaitę dirba jums skirtas vyresnysis inžinierius/);
});

it('gives CTO-in-a-Box and Fractional CTO different h1s', () => {
  expect(PAGES[0]?.[2]).not.toBe(PAGES[4]?.[2]);
});

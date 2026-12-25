import { render, within } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { LanguageProvider } from '@/lib/LanguageContext';
import { isBilingualPath } from '@/lib/localize';
import { BLOG_POSTS, PAGES } from '@/lib/seo/data';
import Page, { generateMetadata } from './page';
import { PAGE_IDS } from './GlossaryPage';
import { GLOSSARY_LINK_TARGETS } from './structure';
import {
  GLOSSARY_CONTENT,
  GLOSSARY_PAGE_KEY,
  GLOSSARY_SECTIONS,
  GLOSSARY_TERM_IDS,
  TERM_LINKS,
  alternateNames,
  glossaryIndex,
} from '.';
import { glossarySchemas, termUrl } from './seo';
import type { GlossaryLang } from './types';

expect.extend(toHaveNoViolations);

jest.mock('@/lib/LanguageContext');

const SITE = 'https://www.maxwellsoftwaresolutions.com';
const LANGS = ['en', 'lt'] as const;
const DASHES = /[\u2013\u2014]/;

/** Words of a text: whitespace-separated runs with at least one letter or digit ("2016/679" and "m." count) */
const words = (text: string): number => text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;

async function renderGlossary(lang: GlossaryLang): Promise<ReturnType<typeof render>> {
  const element = await Page({ params: Promise.resolve({ lang }) });
  return render(<LanguageProvider initialLanguage={lang}>{element}</LanguageProvider>);
}

function jsonLd(container: HTMLElement): Array<Record<string, unknown>> {
  return Array.from(container.querySelectorAll('script[type="application/ld+json"]')).map(
    (script) => JSON.parse(script.textContent ?? '{}') as Record<string, unknown>
  );
}

describe('AI glossary content', () => {
  it('has 30 to 40 terms in 4 to 6 sections, each term in one section only', () => {
    expect(GLOSSARY_SECTIONS.length).toBeGreaterThanOrEqual(4);
    expect(GLOSSARY_SECTIONS.length).toBeLessThanOrEqual(6);
    expect(GLOSSARY_TERM_IDS.length).toBeGreaterThanOrEqual(30);
    expect(GLOSSARY_TERM_IDS.length).toBeLessThanOrEqual(40);
    expect(new Set(GLOSSARY_TERM_IDS).size).toBe(GLOSSARY_TERM_IDS.length);
  });

  it('gives every term and section an anchor of lower-case words and hyphens that no other element uses', () => {
    const ids = [...GLOSSARY_SECTIONS.map((section) => section.id), ...GLOSSARY_TERM_IDS, ...Object.values(PAGE_IDS)];
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(LANGS)('%s: every definition is 30 to 70 words', (lang) => {
    const outside = GLOSSARY_TERM_IDS.map((id) => [id, words(GLOSSARY_CONTENT[lang].terms[id].definition)] as const).filter(
      ([, count]) => count < 30 || count > 70
    );
    expect(outside).toEqual([]);
  });

  it.each(LANGS)('%s: the intro is 60 to 100 words', (lang) => {
    const count = words(GLOSSARY_CONTENT[lang].intro.join(' '));
    expect(count).toBeGreaterThanOrEqual(60);
    expect(count).toBeLessThanOrEqual(100);
  });

  it.each(LANGS)('%s: every term has a question that ends with a question mark', (lang) => {
    for (const id of GLOSSARY_TERM_IDS) expect(GLOSSARY_CONTENT[lang].terms[id].ask).toMatch(/\?$/);
  });

  it.each(LANGS)('%s: has no en or em dash anywhere', (lang) => {
    expect(JSON.stringify(GLOSSARY_CONTENT[lang])).not.toMatch(DASHES);
  });

  it.each(LANGS)('%s: every alternate name appears in the text the page shows', (lang) => {
    for (const id of GLOSSARY_TERM_IDS) {
      const term = GLOSSARY_CONTENT[lang].terms[id];
      const visible = `${term.term} ${term.english ?? ''} ${term.definition}`.toLowerCase();
      for (const name of alternateNames(term)) expect(`${id}: ${visible}`).toContain(name.toLowerCase());
    }
  });

  it('shows English terms in brackets on the Lithuanian page only', () => {
    expect(GLOSSARY_TERM_IDS.filter((id) => GLOSSARY_CONTENT.en.terms[id].english)).toEqual([]);
    expect(GLOSSARY_TERM_IDS.filter((id) => GLOSSARY_CONTENT.lt.terms[id].english).length).toBeGreaterThan(10);
  });

  it('links every term to one or two service pages or AI posts that exist in both languages, and uses all of them', () => {
    const bilingual = new Set(
      [...Object.values(PAGES), ...Object.values(BLOG_POSTS)].filter((page) => page.lt).map((page) => page.canonical)
    );
    for (const id of GLOSSARY_TERM_IDS) {
      expect(TERM_LINKS[id].length).toBeGreaterThanOrEqual(1);
      expect(TERM_LINKS[id].length).toBeLessThanOrEqual(2);
      for (const href of TERM_LINKS[id]) {
        expect(bilingual.has(href)).toBe(true);
        expect(isBilingualPath(href)).toBe(true);
      }
    }
    const used = new Set(Object.values(TERM_LINKS).flat());
    expect(GLOSSARY_LINK_TARGETS.filter((href) => !used.has(href))).toEqual([]);
  });

  it.each(LANGS)('%s: cites the official texts of the AI Act, its 2026 amendment and the GDPR', (lang) => {
    const urls = GLOSSARY_CONTENT[lang].sources.items.map((source) => source.url);
    expect(urls).toEqual(
      expect.arrayContaining([
        'https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
        'https://eur-lex.europa.eu/eli/reg/2026/1744/oj',
        'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      ])
    );
    expect(new Set(urls).size).toBe(urls.length);
    for (const url of urls) expect(url).toMatch(/^https:\/\//);
  });

  it.each(LANGS)('%s: the A to Z list holds every term once, in the order of the page language', (lang) => {
    const index = glossaryIndex(lang);
    expect(index.map((entry) => entry.id).sort()).toEqual([...GLOSSARY_TERM_IDS].sort());
    const collator = new Intl.Collator(lang, { sensitivity: 'base' });
    for (let i = 1; i < index.length; i += 1) {
      expect(collator.compare(index[i - 1]!.term, index[i]!.term)).toBeLessThanOrEqual(0);
    }
  });
});

describe('AI glossary page', () => {
  it('is a bilingual page in the registry', () => {
    const page = PAGES[GLOSSARY_PAGE_KEY];
    expect(page?.canonical).toBe('/ai-glossary');
    expect(page?.lt).toBeDefined();
    expect(isBilingualPath('/ai-glossary')).toBe(true);
  });

  it.each(LANGS)('%s: is its own canonical and names both versions', async (lang) => {
    const meta = await generateMetadata({ params: Promise.resolve({ lang }) });
    expect(meta.alternates?.canonical).toBe(lang === 'lt' ? `${SITE}/ai-glossary?lang=lt` : `${SITE}/ai-glossary`);
    expect(meta.alternates?.languages).toEqual({
      en: `${SITE}/ai-glossary`,
      lt: `${SITE}/ai-glossary?lang=lt`,
      'x-default': `${SITE}/ai-glossary`,
    });
  });

  it.each(LANGS)('%s: names the author of the byline in the head, linked to the About page', async (lang) => {
    const meta = await generateMetadata({ params: Promise.resolve({ lang }) });
    expect(meta.authors).toEqual([{ name: 'Mantas Maxwell Brasiunas', url: `${SITE}/about#mantas-maxwell-brasiunas` }]);
  });

  it.each(LANGS)('%s: shows the H1, the byline and every term as an H3 <dfn> under its anchor', async (lang) => {
    const { container, getByRole } = await renderGlossary(lang);
    const content = GLOSSARY_CONTENT[lang];
    expect(getByRole('heading', { level: 1 })).toHaveTextContent(content.h1);
    expect(getByRole('link', { name: 'Mantas Maxwell Brasiunas' })).toHaveAttribute(
      'href',
      lang === 'lt' ? '/about?lang=lt#mantas-maxwell-brasiunas' : '/about#mantas-maxwell-brasiunas'
    );
    for (const id of GLOSSARY_TERM_IDS) {
      const entry = container.querySelector(`[id="${id}"]`) as HTMLElement | null;
      expect(entry).not.toBeNull();
      expect(entry!.querySelector('h3 dfn')).toHaveTextContent(content.terms[id].term);
      expect(entry!).toHaveTextContent(content.terms[id].definition);
    }
    const allTerms = getByRole('navigation', { name: content.labels.allTerms });
    expect(within(allTerms).getAllByRole('link')).toHaveLength(GLOSSARY_TERM_IDS.length);
  });

  it.each(LANGS)('%s: term links lead to the service pages and articles in the same language', async (lang) => {
    const { container } = await renderGlossary(lang);
    for (const id of GLOSSARY_TERM_IDS) {
      const hrefs = Array.from(container.querySelectorAll(`[id="${id}"] a`)).map((a) => a.getAttribute('href'));
      expect(hrefs).toEqual(TERM_LINKS[id].map((href) => (lang === 'lt' ? `${href}?lang=lt` : href)));
    }
  });

  it.each(LANGS)('%s: JSON-LD has the breadcrumb, the WebPage and one DefinedTerm per term, as shown', async (lang) => {
    const { container } = await renderGlossary(lang);
    const nodes = jsonLd(container);
    expect(nodes.map((node) => node['@type'])).toEqual(['BreadcrumbList', 'WebPage', 'DefinedTermSet']);
    expect(nodes).toEqual(JSON.parse(JSON.stringify(glossarySchemas(lang))));

    const [, webPage, termSet] = nodes as [Record<string, unknown>, Record<string, unknown>, Record<string, unknown>];
    const url = lang === 'lt' ? `${SITE}/ai-glossary?lang=lt` : `${SITE}/ai-glossary`;
    expect(webPage['@id']).toBe(`${url}#webpage`);
    expect(webPage.mainEntity).toEqual({ '@id': `${url}#terms` });
    expect(webPage[lang === 'lt' ? 'translationOfWork' : 'workTranslation']).toBeDefined();
    expect(termSet['@id']).toBe(`${url}#terms`);
    expect(termSet.inLanguage).toBe(lang);

    const terms = termSet.hasDefinedTerm as Array<Record<string, unknown>>;
    expect(terms).toHaveLength(GLOSSARY_TERM_IDS.length);
    GLOSSARY_TERM_IDS.forEach((id, index) => {
      const shown = GLOSSARY_CONTENT[lang].terms[id];
      expect(terms[index]).toMatchObject({
        '@type': 'DefinedTerm',
        '@id': termUrl(lang, id),
        url: `${url}#${id}`,
        name: shown.term,
        description: shown.definition,
        inDefinedTermSet: { '@id': `${url}#terms` },
      });
    });
  });

  it.each(LANGS)('%s: has no accessibility violations', async (lang) => {
    const { container } = await renderGlossary(lang);
    expect(await axe(container)).toHaveNoViolations();
  });
});

import { existsSync, readFileSync } from 'fs';
import { join } from 'path';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import { LanguageProvider } from '@/lib/LanguageContext';
import { BILINGUAL_PATHS, localizedHref } from '@/lib/localize';
import { BLOG_POSTS, PAGES, SERVICES } from '@/lib/seo/data';
import { GLOSSARY_TERM_IDS } from '../../ai-glossary';
import { AI_POST_CONTENT } from '../../blog/ai-posts';
import { HUB_CONTENT } from '../hub-content';
import {
  SERVICE_PAGE_ANCHOR,
  SERVICE_PAGE_CONTENT,
  SERVICE_PAGE_CTA,
  SERVICE_PAGE_SLUGS,
  SERVICE_PAGE_TEXT,
  inlineText,
  servicePageKey,
  type ServicePageLang,
  type ServicePageSlug,
} from '.';
import type { Block, Inline } from './types';
import CustomAiSolutionsPage, { generateMetadata as customAiSolutionsMetadata } from '../custom-ai-solutions/page';
import AiAgentsPage, { generateMetadata as aiAgentsMetadata } from '../ai-agents/page';
import ProcessAutomationPage, { generateMetadata as processAutomationMetadata } from '../process-automation/page';
import DocumentCheckingPage, { generateMetadata as documentCheckingMetadata } from '../document-checking/page';
import AiStrategyPage, { generateMetadata as aiStrategyMetadata } from '../ai-strategy/page';
import AiProductDevelopmentPage, { generateMetadata as aiProductDevelopmentMetadata } from '../ai-product-development/page';
import AiTrainingPage, { generateMetadata as aiTrainingMetadata } from '../ai-training/page';
import InvoiceCheckingPage, { generateMetadata as invoiceCheckingMetadata } from '../invoice-checking/page';

expect.extend(toHaveNoViolations);

// LocalLink reads the page language from the provider; the mock provider takes it as initialLanguage
jest.mock('@/lib/LanguageContext');

type PageProps = { params: Promise<{ lang: string }> };
type PageModule = [(props: PageProps) => Promise<ReactElement>, (props: PageProps) => Promise<Metadata>];

const PAGE_MODULES: Record<ServicePageSlug, PageModule> = {
  'custom-ai-solutions': [CustomAiSolutionsPage, customAiSolutionsMetadata],
  'ai-agents': [AiAgentsPage, aiAgentsMetadata],
  'process-automation': [ProcessAutomationPage, processAutomationMetadata],
  'document-checking': [DocumentCheckingPage, documentCheckingMetadata],
  'ai-strategy': [AiStrategyPage, aiStrategyMetadata],
  'ai-product-development': [AiProductDevelopmentPage, aiProductDevelopmentMetadata],
  'ai-training': [AiTrainingPage, aiTrainingMetadata],
  'invoice-checking': [InvoiceCheckingPage, invoiceCheckingMetadata],
};

const SITE = 'https://www.maxwellsoftwaresolutions.com';
const LANGS: ServicePageLang[] = ['en', 'lt'];
const DASHES = /[–—]/;
const CASES = SERVICE_PAGE_SLUGS.flatMap((slug) => LANGS.map((lang) => [slug, lang] as const));

/** The owner's rule of what is free (CONTEXT.md, 10 Dec 2026), the same sentence on every page */
const FREE_RULE: Record<ServicePageLang, string> = {
  en: 'The first call and a written note on one sample set are free; the pilot is paid.',
  lt: 'Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.',
};

// Training has no sample set, so only the first call applies (owner, 18 Dec 2026): the AI training page says this instead
const TRAINING_FREE_RULE: Record<ServicePageLang, string> = { en: 'The first call is free.', lt: 'Pirmas pokalbis nemokamas.' };

async function renderPage(slug: ServicePageSlug, lang: ServicePageLang): Promise<ReturnType<typeof render>> {
  const [Page] = PAGE_MODULES[slug];
  const element = await Page({ params: Promise.resolve({ lang }) });
  return render(<LanguageProvider initialLanguage={lang}>{element}</LanguageProvider>);
}

function jsonLd(container: HTMLElement): Array<Record<string, unknown>> {
  return Array.from(container.querySelectorAll('script[type="application/ld+json"]')).map(
    (script) => JSON.parse(script.textContent ?? '{}') as Record<string, unknown>
  );
}

/** Visible text: everything except the structured data and the notes only screen readers get, whitespace collapsed */
function visibleText(container: HTMLElement): string {
  const copy = container.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('script, .sr-only').forEach((node) => node.remove());
  return (copy.textContent ?? '').replace(/\s+/g, ' ');
}

const plain = (runs: readonly Inline[]): string =>
  runs.map((run) => (typeof run === 'string' ? run : 'strong' in run ? run.strong : run.link)).join('');

/** Every paragraph, list item and caption of a page version, as plain text */
function allText(slug: ServicePageSlug, lang: ServicePageLang): string[] {
  const content = SERVICE_PAGE_CONTENT[slug][lang];
  const blocks = (list: readonly Block[]): string[] =>
    list.flatMap((block) =>
      block.type === 'p'
        ? [plain(block.content)]
        : block.type === 'figure'
          ? [block.caption.replace(/\s/g, ' ')]
          : block.type === 'table'
            ? [...block.head, ...block.rows.flat()]
            : block.items.map(plain)
    );
  return [
    ...content.intro.map(plain),
    ...(content.introList ?? []).map(plain),
    ...(content.summary ? [content.summary.label, ...content.summary.items.map(plain)] : []),
    ...(content.afterSummary ?? []).map(plain),
    ...content.sections.flatMap((section) => [section.heading, ...blocks(section.blocks)]),
    ...(content.sources ? [content.sources.heading, ...content.sources.items.map((source) => source.title)] : []),
    content.cta.heading,
    ...blocks(content.cta.blocks),
  ];
}

/** Every question and answer of a page version, answers as plain text: what the page shows */
const faqText = (slug: ServicePageSlug, lang: ServicePageLang): Array<{ question: string; answer: string }> =>
  SERVICE_PAGE_CONTENT[slug][lang].faq.items.map((item) => ({ question: item.question, answer: inlineText(item.answer) }));

/** Every link written in the copy, the answers included: site paths, and sources on other sites (https) */
function copyLinks(slug: ServicePageSlug, lang: ServicePageLang): string[] {
  const content = SERVICE_PAGE_CONTENT[slug][lang];
  const runs: Inline[] = [
    ...content.intro.flat(),
    ...(content.introList ?? []).flat(),
    ...(content.summary?.items.flat() ?? []),
    ...(content.afterSummary?.flat() ?? []),
    ...[...content.sections.flatMap((section) => section.blocks), ...content.cta.blocks].flatMap((block) =>
      block.type === 'p' ? block.content : 'items' in block ? block.items.flat() : []
    ),
    ...content.faq.items.flatMap((item) => (typeof item.answer === 'string' ? [] : item.answer)),
  ];
  return runs.flatMap((run) => (typeof run !== 'string' && 'href' in run ? [run.href] : []));
}

describe('service page registry', () => {
  it.each(SERVICE_PAGE_SLUGS)('%s: the registry entry holds the reviewed title and description in both languages', (slug) => {
    const key = servicePageKey(slug);
    const page = PAGES[key]!;
    expect(page.canonical).toBe(`/services/${slug}`);
    expect(SERVICES[SERVICE_PAGE_ANCHOR[slug]].pageKey).toBe(key);
    expect(page.title).toBe(SERVICE_PAGE_CONTENT[slug].en.metaTitle);
    expect(page.description).toBe(SERVICE_PAGE_CONTENT[slug].en.metaDescription);
    expect(page.lt).toEqual({
      title: SERVICE_PAGE_CONTENT[slug].lt.metaTitle,
      description: SERVICE_PAGE_CONTENT[slug].lt.metaDescription,
    });
    expect(BILINGUAL_PATHS.has(page.canonical)).toBe(true);
  });

  it('uses the keys the plan fixed', () => {
    expect(SERVICE_PAGE_SLUGS.map(servicePageKey)).toEqual([
      'customAiSolutions',
      'aiAgents',
      'processAutomation',
      'documentChecking',
      'aiStrategy',
      'aiProductDevelopment',
      'aiTraining',
      'invoiceChecking',
    ]);
  });

  it('labels the contact button as the hub section does wherever the hub section leads to /contact', () => {
    for (const slug of SERVICE_PAGE_SLUGS) {
      for (const lang of LANGS) {
        const section = HUB_CONTENT[lang].sections.find((item) => item.id === SERVICE_PAGE_ANCHOR[slug]);
        if (!section) {
          // AI training and invoice checking have no hub section of their own: the AI strategy section and the section of
          // the core service a page is part of (document checking) link them beside their call to action
          const parent = SERVICES[SERVICE_PAGE_ANCHOR[slug]].partOf ?? 'ai-strategy';
          const more = HUB_CONTENT[lang].sections.find((item) => item.id === parent)!.more ?? [];
          expect(more.map((link) => link.href)).toContain(`/services/${slug}`);
          continue;
        }
        if (section.cta.href === '/contact') expect(SERVICE_PAGE_CTA[slug][lang]).toBe(section.cta.text);
        // and the hub links the page itself
        expect(section.page.href).toBe(`/services/${slug}`);
      }
    }
  });

  it('links AI training from the training question of the AI strategy page, in both languages', () => {
    for (const lang of LANGS) {
      const links = SERVICE_PAGE_CONTENT['ai-strategy'][lang].faq.items.flatMap((item) =>
        typeof item.answer === 'string' ? [] : item.answer.flatMap((run) => (typeof run !== 'string' && 'href' in run ? [run.href] : []))
      );
      expect(links).toEqual(['/services/ai-training']);
    }
  });
});

describe.each(CASES)('/services/%s (%s)', (slug, lang) => {
  const content = SERVICE_PAGE_CONTENT[slug][lang];
  const path = `/services/${slug}${lang === 'lt' ? '?lang=lt' : ''}`;
  const url = `${SITE}${path}`;

  it('has one H1, the reviewed one, and no skipped heading level', async () => {
    const { container } = await renderPage(slug, lang);
    const h1s = container.querySelectorAll('h1');
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(content.h1);
    const levels = Array.from(container.querySelectorAll('h1, h2, h3, h4, h5, h6')).map((h) => Number(h.tagName[1]));
    levels.forEach((level, i) => {
      if (i > 0) expect(level - levels[i - 1]!).toBeLessThanOrEqual(1);
    });
    expect(levels).not.toContain(4);
  });

  it('shows every word of the reviewed copy in the server-rendered page', async () => {
    const { container } = await renderPage(slug, lang);
    const text = visibleText(container);
    for (const piece of allText(slug, lang)) expect(text).toContain(piece);
    for (const item of faqText(slug, lang)) {
      expect(text).toContain(item.question);
      expect(text).toContain(item.answer);
    }
    if (slug === 'ai-training') {
      expect(text).toContain(TRAINING_FREE_RULE[lang]);
      expect(text).not.toContain(FREE_RULE[lang]);
    } else expect(text).toContain(FREE_RULE[lang]);
    // more than 800 words on the page, in each language (scorecard 9b)
    expect(text.split(' ').filter(Boolean).length).toBeGreaterThan(800);
  });

  it('shows the FAQ, and the FAQPage structured data says exactly what the page shows', async () => {
    const { container } = await renderPage(slug, lang);
    const faq = container.querySelector('section#faq') as HTMLElement;
    const visible = Array.from(faq.querySelectorAll('.qa-item')).map((item) => ({
      question: item.querySelector('h3')!.textContent,
      // Without the hidden "opens in a new tab" note of a source link
      answer: Array.from(item.querySelector('p')!.childNodes, (node) => (node.firstChild ?? node).textContent).join(''),
    }));
    expect(visible).toEqual(faqText(slug, lang));
    const faqPage = jsonLd(container).find((node) => node['@type'] === 'FAQPage') as {
      '@id': string;
      inLanguage: string;
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    };
    expect(faqPage['@id']).toBe(`${url}#faq`);
    expect(faqPage.inLanguage).toBe(lang);
    expect(faqPage.mainEntity.map((q) => ({ question: q.name, answer: q.acceptedAnswer.text }))).toEqual(visible);
    expect(jsonLd(container).filter((node) => node['@type'] === 'FAQPage')).toHaveLength(1);
  });

  it('links only pages that exist, in the page language, and leads to the contact page', async () => {
    const { container } = await renderPage(slug, lang);
    const links = Array.from(container.querySelectorAll('a'));
    const hrefs = links.map((link) => link.getAttribute('href') ?? '');
    const registry = new Set([...Object.values(PAGES), ...Object.values(BLOG_POSTS)].map((page) => page.canonical));
    const written = copyLinks(slug, lang);
    for (const [index, href] of hrefs.entries()) {
      if (href.startsWith('https://')) {
        // another site: only the sources the copy cites, opened in a new tab
        expect([...written, ...(content.sources?.items.map((source) => source.url) ?? [])]).toContain(href);
        expect(links[index]).toHaveAttribute('target', '_blank');
        expect(links[index]!.getAttribute('rel')).toBe('noopener noreferrer');
        continue;
      }
      expect(href.startsWith('/')).toBe(true);
      const target = href.replace(/[?#].*$/, '');
      const hash = href.includes('#') ? href.slice(href.indexOf('#') + 1) : '';
      // a page of the registry with its route file: an app page under src/app/[lang]
      expect(registry.has(target)).toBe(true);
      expect(existsSync(join(process.cwd(), 'src', 'app', '[lang]', target, 'page.tsx'))).toBe(true);
      // the Lithuanian version links Lithuanian versions, the English one plain paths
      expect(href).toBe(localizedHref(hash ? `${target}#${hash}` : target, lang));
      // a link to a part of a page leads to an id that page has: a glossary term or a heading of the post's version
      if (hash && target === '/ai-glossary') expect(GLOSSARY_TERM_IDS).toContain(hash);
      else if (hash) {
        const post = AI_POST_CONTENT[target.replace('/blog/', '') as keyof typeof AI_POST_CONTENT][lang];
        expect(post.body.some((block) => 'id' in block && block.id === hash)).toBe(true);
      }
    }
    // every link written in the copy is on the page
    for (const href of written) expect(hrefs).toContain(localizedHref(href, lang));
    // the contact button at the top and in the closing band
    const contact = localizedHref('/contact', lang);
    const buttons = Array.from(container.querySelectorAll('a.btn'));
    expect(buttons.map((button) => [button.getAttribute('href'), button.textContent])).toEqual([
      [contact, SERVICE_PAGE_CTA[slug][lang]],
      [contact, SERVICE_PAGE_CTA[slug][lang]],
    ]);
    // the related services and the hub
    expect(hrefs).toContain(localizedHref('/services', lang));
  });

  it('emits the breadcrumb Home > Services > page, the WebPage and the Service node', async () => {
    const { container } = await renderPage(slug, lang);
    const nodes = jsonLd(container);
    const breadcrumb = nodes.find((node) => node['@type'] === 'BreadcrumbList') as {
      '@id': string;
      itemListElement: Array<{ name: string; item: string }>;
    };
    const service = nodes.find((node) => node['@type'] === 'Service') as Record<string, unknown>;
    const serviceName = SERVICES[SERVICE_PAGE_ANCHOR[slug]][lang].name;
    expect(breadcrumb['@id']).toBe(`${url}#breadcrumb`);
    expect(breadcrumb.itemListElement.map((item) => [item.name, item.item])).toEqual(
      lang === 'lt'
        ? [
            ['Pradžia', `${SITE}/?lang=lt`],
            ['Paslaugos', `${SITE}/services?lang=lt`],
            [serviceName, url],
          ]
        : [
            ['Home', `${SITE}/`],
            ['Services', `${SITE}/services`],
            [serviceName, url],
          ]
    );
    const page = PAGES[servicePageKey(slug)]!;
    const webPage = nodes.find((node) => node['@type'] === 'WebPage') as Record<string, unknown>;
    // The page's own picture where it shows one, else the share image of this version
    const figure = content.sections.flatMap((section) => section.blocks).find((block) => block.type === 'figure');
    expect(webPage).toMatchObject({
      '@id': `${url}#webpage`,
      url,
      name: `${lang === 'lt' ? page.lt!.title : page.title} | Maxwell`,
      description: lang === 'lt' ? page.lt!.description : page.description,
      inLanguage: lang,
      breadcrumb: { '@id': `${url}#breadcrumb` },
      mainEntity: { '@id': `${SITE}/#service-${SERVICE_PAGE_ANCHOR[slug]}` },
      primaryImageOfPage: figure
        ? { '@type': 'ImageObject', url: `${SITE}${figure.src}`, width: figure.width, height: figure.height }
        : { '@type': 'ImageObject', url: `${SITE}/og/${lang}/services-${slug}.png`, width: 1200, height: 630 },
    });
    expect(service).toMatchObject({
      '@id': `${SITE}/#service-${SERVICE_PAGE_ANCHOR[slug]}`,
      name: serviceName,
      url,
      provider: { '@id': `${SITE}/#organization` },
    });
    // a service that is part of a core service names it, and gives its languages through the contact page
    const { partOf, availableLanguage } = SERVICES[SERVICE_PAGE_ANCHOR[slug]];
    if (partOf) expect(service.isRelatedTo).toEqual({ '@id': `${SITE}/#service-${partOf}` });
    else expect(service).not.toHaveProperty('isRelatedTo');
    if (availableLanguage) {
      expect(service.availableChannel).toEqual({
        '@type': 'ServiceChannel',
        serviceUrl: `${SITE}${localizedHref('/contact', lang)}`,
        availableLanguage: [...availableLanguage],
      });
    } else expect(service).not.toHaveProperty('availableChannel');
    expect(nodes.map((node) => node['@type'])).toEqual(['BreadcrumbList', 'WebPage', 'Service', 'FAQPage']);
  });

  it('takes its metadata from the registry: own canonical, hreflang en, lt and x-default, og:locale', async () => {
    const [, generateMetadata] = PAGE_MODULES[slug];
    const metadata = await generateMetadata({ params: Promise.resolve({ lang }) });
    const page = PAGES[servicePageKey(slug)]!;
    expect(metadata.title).toBe(lang === 'lt' ? page.lt!.title : page.title);
    expect(metadata.description).toBe(lang === 'lt' ? page.lt!.description : page.description);
    expect(metadata.alternates?.canonical).toBe(url);
    expect(metadata.alternates?.languages).toEqual({
      en: `${SITE}/services/${slug}`,
      lt: `${SITE}/services/${slug}?lang=lt`,
      'x-default': `${SITE}/services/${slug}`,
    });
    expect(metadata.openGraph).toMatchObject({ url, locale: lang === 'lt' ? 'lt_LT' : 'en_US' });
    const title = `${String(metadata.title)} | Maxwell`;
    expect(title.length).toBeGreaterThanOrEqual(30);
    expect(title.length).toBeLessThanOrEqual(60);
    expect(String(metadata.description).length).toBeGreaterThanOrEqual(70);
    expect(String(metadata.description).length).toBeLessThanOrEqual(160);
  });

  it('carries no dashes, prices or currency amounts, and no duplicate ids', async () => {
    const { container } = await renderPage(slug, lang);
    expect(container.innerHTML).not.toMatch(DASHES);
    expect(visibleText(container)).not.toMatch(/[€$£]|\bEUR\b|\bUSD\b|\d+\s?(eur|usd)\b/i);
    const ids = Array.from(container.querySelectorAll('[id]')).map((node) => node.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('shows pictures at their real proportions, loaded when near the screen, with words for what they show', async () => {
    const { container } = await renderPage(slug, lang);
    const images = Array.from(container.querySelectorAll('img'));
    // the product screen is on the document checking page only
    expect(images).toHaveLength(slug === 'document-checking' ? 1 : 0);
    for (const image of images) {
      // a lossy WebP keeps its width and height (14 bits each) at bytes 26 and 28
      const file = readFileSync(join(process.cwd(), 'public', image.getAttribute('src')!));
      expect([file.readUInt16LE(26) & 0x3fff, file.readUInt16LE(28) & 0x3fff]).toEqual([image.width, image.height]);
      expect(image).toHaveAttribute('loading', 'lazy');
      expect(image.alt.length).toBeGreaterThan(50);
      expect(image.closest('figure')!.querySelector('figcaption')!.textContent).toBeTruthy();
    }
  });

  it('has no accessibility violations', async () => {
    const { container } = await renderPage(slug, lang);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe.each(LANGS)('/services/invoice-checking (%s): the parts only this page has', (lang) => {
  const content = SERVICE_PAGE_CONTENT['invoice-checking'][lang];
  const english = SERVICE_PAGE_CONTENT['invoice-checking'].en;

  it('shows the "In short" box under the contact button, with a bold label that is not a heading, then the scope paragraph', async () => {
    const { container } = await renderPage('invoice-checking', lang);
    const header = container.querySelector('header.page-head') as HTMLElement;
    const box = header.querySelector('.note') as HTMLElement;
    expect(box.querySelector('strong')!.textContent).toBe(content.summary!.label);
    expect(box.querySelector('h2, h3')).toBeNull();
    expect(Array.from(box.querySelectorAll('li'), (item) => item.textContent)).toEqual(content.summary!.items.map(inlineText));
    expect(content.summary!.items).toHaveLength(5);
    // the lead, the contact button, the box and the scope paragraph, in that order
    const lead = header.querySelector('p.lead')!;
    const button = header.querySelector('a.btn')!;
    const scope = box.nextElementSibling as HTMLElement;
    expect(lead.compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(button.compareDocumentPosition(box) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(scope.textContent).toBe(inlineText(content.afterSummary![0]!));
    expect(scope.querySelector('a')).toHaveAttribute('href', localizedHref('/services/document-checking', lang));
  });

  it('lists its sources after the FAQ and before the closing band, each opening in a new tab', async () => {
    const { container } = await renderPage('invoice-checking', lang);
    const heading = container.querySelector('h2#sources') as HTMLElement;
    expect(heading.textContent).toBe(lang === 'lt' ? 'Šaltiniai' : 'Sources');
    const section = heading.closest('section')!;
    const faq = container.querySelector('section#faq')!;
    const band = container.querySelector('section.band')!;
    expect(faq.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(section.compareDocumentPosition(band) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const links = Array.from(section.querySelectorAll('a'));
    expect(links.map((link) => link.getAttribute('href'))).toEqual(content.sources!.items.map((source) => source.url));
    for (const link of links) {
      expect(link.getAttribute('href')).toMatch(/^https:\/\//);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
      expect(link.querySelector('.sr-only')!.textContent).toBe(` ${SERVICE_PAGE_TEXT[lang].newTab}`);
    }
    // 15 sources, each address listed once, as many in both languages (the Lithuanian version cites Lithuanian EU texts)
    const urls = content.sources!.items.map((source) => source.url);
    expect(urls).toHaveLength(15);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls).toHaveLength(english.sources!.items.length);
    // the body cites sources in the text too, each as an outside link
    expect(copyLinks('invoice-checking', lang).filter((href) => href.startsWith('https://')).length).toBeGreaterThanOrEqual(14);
  });

  it('marks the English titles of its Lithuanian source lines as English, and nothing on the English version', async () => {
    const { container } = await renderPage('invoice-checking', lang);
    const marked = Array.from(container.querySelectorAll('h2#sources ~ ul a span[lang="en"]'), (span) => span.textContent);
    if (lang === 'en') {
      expect(marked).toEqual([]);
      expect(content.sources!.items.some((source) => source.en)).toBe(false);
      return;
    }
    const englishTitles = new Map(english.sources!.items.map((source) => [source.url, source.title]));
    const expected = content.sources!.items.flatMap((source) => (source.en ? [source.en] : []));
    expect(marked).toEqual(expected);
    expect(marked.length).toBe(3);
    for (const source of content.sources!.items.filter((item) => item.en)) {
      // the words both versions cite for the same address, never a Lithuanian word
      expect(source.title.startsWith(source.en!)).toBe(true);
      expect(englishTitles.get(source.url)!.startsWith(source.en!)).toBe(true);
      expect(source.en).not.toMatch(/[ąčęėįšųūž]/i);
    }
  });

  it('dates the page by the day it went live, and its "what applies now" section by the day its facts were checked', () => {
    expect(PAGES.invoiceChecking!.modifiedTime).toBe('2026-12-22');
    const day = lang === 'lt' ? '2026 m. gruodžio 18 d.' : '18 December 2026';
    const dated = content.sections.find((section) =>
      section.blocks.some((block) => block.type === 'p' && inlineText(block.content).includes(day))
    );
    expect(dated?.id).toBe(lang === 'lt' ? 'kas-galioja-dabar-e-saskaitos-fakturos-ir-i-saf' : 'what-applies-now-e-invoicing-and-i-saf');
  });
});

describe('Lithuanian pages that link the Lithuanian guides', () => {
  it.each([
    ['invoice-checking', ['/lt/rivile-saskaitu-importas']],
    ['process-automation', ['/lt/uzsakymu-valdymas', '/lt/rivile-importas', '/lt/finvalda-importas']],
  ] as const)('%s links its guides, on the Lithuanian version only', async (slug, guides) => {
    const { container } = await renderPage(slug, 'lt');
    for (const guide of guides) expect(container.querySelectorAll(`a[href="${guide}"]`)).toHaveLength(1);
    const english = await renderPage(slug, 'en');
    for (const guide of guides) expect(english.container.querySelector(`a[href="${guide}"]`)).toBeNull();
  });
});

describe('pages that link the invoice checking page', () => {
  it.each(LANGS)('document checking (%s): the accounting answer and the related services link it, in the page language', async (lang) => {
    const { container } = await renderPage('document-checking', lang);
    const href = localizedHref('/services/invoice-checking', lang);
    const name = SERVICES['invoice-checking'][lang].name;
    const answer = Array.from(container.querySelectorAll('#faq .qa-item p')).find((p) => p.querySelector(`a[href="${href}"]`));
    expect(answer!.querySelector('a')!.textContent).toBe(name);
    const related = container.querySelector(`#${lang === 'lt' ? 'susijusios-paslaugos' : 'related-services'}`)!.closest('section')!;
    expect(Array.from(related.querySelectorAll('li a'), (link) => link.getAttribute('href'))[0]).toBe(href);
  });

  it.each(LANGS)('process automation (%s): the related services list links it, in the page language', async (lang) => {
    const { container } = await renderPage('process-automation', lang);
    const related = container.querySelector(`#${lang === 'lt' ? 'susijusios-paslaugos' : 'related-services'}`)!.closest('section')!;
    const link = Array.from(related.querySelectorAll('li a')).find(
      (item) => item.getAttribute('href') === localizedHref('/services/invoice-checking', lang)
    );
    expect(link!.textContent).toBe(SERVICES['invoice-checking'][lang].name);
  });
});

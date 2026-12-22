import { render, screen, within } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import type { ReactElement } from 'react';
import Page, { generateMetadata } from './page';
import ServicesPage from './ServicesPage';
import { HUB_CONTENT, plainText, type HubLang } from './hub-content';
import { PAGES, SERVICES, SERVICE_ANCHORS, type ServiceAnchor } from '@/lib/seo/data';

expect.extend(toHaveNoViolations);

const SITE = 'https://www.maxwellsoftwaresolutions.com';
const LANGS: HubLang[] = ['en', 'lt'];

/** The key phrase each service's H2 must hold, per language (buyer queries Q3 to Q9, Q11 to Q13) */
const KEY_PHRASES: Record<HubLang, Record<ServiceAnchor, RegExp>> = {
  en: {
    'custom-ai-solutions': /custom AI solutions/i,
    'ai-agents': /custom AI agents for business/i,
    'process-automation': /business process automation/i,
    'document-checking': /AI document checking and data extraction/i,
    'ai-strategy': /AI consultancy/i,
    'ai-products': /AI product development/i,
  },
  lt: {
    'custom-ai-solutions': /individualūs DI sprendimai/i,
    'ai-agents': /DI agentų kūrimas verslui/i,
    'process-automation': /verslo procesų automatizavimas su DI/i,
    'document-checking': /dokumentų tikrinimas ir duomenų išgavimas su DI/i,
    'ai-strategy': /DI diegimas įmonėje/i,
    'ai-products': /DI produktų kūrimas/i,
  },
};

/** Every kept engineering page, both /lt/ pages and the free tools must be linked from the hub */
const LINKED_PAGES = [
  '/services/code-audit',
  '/start-a-sprint',
  '/services/hire-developer',
  '/services/fractional-cto',
  '/advisory',
  '/services/packages',
  '/code-health-score',
  '/website-scanner',
  '/lt/sarasu-palyginimas',
  '/lt/dokumentu-sutikrinimas',
];

/** The own page of each AI service, /services/<slug> */
const SERVICE_PAGE: Record<ServiceAnchor, string> = {
  'custom-ai-solutions': '/services/custom-ai-solutions',
  'ai-agents': '/services/ai-agents',
  'process-automation': '/services/process-automation',
  'document-checking': '/services/document-checking',
  'ai-strategy': '/services/ai-strategy',
  'ai-products': '/services/ai-product-development',
};

/** Links that keep ?lang=lt on the Lithuanian hub: the bilingual pages it links, AI training and invoice checking among them */
const BILINGUAL_TARGETS = [
  '/contact',
  '/case-studies',
  ...Object.values(SERVICE_PAGE),
  '/services/ai-training',
  '/services/invoice-checking',
];

/** The page as the server renders it: structured data and the visible page */
async function renderPage(lang: HubLang): Promise<ReturnType<typeof render>> {
  const element = (await Page({ params: Promise.resolve({ lang }) })) as ReactElement;
  return render(element);
}

/** Parsed JSON-LD nodes in the rendered page */
function jsonLd(container: HTMLElement): Array<Record<string, unknown>> {
  return Array.from(container.querySelectorAll('script[type="application/ld+json"]')).map(
    (script) => JSON.parse(script.textContent ?? '{}') as Record<string, unknown>
  );
}

/** Visible text: everything except the structured data */
function visibleText(container: HTMLElement): string {
  const copy = container.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('script').forEach((node) => node.remove());
  return copy.textContent ?? '';
}

const words = (text: string): number => text.split(/\s+/).filter(Boolean).length;

/** The owner's rule of what is free (CONTEXT.md, 10 Dec 2026), the same sentence on every page */
const FREE_RULE: Record<HubLang, string> = {
  en: 'The first call and a written note on one sample set are free; the pilot is paid.',
  lt: 'Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.',
};

describe.each(LANGS)('services hub (%s)', (lang) => {
  const hub = HUB_CONTENT[lang];

  it('names what we do, for whom and where in the H1 and the opening lines', () => {
    render(<ServicesPage lang={lang} />);
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent(lang === 'en' ? 'AI services for companies in Lithuania and the EU' : 'DI paslaugos įmonėms Lietuvoje ir ES');
    expect(screen.getByText(hub.hero.lead)).toBeInTheDocument();
    expect(screen.getByText(hub.hero.location)).toHaveTextContent(/Vilni/);
  });

  it('leads with the six AI services, each its own section with the key phrase in its H2, 150+ words and its own call to action', () => {
    const { container } = render(<ServicesPage lang={lang} />);
    const h2s = screen.getAllByRole('heading', { level: 2 });
    SERVICE_ANCHORS.forEach((anchor, index) => {
      const section = container.querySelector(`section#${anchor}`) as HTMLElement;
      expect(section).not.toBeNull();
      const heading = within(section).getByRole('heading', { level: 2 });
      // the services come first, in the registry's order
      expect(h2s[index]).toBe(heading);
      expect(heading.textContent).toMatch(KEY_PHRASES[lang][anchor]);
      const body = Array.from(section.querySelectorAll('p'))
        .map((p) => p.textContent ?? '')
        .join(' ');
      expect(words(body)).toBeGreaterThanOrEqual(150);
      const buttons = Array.from(section.querySelectorAll('a.btn'));
      expect(buttons).toHaveLength(1);
      expect(buttons[0]).toHaveTextContent(hub.sections[index]!.cta.text);
    });
  });

  it('links every AI service section to the service\'s own page, in the page language', () => {
    const { container } = render(<ServicesPage lang={lang} />);
    SERVICE_ANCHORS.forEach((anchor, index) => {
      const section = container.querySelector(`section#${anchor}`) as HTMLElement;
      const page = hub.sections[index]!.page;
      expect(page.href).toBe(SERVICE_PAGE[anchor]);
      expect(PAGES[SERVICES[anchor].pageKey]!.canonical).toBe(SERVICE_PAGE[anchor]);
      const link = within(section).getByRole('link', { name: page.text });
      expect(link).toHaveAttribute('href', lang === 'lt' ? `${SERVICE_PAGE[anchor]}?lang=lt` : SERVICE_PAGE[anchor]);
      // a descriptive text, never a bare "Learn more" (Lighthouse link-text audit)
      expect(page.text).toMatch(lang === 'lt' ? /^Daugiau apie \S+/ : /^Learn more about \S+/);
    });
  });

  it('links the AI training page from the AI strategy section, in the page language', () => {
    const { container } = render(<ServicesPage lang={lang} />);
    const section = container.querySelector('section#ai-strategy') as HTMLElement;
    const link = within(section).getByRole('link', {
      name: lang === 'lt' ? 'Daugiau apie dirbtinio intelekto mokymus įmonėms' : 'Learn more about AI training for companies',
    });
    expect(link).toHaveAttribute('href', lang === 'lt' ? '/services/ai-training?lang=lt' : '/services/ai-training');
  });

  it('links the invoice checking page from the document checking section, in the page language', () => {
    const { container } = render(<ServicesPage lang={lang} />);
    const section = container.querySelector('section#document-checking') as HTMLElement;
    const link = within(section).getByRole('link', {
      name:
        lang === 'lt'
          ? 'Daugiau apie sąskaitų faktūrų skaitmenizavimą ir tikrinimą su DI'
          : 'Learn more about AI invoice processing and checking',
    });
    expect(link).toHaveAttribute('href', lang === 'lt' ? '/services/invoice-checking?lang=lt' : '/services/invoice-checking');
  });

  it('keeps the How we work heading id the footer links to, with the home page four steps', () => {
    const { container } = render(<ServicesPage lang={lang} />);
    const heading = container.querySelector('h2#process-heading');
    expect(heading).toHaveTextContent(hub.process.heading);
    const steps = heading!.closest('section')!.querySelectorAll('li.step h3');
    expect(Array.from(steps).map((step) => step.textContent)).toEqual(hub.process.steps.map((step) => step.title));
    expect(screen.getByText(hub.process.note)).toBeInTheDocument();
  });

  it('has the section ids of the plan and no duplicate ids', () => {
    const { container } = render(<ServicesPage lang={lang} />);
    for (const id of [...SERVICE_ANCHORS, 'engineering', 'faq', 'process-heading']) {
      expect(container.querySelector(`#${id}`)).not.toBeNull();
    }
    const ids = Array.from(container.querySelectorAll('[id]')).map((node) => node.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('presents the software engineering services after the AI services, with links to every engineering page and both /lt/ pages', () => {
    const { container } = render(<ServicesPage lang={lang} />);
    const engineering = container.querySelector('section#engineering') as HTMLElement;
    const lastService = container.querySelector(`section#${SERVICE_ANCHORS[SERVICE_ANCHORS.length - 1]}`)!;
    expect(lastService.compareDocumentPosition(engineering) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(engineering).getByRole('heading', { level: 2 })).toHaveTextContent(hub.engineering.heading);
    for (const card of hub.engineering.cards) {
      expect(within(engineering).getByRole('heading', { level: 3, name: card.title })).toBeInTheDocument();
    }
    const hrefs = Array.from(container.querySelectorAll('a')).map((link) => link.getAttribute('href'));
    for (const path of LINKED_PAGES) expect(hrefs).toContain(path);
  });

  it('keeps the page language on links to bilingual pages and leaves English-only and /lt/ links as they are', () => {
    const { container } = render(<ServicesPage lang={lang} />);
    const hrefs = Array.from(container.querySelectorAll('a')).map((link) => link.getAttribute('href') ?? '');
    if (lang === 'lt') {
      expect(hrefs).toContain('/contact?lang=lt');
      expect(hrefs).toContain('/case-studies?lang=lt');
      expect(hrefs).not.toContain('/contact');
      expect(hrefs).not.toContain('/case-studies');
    } else {
      expect(hrefs).toContain('/contact');
      expect(hrefs.some((href) => href.includes('lang='))).toBe(false);
    }
    // English-only and Lithuanian-only pages never get the parameter
    for (const href of hrefs.filter((h) => !BILINGUAL_TARGETS.includes(h.replace(/[?#].*$/, '')))) {
      expect(href).not.toContain('lang=');
    }
  });

  it('marks links to pages in the other language', () => {
    const { container } = render(<ServicesPage lang={lang} />);
    const text = visibleText(container);
    if (lang === 'en') {
      expect(screen.getByRole('link', { name: 'More about document checking (in Lithuanian)' })).toHaveAttribute(
        'href',
        '/lt/dokumentu-sutikrinimas'
      );
    } else {
      // every link card to an English-only page says so
      for (const card of hub.engineering.links.filter((item) => item.href && !item.href.startsWith('/lt/'))) {
        expect(plainText(card.text)).toMatch(/\(anglų k\.\)\.$/);
      }
      expect(text).toContain('Kodo būklės testas (anglų k.)');
    }
  });

  it('answers ten buyer questions, and the FAQPage structured data says exactly what the page shows', async () => {
    const { container } = await renderPage(lang);
    const faqSection = container.querySelector('#faq')!;
    const items = Array.from(faqSection.querySelectorAll('.qa-item'));
    expect(items).toHaveLength(10);
    const visible = items.map((item) => ({
      question: item.querySelector('h3')!.textContent,
      answer: item.querySelector('p')!.textContent,
    }));
    const faqPage = jsonLd(container).find((node) => node['@type'] === 'FAQPage') as {
      '@id': string;
      inLanguage: string;
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    };
    expect(faqPage['@id']).toBe(`${SITE}/services${lang === 'lt' ? '?lang=lt' : ''}#faq`);
    expect(faqPage.inLanguage).toBe(lang);
    expect(faqPage.mainEntity.map((q) => ({ question: q.name, answer: q.acceptedAnswer.text }))).toEqual(visible);
  });

  it('ends the cost answer with the owner\'s rule of what is free, word for word', () => {
    const cost = hub.faq.items[0]!.answer;
    expect(cost).toMatch(/30/);
    expect(cost.endsWith(FREE_RULE[lang])).toBe(true);
  });

  it('emits the breadcrumb, the page, the six services and the FAQ as structured data', async () => {
    const { container } = await renderPage(lang);
    const nodes = jsonLd(container);
    const path = lang === 'lt' ? '/services?lang=lt' : '/services';
    const breadcrumb = nodes.find((node) => node['@type'] === 'BreadcrumbList') as {
      itemListElement: Array<{ name: string; item: string }>;
    };
    expect(breadcrumb.itemListElement.map((item) => [item.name, item.item])).toEqual(
      lang === 'lt'
        ? [
            ['Pradžia', `${SITE}/?lang=lt`],
            ['Paslaugos', `${SITE}/services?lang=lt`],
          ]
        : [
            ['Home', `${SITE}/`],
            ['Services', `${SITE}/services`],
          ]
    );
    const webPage = nodes.find((node) => node['@type'] === 'WebPage') as Record<string, unknown>;
    expect(webPage['@id']).toBe(`${SITE}${path}#webpage`);
    expect(webPage.inLanguage).toBe(lang);
    // each Service node points at the service's own page in the page language
    const services = nodes.filter((node) => node['@type'] === 'Service') as Array<{ url: string }>;
    expect(services.map((service) => service.url)).toEqual(
      SERVICE_ANCHORS.map((anchor) => `${SITE}${SERVICE_PAGE[anchor]}${lang === 'lt' ? '?lang=lt' : ''}`)
    );
    expect(nodes.some((node) => node['@type'] === 'OfferCatalog')).toBe(true);
  });

  it('carries no dashes, prices or currency amounts', async () => {
    const { container } = await renderPage(lang);
    const all = container.innerHTML;
    expect(all).not.toMatch(/[–—]/);
    const text = visibleText(container);
    expect(text).not.toMatch(/[€$£]|\bEUR\b|\bUSD\b|\d+\s?(eur|usd)\b/i);
  });

  it('takes its title and description from the registry', async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ lang }) });
    const page = PAGES.services!;
    expect(metadata.title).toBe(lang === 'lt' ? page.lt!.title : page.title);
    expect(metadata.alternates?.canonical).toBe(`${SITE}/services${lang === 'lt' ? '?lang=lt' : ''}`);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<ServicesPage lang={lang} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

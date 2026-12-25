import { render, screen, within } from '@testing-library/react';
import { axe } from 'jest-axe';
import Page, { metadata } from './page';
import sitemap from '@/app/sitemap';
import { BOOKING_URL } from '@/lib/booking';
import { PAGES } from '@/lib/seo/data';
import { isLithuanianPath } from '@/lib/page-language';

const PATH = '/lt/dokumentu-sutikrinimas';
const PAGE_URL = `https://www.maxwellsoftwaresolutions.com${PATH}`;
const CTA = 'Parašykite mums ir gausite rašytinę pastabą dėl vieno rinkinio';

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

describe('Lithuanian document cross-check page', () => {
  // jsdom cannot play media; the hero clip may call play() once the page has loaded
  beforeEach(() => {
    window.HTMLMediaElement.prototype.play = jest.fn().mockResolvedValue(undefined);
    window.HTMLMediaElement.prototype.pause = jest.fn();
  });

  it('takes its whole title, Lithuanian locale and self-referencing canonical and hreflang from the registry', () => {
    expect(PAGES.documentCrossCheckLt?.canonical).toBe(PATH);
    expect(metadata.title).toEqual({ absolute: PAGES.documentCrossCheckLt?.title });
    expect(metadata.title).toEqual({ absolute: 'Dokumentų sutikrinimas su DI: sąskaitos, važtaraščiai, CMR' });
    expect(metadata.description).toBe(PAGES.documentCrossCheckLt?.description);
    expect(metadata.alternates?.canonical).toBe(PAGE_URL);
    expect(metadata.alternates?.languages).toEqual({ lt: PAGE_URL, 'x-default': PAGE_URL });
    expect(metadata.openGraph).toMatchObject({ locale: 'lt_LT', url: PAGE_URL });
  });

  it('keeps title and description within search-result lengths', () => {
    expect(PAGES.documentCrossCheckLt!.title.length).toBeLessThanOrEqual(60);
    expect(PAGES.documentCrossCheckLt!.description.length).toBeLessThanOrEqual(160);
  });

  it('is in the sitemap with the content date', () => {
    const entry = sitemap().find((item) => item.url.endsWith(PATH));
    expect(entry).toBeDefined();
    expect(entry?.lastModified).toEqual(new Date(PAGES.documentCrossCheckLt!.modifiedTime));
  });

  it('names the service in the H1, opens with the mismatch, and shows three examples and a person approving every line', () => {
    render(<Page />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Dokumentų sutikrinimas su DI');
    expect(screen.getByText('Sąskaitoje vienas kiekis, važtaraštyje kitas. Mes randame nesutapimus.')).toHaveClass('lead');
    const examples = screen.getAllByRole('article');
    expect(examples).toHaveLength(3);
    expect(within(examples[0]!).getByRole('heading', { name: 'Siuntos rinkinys' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Brėžinys ir detalių sąrašas' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Sertifikatai' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Kiekvieną eilutę tvirtina žmogus' })).toBeInTheDocument();
    expect(document.body.textContent).toMatch(/nuotoliu/);
    // The owner's one rule of what is free (10 Dec 2026), word for word, in the hero and in the closing band
    const rule = 'Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.';
    expect(document.body.textContent?.split(rule)).toHaveLength(3);
    expect(document.body.textContent).not.toMatch(/rašytinis sprendimo aprašas nemokami/);
  });

  it('promises only the mismatches it finds, not every one', () => {
    render(<Page />);
    expect(
      screen.getByText('DI sutikrina dokumentus tarpusavyje ir pažymi rastus nesutapimus: kuriuose dokumentuose ir kokios reikšmės skiriasi.')
    ).toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/kiekvieną nesutapimą/);
  });

  it('offers the write-to-us mailto to the company address and the booking page, twice each', () => {
    const { container } = render(<Page />);
    const send = screen.getAllByRole('link', { name: CTA });
    expect(send).toHaveLength(2);
    for (const link of send) {
      const href = link.getAttribute('href') ?? '';
      expect(href.startsWith('mailto:admin@maxwellsoftwaresolutions.com?subject=')).toBe(true);
    }
    const book = screen.getAllByRole('link', { name: /30 min\. pokalbį/ });
    expect(book).toHaveLength(2);
    for (const link of book) {
      expect(link).toHaveAttribute('href', BOOKING_URL);
      expect(link).toHaveAttribute('target', '_blank');
    }
    expect(container.innerHTML).not.toContain('mantas@');
    expect(container.innerHTML).not.toContain('href="/book"');
    expect(visibleText(container)).toContain('admin@maxwellsoftwaresolutions.com');
  });

  it('links to the free list-compare tool, in the hero beside the first call to action', () => {
    render(<Page />);
    const link = screen.getByRole('link', { name: 'nemokamas sąrašų palyginimo įrankis' });
    expect(link).toHaveAttribute('href', '/lt/sarasu-palyginimas');
    expect(link.closest('.doc-hero-copy')).toContainElement(screen.getAllByRole('link', { name: CTA })[0]!);
  });

  it('points those who fill in the documents themselves to the two consignment note guides', () => {
    render(<Page />);
    expect(screen.getByRole('link', { name: 'užpildytas CMR pavyzdys' })).toHaveAttribute('href', '/lt/cmr-vaztarastis');
    expect(screen.getByRole('link', { name: 'krovinio važtaraščio forma' })).toHaveAttribute('href', '/lt/krovinio-vaztarastis');
  });

  it('says that invoice reading and checking is a service of its own and links to its page in Lithuanian', () => {
    render(<Page />);
    const answer = screen.getByRole('heading', { name: 'Ar tai sąskaitų nuskaitymas?' }).nextElementSibling as HTMLElement;
    expect(answer.textContent).toBe(
      'Ne, šiame puslapyje kalbame apie dokumentų sutikrinimą: lyginame dokumentus tarpusavyje ir ieškome, kas nesutampa. Sąskaitų faktūrų nuskaitymą ir tikrinimą aprašome puslapyje „Sąskaitų faktūrų skaitmenizavimas ir tikrinimas su DI“.'
    );
    expect(within(answer).getByRole('link', { name: 'Sąskaitų faktūrų skaitmenizavimas ir tikrinimas su DI' })).toHaveAttribute(
      'href',
      '/services/invoice-checking?lang=lt'
    );
  });

  it('marks up the four visible questions as a FAQPage, with the same text, and the page as part of the website', () => {
    const { container } = render(<Page />);
    const nodes = jsonLd(container);
    const visible = Array.from(container.querySelectorAll('#faq .qa-item')).map((item) => ({
      question: item.querySelector('h3')!.textContent,
      answer: item.querySelector('p')!.textContent,
    }));
    expect(visible).toHaveLength(4);
    const faq = nodes.find((node) => node['@type'] === 'FAQPage') as {
      '@id': string;
      inLanguage: string;
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    };
    expect(faq['@id']).toBe(`${PAGE_URL}#faq`);
    expect(faq.inLanguage).toBe('lt');
    expect(faq.mainEntity.map((q) => ({ question: q.name, answer: q.acceptedAnswer.text }))).toEqual(visible);

    const webPage = nodes.find((node) => node['@type'] === 'WebPage') as Record<string, unknown>;
    expect(webPage.isPartOf).toEqual({ '@id': 'https://www.maxwellsoftwaresolutions.com/#website' });
    expect(webPage['@id']).toBe(`${PAGE_URL}#webpage`);
    expect(webPage.inLanguage).toBe('lt');
    const breadcrumb = nodes.find((node) => node['@type'] === 'BreadcrumbList') as {
      itemListElement: Array<{ name: string; item: string }>;
    };
    expect(breadcrumb.itemListElement.map((item) => [item.name, item.item])).toEqual([
      ['Pradžia', 'https://www.maxwellsoftwaresolutions.com/?lang=lt'],
      ['Dokumentų sutikrinimas', PAGE_URL],
    ]);
  });

  // Client and employer names are not listed in this test: the repository is public
  it('carries no price, figure or dash', () => {
    const { container } = render(<Page />);
    expect(container.innerHTML).not.toMatch(/[–—]/);
    const copy = container.cloneNode(true) as HTMLElement;
    copy.querySelectorAll('script, .step-index').forEach((node) => node.remove());
    // The only number left in the text is the length of the booked call
    const text = (copy.textContent ?? '').replaceAll('30 min.', '');
    expect(text).not.toMatch(/[€$£%]|\bEUR\b|\bEur\b|\d/);
  });

  it('shows the demo clip with its Lithuanian caption beside the hero text', () => {
    const { container } = render(<Page />);
    const video = container.querySelector('.doc-hero video')!;
    expect(video.getAttribute('poster')).toBe('/video/mss-shipment-check-poster.webp');
    expect(screen.getByText('Reali patikra: trys dokumentai, viena neatitiktis')).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Page />);
    // No preload: axe would wait for the clip and poster to download, which jsdom never does
    expect(await axe(container, { preload: false })).toHaveNoViolations();
  });
});

describe('isLithuanianPath', () => {
  it('is true for /lt and below it, false for look-alikes', () => {
    expect(isLithuanianPath('/lt')).toBe(true);
    expect(isLithuanianPath(PATH)).toBe(true);
    for (const other of ['/', '/ltd', '/about', '/blog/lt/x', null, undefined]) expect(isLithuanianPath(other)).toBe(false);
  });
});

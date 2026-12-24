import { fireEvent, render, screen, within } from '@testing-library/react';
import { axe } from 'jest-axe';
import Page, { metadata } from './page';
import sitemap from '@/app/sitemap';
import { PAGES } from '@/lib/seo/data';
import { isLithuanianPath } from '@/lib/page-language';

const PATH = '/lt/sarasu-palyginimas';
const PAGE_URL = `https://www.maxwellsoftwaresolutions.com${PATH}`;
const FIRST = 'Pirmas dokumentas (pvz., sąskaita)';
const SECOND = 'Antras dokumentas (pvz., važtaraštis)';

const paste = (label: string, text: string): void => {
  fireEvent.change(screen.getByLabelText(label), { target: { value: text } });
};

describe('Lithuanian list-compare page', () => {
  it('takes its own /lt/ address, a self-referencing hreflang and the Lithuanian locale from the registry', () => {
    expect(isLithuanianPath(PATH)).toBe(true);
    expect(PAGES.listCompareLt?.canonical).toBe(PATH);
    expect(metadata.alternates?.canonical).toBe(PAGE_URL);
    expect(metadata.alternates?.languages).toEqual({ lt: PAGE_URL, 'x-default': PAGE_URL });
    expect(metadata.openGraph).toMatchObject({ locale: 'lt_LT', url: PAGE_URL });
    expect(metadata.title).toEqual({ absolute: PAGES.listCompareLt?.title });
  });

  it('marks the page up as part of the website, with a Lithuanian breadcrumb', () => {
    const { container } = render(<Page />);
    const nodes = Array.from(container.querySelectorAll('script[type="application/ld+json"]')).map(
      (script) => JSON.parse(script.textContent ?? '{}') as Record<string, unknown>
    );
    const webPage = nodes.find((node) => node['@type'] === 'WebPage') as Record<string, unknown>;
    expect(webPage['@id']).toBe(`${PAGE_URL}#webpage`);
    expect(webPage.isPartOf).toEqual({ '@id': 'https://www.maxwellsoftwaresolutions.com/#website' });
    expect(webPage.inLanguage).toBe('lt');
    const breadcrumb = nodes.find((node) => node['@type'] === 'BreadcrumbList') as {
      itemListElement: Array<{ name: string; item: string }>;
    };
    expect(breadcrumb.itemListElement.map((item) => [item.name, item.item])).toEqual([
      ['Pradžia', 'https://www.maxwellsoftwaresolutions.com/?lang=lt'],
      ['Sąrašų palyginimas', PAGE_URL],
    ]);
  });

  it('keeps title and description within search-result lengths', () => {
    expect(PAGES.listCompareLt!.title.length).toBeLessThanOrEqual(60);
    expect(PAGES.listCompareLt!.description.length).toBeLessThanOrEqual(160);
  });

  it('is in the sitemap', () => {
    const entry = sitemap().find((item) => item.url.endsWith(PATH));
    expect(entry).toBeDefined();
    expect(entry?.lastModified).toEqual(new Date(PAGES.listCompareLt!.modifiedTime));
  });

  it('shows two labelled boxes, the sample button and the privacy note, and no result before both lists are in', () => {
    render(<Page />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/nesutampa/);
    expect(screen.getByLabelText(FIRST)).toHaveValue('');
    expect(screen.getByLabelText(SECOND)).toHaveValue('');
    expect(screen.getByRole('button', { name: 'Įkelti pavyzdį' })).toBeInTheDocument();
    expect(screen.getByText('Duomenys apdorojami tik jūsų naršyklėje ir niekur nesiunčiami.')).toBeInTheDocument();
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
    paste(FIRST, 'PD-250;40');
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });

  it('fills both boxes with the sample and lists the mismatches first', () => {
    render(<Page />);
    fireEvent.click(screen.getByRole('button', { name: 'Įkelti pavyzdį' }));
    expect((screen.getByLabelText(FIRST) as HTMLTextAreaElement).value).toContain('ST-30-1000;80');
    expect((screen.getByLabelText(SECOND) as HTMLTextAreaElement).value).toContain('GU-6205;280');

    expect(screen.getByRole('status')).toHaveTextContent('2 iš 5 eilučių nesutampa');
    const rows = within(screen.getByRole('table')).getAllByRole('row').slice(1);
    expect(rows).toHaveLength(5);
    expect(rows[0]).toHaveTextContent('GU-6205');
    expect(rows[0]).toHaveTextContent('300');
    expect(rows[0]).toHaveTextContent('280');
    expect(rows[0]).toHaveTextContent('Skiriasi kiekis (skirtumas 20)');
    expect(rows[1]).toHaveTextContent('ST-30-1000');
    expect(rows[1]).toHaveTextContent('Tik pirmame dokumente');
    for (const row of rows.slice(2)) expect(row).toHaveTextContent('Sutampa');
  });

  it('compares what the visitor pastes, in any separator and number format', () => {
    render(<Page />);
    paste(FIRST, 'AB-1\t1 240,50\nAB-2\t5');
    paste(SECOND, 'AB-1;  1240.5\nAB-3  7');
    expect(screen.getByRole('status')).toHaveTextContent('2 iš 3 eilučių nesutampa');
    expect(screen.getByText('Tik antrame dokumente')).toBeInTheDocument();
    expect(screen.getByText('Tik pirmame dokumente')).toBeInTheDocument();
    expect(screen.getByText('Sutampa')).toBeInTheDocument();
  });

  it('offers a column picker only when detection is a guess, and the choice changes the result', () => {
    render(<Page />);
    paste(FIRST, 'AB-1;40;12,5;500\nAB-2;300;2;600');
    paste(SECOND, 'AB-1;40\nAB-2;300');
    expect(screen.getByRole('status')).toHaveTextContent('2 iš 2 eilučių nesutampa');

    const group = screen.getByRole('group', { name: 'Pirmo dokumento stulpeliai' });
    expect(screen.queryByRole('group', { name: 'Antro dokumento stulpeliai' })).not.toBeInTheDocument();
    fireEvent.change(within(group).getByLabelText('Kiekio stulpelis'), { target: { value: '1' } });
    expect(screen.getByRole('status')).toHaveTextContent('0 iš 2 eilučių nesutampa');
  });

  it('says so when no code and quantity can be found', () => {
    render(<Page />);
    paste(FIRST, 'nieko tinkamo');
    paste(SECOND, 'taip pat nieko');
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
    expect(screen.getByText(/Nepavyko rasti kodų ir kiekių/)).toBeInTheDocument();
  });

  it('points to the document-check page, with the offer text and the one rule of what is free', () => {
    render(<Page />);
    expect(document.body.textContent).toContain(
      'Sudėtingesniems dokumentams (PDF, skenuoti, užsienio kalbomis) siūlome DI agentą su žmogaus patvirtinimu. Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.',
    );
    expect(document.body.textContent).not.toMatch(/Pirmą rinkinį patikriname nemokamai/);
    expect(screen.getByRole('link', { name: /Dokumentų sutikrinimas su DI agentu/ })).toHaveAttribute('href', '/lt/dokumentu-sutikrinimas');
  });

  it('answers how to compare two columns with a formula, for those who search for that', () => {
    render(<Page />);
    expect(screen.getByRole('heading', { level: 2, name: 'Kaip palyginti du stulpelius „Excel“ formule' })).toBeInTheDocument();
    expect(screen.getByText('=IF(COUNTIF(B:B;A2)=0;"nėra";"yra")')).toBeInTheDocument();
  });

  it('points to the invoice checking page in Lithuanian and to the PDF guide, beside the call to action', () => {
    render(<Page />);
    const link = screen.getByRole('link', { name: 'Sąskaitų faktūrų skaitmenizavimas ir tikrinimas su DI' });
    expect(link).toHaveAttribute('href', '/services/invoice-checking?lang=lt');
    expect(link.closest('p')!.textContent).toBe(
      'Sąskaitų faktūrų nuskaitymą ir tikrinimą aprašome puslapyje „Sąskaitų faktūrų skaitmenizavimas ir tikrinimas su DI“, o kaip konvertuoti PDF į „Excel“, rašome atskirame gide.'
    );
    expect(link.closest('section')).toContainElement(screen.getByRole('link', { name: /Dokumentų sutikrinimas su DI agentu/ }));
    expect(screen.getByRole('link', { name: 'kaip konvertuoti PDF į „Excel“' })).toHaveAttribute('href', '/lt/pdf-i-excel');
  });

  // Client and employer names are not listed in this test: the repository is public
  it('carries no price or dash, and sends nothing anywhere', () => {
    const fetchSpy = jest.fn();
    const original = global.fetch;
    global.fetch = fetchSpy;
    const { container } = render(<Page />);
    fireEvent.click(screen.getByRole('button', { name: 'Įkelti pavyzdį' }));
    global.fetch = original;
    const copy = container.cloneNode(true) as HTMLElement;
    copy.querySelectorAll('script').forEach((node) => node.remove());
    const text = copy.textContent ?? '';
    expect(text).not.toMatch(/[€$£%\u2013\u2014]|\bEUR\b|\bEur\b/);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('has no accessibility violations, empty, with the sample and with the column picker', async () => {
    const { container } = render(<Page />);
    expect(await axe(container)).toHaveNoViolations();
    fireEvent.click(screen.getByRole('button', { name: 'Įkelti pavyzdį' }));
    expect(await axe(container)).toHaveNoViolations();
    paste(FIRST, 'AB-1;40;12,5;500\nAB-2;300;2;600');
    expect(screen.getByRole('group', { name: 'Pirmo dokumento stulpeliai' })).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });
});

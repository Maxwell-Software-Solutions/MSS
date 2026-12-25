import { render, screen } from '@testing-library/react';
import ContactClient from './ContactClient';
import ContactPage from './page';
import { LanguageProvider } from '@/lib/LanguageContext';

jest.mock('@/lib/LanguageContext');

function renderContact(language: 'en' | 'lt'): ReturnType<typeof render> {
  return render(
    <LanguageProvider initialLanguage={language}>
      <ContactClient />
    </LanguageProvider>
  );
}

describe('Contact page', () => {
  beforeEach(() => {
    // the form logs a DOM snapshot on mount; keep the test output clean
    jest.spyOn(console, 'log').mockImplementation(() => undefined);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('asks about the visitor’s AI or software project', () => {
    const { container } = renderContact('en');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Talk to us about your AI or software project');
    expect(screen.getByRole('region', { name: 'Contact form' })).toBeInTheDocument();
    expect(screen.getByText('Mon to Fri, 9:00 to 17:00 (Vilnius time)')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', '/privacy');
    expect(container.textContent).not.toMatch(/[\u2013\u2014]/);
  });

  it('is Lithuanian on the Lithuanian page, links included', () => {
    const { container } = renderContact('lt');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Aptarkime jūsų DI ar programinės įrangos projektą');
    expect(screen.getByText('Parašykite mums')).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Kontaktinė forma' })).toBeInTheDocument();
    expect(screen.getByText(/^Gerbiame jūsų privatumą ir jūsų informaciją laikome konfidencialia\./)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Privatumo politika' })).toHaveAttribute('href', '/privacy?lang=lt');
    expect(screen.getByText('I-V, 9:00-17:00 (Vilniaus laiku)')).toBeInTheDocument();
    expect(container.innerHTML).not.toMatch(/Contact form|remarkable/);
    expect(container.textContent).not.toMatch(/[\u2013\u2014]/);
  });

  it('carries the breadcrumb and the ContactPage node in the page language', async () => {
    const { container } = render(
      <LanguageProvider initialLanguage="lt">{await ContactPage({ params: Promise.resolve({ lang: 'lt' }) })}</LanguageProvider>
    );
    const nodes = [...container.querySelectorAll('script[type="application/ld+json"]')].map(
      (script) => JSON.parse(script.textContent ?? '') as Record<string, unknown>
    );
    const breadcrumb = nodes.find((node) => node['@type'] === 'BreadcrumbList') as {
      itemListElement: Array<{ name: string; item: string }>;
    };
    expect(breadcrumb.itemListElement.map((item) => [item.name, item.item])).toEqual([
      ['Pradžia', 'https://www.maxwellsoftwaresolutions.com/?lang=lt'],
      ['Kontaktai', 'https://www.maxwellsoftwaresolutions.com/contact?lang=lt'],
    ]);
    expect(nodes.find((node) => node['@type'] === 'ContactPage')).toMatchObject({
      '@id': 'https://www.maxwellsoftwaresolutions.com/contact?lang=lt#webpage',
      inLanguage: 'lt',
    });
  });
});

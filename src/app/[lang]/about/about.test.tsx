import { render, screen, within } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import AboutPage from './AboutPage';
import Page from './page';
import { founders } from './founders-data';
import { CONTACT_EMAIL, CONTACT_PHONE } from '../contact/contact.constants';
import { founderAnchor } from '@/lib/seo/structured-data';

expect.extend(toHaveNoViolations);

const DASHES = /[\u2013\u2014]/;

/** The JSON-LD nodes a rendered page carries, one per script element. */
function jsonLd(container: HTMLElement): Array<Record<string, unknown>> {
  return [...container.querySelectorAll('script[type="application/ld+json"]')].map(
    (script) => JSON.parse(script.textContent ?? '') as Record<string, unknown>
  );
}

describe('About page', () => {
  it('renders the main heading', () => {
    render(<AboutPage />);
    expect(screen.getByRole('heading', { level: 1, name: /about/i })).toBeInTheDocument();
  });

  it('presents MSS as an AI software development company', () => {
    render(<AboutPage />);
    expect(screen.getByText(/is an AI software development company in Vilnius, Lithuania/i)).toBeInTheDocument();
  });

  it('renders the core principles list', () => {
    render(<AboutPage />);
    expect(screen.getByText(/Correctness over cleverness/i)).toBeInTheDocument();
    expect(screen.getByText(/Observability as a feature/i)).toBeInTheDocument();
    expect(screen.getByText(/Automation and reproducibility/i)).toBeInTheDocument();
  });

  it('describes the team as AI software engineers grounded in classic engineering', () => {
    render(<AboutPage />);
    expect(screen.getByText(/AI software engineers with deep grounding in classic software engineering/i)).toBeInTheDocument();
  });

  it('has proper list structure', () => {
    render(<AboutPage />);
    const lists = screen.getAllByRole('list');
    expect(lists.length).toBeGreaterThan(0);
    const listItems = screen.getAllByRole('listitem');
    expect(listItems.length).toBeGreaterThanOrEqual(3);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<AboutPage />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('renders founders with roles and bios', () => {
    render(<AboutPage />);
    expect(screen.getByRole('heading', { name: /Founders/i })).toBeInTheDocument();
    expect(screen.getAllByText('Mantas Maxwell Brasiunas')[0]).toBeInTheDocument();
    expect(screen.getByText('Founder, AI software engineer')).toBeInTheDocument();
    expect(screen.queryByText(/SEO/)).not.toBeInTheDocument();
    expect(screen.getAllByText('Petras Rolinskij')[0]).toBeInTheDocument();
    expect(screen.getByText(/Design Director/i)).toBeInTheDocument();
    expect(screen.getAllByText('Marek Wolosewicz')[0]).toBeInTheDocument();
    expect(screen.getByText(/Managing Director/i)).toBeInTheDocument();
  });

  it('renders accessible founder portrait avatars', () => {
    render(<AboutPage />);
    expect(screen.getByRole('img', { name: /Professional photo of Mantas Maxwell Brasiunas/i })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Professional photo of Petras Rolinskij/i })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Professional photo of Marek Wolosewicz/i })).toBeInTheDocument();
  });

  it('states the company facts in plain text above the founders', () => {
    const { container } = render(<AboutPage />);
    const heading = screen.getByRole('heading', { level: 2, name: 'Company facts' });
    const facts = within(heading.parentElement as HTMLElement);
    for (const text of [
      'Maxwell software solutions, MB (small partnership under Lithuanian law)',
      '307462076, Register of Legal Entities of the Republic of Lithuania',
      '3 October 2025',
      'Gvazdikų Sodų 4-oji g. 4, LT-10240 Vilnius, Lithuania',
      'Lithuanian and English',
    ]) {
      expect(facts.getByText(text)).toBeInTheDocument();
    }
    expect(facts.getByText('3 October 2025')).toHaveAttribute('dateTime', '2025-10-03');
    expect(facts.getByText(/^Custom AI solutions, AI agents and automation, business process automation/)).toBeInTheDocument();
    expect(facts.getByRole('link', { name: CONTACT_EMAIL })).toHaveAttribute('href', `mailto:${CONTACT_EMAIL}`);
    expect(facts.getByRole('link', { name: CONTACT_PHONE })).toHaveAttribute('href', `tel:${CONTACT_PHONE}`);
    for (const founder of founders) {
      expect(facts.getByRole('link', { name: founder.name })).toHaveAttribute('href', `#${founderAnchor(founder.name)}`);
    }
    // Facts come before the founders
    const founderHeading = screen.getByRole('heading', { level: 2, name: /founders/i });
    expect(heading.compareDocumentPosition(founderHeading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(container.textContent).not.toMatch(DASHES);
  });

  it.each([
    ['en', 'What we do', 'AI training for companies', '/services/ai-training'],
    ['lt', 'Veikla', 'DI mokymai įmonėms', '/services/ai-training?lang=lt'],
  ] as const)('links AI training from what the company does (%s)', (lang, label, name, href) => {
    render(<AboutPage lang={lang} />);
    const entry = screen.getByText(label).nextElementSibling as HTMLElement;
    expect(within(entry).getByRole('link', { name })).toHaveAttribute('href', href);
  });

  it('gives each founder card the id of their Person node', () => {
    const { container } = render(<AboutPage />);
    expect(founders.map((founder) => founderAnchor(founder.name))).toEqual([
      'mantas-maxwell-brasiunas',
      'petras-rolinskij',
      'marek-wolosewicz',
    ]);
    for (const founder of founders) {
      const card = container.querySelector(`#${founderAnchor(founder.name)}`);
      expect(card).not.toBeNull();
      expect(within(card as HTMLElement).getByRole('heading', { level: 3 })).toHaveTextContent(founder.name);
    }
  });

  it('is fully Lithuanian on the Lithuanian page', () => {
    const { container } = render(<AboutPage lang="lt" />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Apie Maxwell Software Solutions');
    const heading = screen.getByRole('heading', { level: 2, name: 'Įmonės duomenys' });
    const facts = within(heading.parentElement as HTMLElement);
    for (const text of [
      'Juridinis pavadinimas',
      'Maxwell software solutions, MB (mažoji bendrija)',
      '307462076, Lietuvos Respublikos juridinių asmenų registras',
      '2025 m. spalio 3 d.',
      'Gvazdikų Sodų 4-oji g. 4, LT-10240 Vilnius, Lietuva',
      'Lietuvių ir anglų',
    ]) {
      expect(facts.getByText(text)).toBeInTheDocument();
    }
    for (const founder of founders) {
      expect(screen.getByRole('img', { name: `Nuotraukoje: ${founder.name}` })).toBeInTheDocument();
    }
    expect(screen.getByText('Įkūrėjas, DI programinės įrangos inžinierius')).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/Company facts|Legal name|Registered office|What we do|SEO/);
    expect(container.innerHTML).not.toMatch(/Professional photo/);
    expect(container.textContent).not.toMatch(DASHES);
  });

  it('carries the breadcrumb, the AboutPage node and the three founders as JSON-LD, in the page language', async () => {
    const { container } = render(await Page({ params: Promise.resolve({ lang: 'lt' }) }));
    const nodes = jsonLd(container);
    const breadcrumb = nodes.find((node) => node['@type'] === 'BreadcrumbList') as {
      itemListElement: Array<{ name: string; item: string }>;
    };
    expect(breadcrumb.itemListElement.map((item) => [item.name, item.item])).toEqual([
      ['Pradžia', 'https://www.maxwellsoftwaresolutions.com/?lang=lt'],
      ['Apie mus', 'https://www.maxwellsoftwaresolutions.com/about?lang=lt'],
    ]);
    const page = nodes.find((node) => node['@type'] === 'AboutPage');
    expect(page).toMatchObject({
      '@id': 'https://www.maxwellsoftwaresolutions.com/about?lang=lt#webpage',
      inLanguage: 'lt',
    });
    // The role as the Lithuanian card shows it (owner's wording), not the English one
    expect(nodes.find((node) => node.name === 'Mantas Maxwell Brasiunas')).toMatchObject({
      '@type': 'Person',
      jobTitle: 'Įkūrėjas, DI programinės įrangos inžinierius',
    });
    const people = nodes.filter((node) => node['@type'] === 'Person').map((node) => node['@id']);
    expect(people).toEqual(
      founders.map((founder) => `https://www.maxwellsoftwaresolutions.com/about#${founderAnchor(founder.name)}`)
    );
    for (const id of people) {
      expect(container.querySelector(`#${String(id).split('#')[1]}`)).not.toBeNull();
    }
  });
});

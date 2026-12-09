import type { ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { fireEvent, render, screen, within } from '@testing-library/react';
import HeaderNav from './HeaderNav';
import { LanguageProvider } from '@/lib/LanguageContext';

jest.mock('@/lib/LanguageContext');

// The path below the [lang] segment, as the layout segments give it
let mockSegments: string[] = [];
jest.mock('next/navigation', () => ({
  useSelectedLayoutSegments: () => mockSegments,
  usePathname: () => `/${mockSegments.join('/')}`,
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: jest.fn(), replace: jest.fn(), prefetch: jest.fn(), back: jest.fn(), forward: jest.fn(), refresh: jest.fn() }),
}));

const header = (lang: 'en' | 'lt'): ReactElement => (
  <LanguageProvider initialLanguage={lang}>
    <HeaderNav />
  </LanguageProvider>
);

/** What the server sends: no effects have run, so the theme switch still shows its placeholder */
const serverHtml = (lang: 'en' | 'lt'): string => renderToString(header(lang));

const langSwitch = (container: HTMLElement): HTMLElement =>
  container.querySelector<HTMLElement>('.nav-links .lang-toggle')!;

beforeEach(() => {
  mockSegments = [];
});

describe('HeaderNav language switch', () => {
  it('links an English page to its Lithuanian version, named in Lithuanian', () => {
    mockSegments = ['about'];
    const { container } = render(header('en'));
    const link = langSwitch(container);
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', '/about?lang=lt');
    expect(link).toHaveAttribute('hreflang', 'lt');
    expect(link).toHaveAttribute('lang', 'lt');
    expect(link).toHaveTextContent('LT');
    expect(link).toHaveAccessibleName('Lietuvių kalba (LT)');
  });

  it('links the Lithuanian home page back to the English address', () => {
    const { container } = render(header('lt'));
    const link = langSwitch(container);
    expect(link).toHaveAttribute('href', '/');
    expect(link).toHaveAttribute('hreflang', 'en');
    expect(link).toHaveTextContent('EN');
    expect(link).toHaveAccessibleName('English (EN)');
  });

  it('links the English home page to /?lang=lt in the server HTML', () => {
    expect(serverHtml('en')).toContain('href="/?lang=lt"');
  });

  it('sends a Lithuanian-only page to the English home page', () => {
    mockSegments = ['lt', 'dokumentu-sutikrinimas'];
    const { container } = render(header('lt'));
    expect(langSwitch(container)).toHaveAttribute('href', '/');
  });

  it('switches English-only pages in place with a button', () => {
    mockSegments = ['services', 'code-audit'];
    const { container } = render(header('en'));
    const button = langSwitch(container);
    expect(button.tagName).toBe('BUTTON');
    expect(button).toHaveAccessibleName('Lietuvių kalba (LT)');
    fireEvent.click(button);
    expect(langSwitch(container)).toHaveAccessibleName('English (EN)');
    expect(langSwitch(container)).toHaveTextContent('EN');
  });
});

describe('HeaderNav on Lithuanian pages', () => {
  it('links the menu and the logo to the Lithuanian versions', () => {
    const { container } = render(header('lt'));
    const nav = within(container.querySelector('.nav-links')!);
    expect(nav.getByRole('link', { name: 'Paslaugos' })).toHaveAttribute('href', '/services?lang=lt');
    expect(nav.getByRole('link', { name: 'Atvejų studijos' })).toHaveAttribute('href', '/case-studies?lang=lt');
    expect(nav.getByRole('link', { name: 'Apie' })).toHaveAttribute('href', '/about?lang=lt');
    expect(nav.getByRole('link', { name: 'Tinklaraštis' })).toHaveAttribute('href', '/blog?lang=lt');
    expect(screen.getByRole('link', { name: 'Pagrindinis puslapis' })).toHaveAttribute('href', '/?lang=lt');
  });

  it('keeps English links plain on English pages', () => {
    const { container } = render(header('en'));
    const hrefs = Array.from(container.querySelectorAll('a[href^="/"]'), (link) => link.getAttribute('href'));
    expect(hrefs.filter((href) => href !== '/?lang=lt' && href?.includes('lang='))).toEqual([]);
    expect(hrefs).toContain('/services');
  });

  it('sends no English interface text in the server HTML', () => {
    const html = serverHtml('lt');
    for (const english of ['Site header', 'Primary navigation', 'Homepage', 'Toggle theme', 'Loading theme', 'Close menu', 'Open menu', 'Switch to']) {
      expect([english, html.includes(english)]).toEqual([english, false]);
    }
    expect(html).toContain('aria-label="Svetainės antraštė"');
    expect(html).toContain('aria-label="Pagrindinė navigacija"');
    expect(html).toContain('aria-label="Keisti temą"');
    expect(html).toContain('Įkeliama tema...');
    expect(html).toContain('aria-label="Uždaryti meniu"');
  });

  it('names the theme switch in Lithuanian once it is ready', () => {
    const { container } = render(header('lt'));
    const theme = container.querySelector('.nav-links .theme-toggle')!;
    expect(theme.getAttribute('aria-label')).toMatch(/^Perjungti į (tamsią|šviesią) temą$/);
  });

  it('keeps the English labels on English pages', () => {
    const html = serverHtml('en');
    expect(html).toContain('aria-label="Site header"');
    expect(html).toContain('aria-label="Primary navigation"');
    expect(html).toContain('aria-label="Toggle theme"');
    expect(html).toContain('Loading theme...');
  });
});

describe('MobileMenu language switch', () => {
  it('links the same page in the other language, with the language named in that language', () => {
    mockSegments = ['services'];
    const { container } = render(header('lt'));
    const link = container.querySelector('#mobile-nav-panel .mobile-nav-lang-btn')!;
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', '/services');
    expect(link).toHaveAttribute('lang', 'en');
    expect(link).toHaveTextContent('English');
    expect(link).toHaveAccessibleName('English (EN)');
    expect(container.querySelector('#mobile-nav-panel a[href="/services?lang=lt"]')).not.toBeNull();
  });
});

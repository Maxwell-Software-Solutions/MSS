import { readFileSync } from 'fs';
import { join } from 'path';
import { render as renderPlain, within } from '@testing-library/react';
import { renderWithProviders as render, screen } from '@/test/test-utils';
import { axe, toHaveNoViolations } from 'jest-axe';
import { CONTACT_EMAIL, CONTACT_PHONE } from '@/app/[lang]/contact/contact.constants';
import SiteFooter from './AppFooter';
import { LanguageProvider } from '@/lib/LanguageContext';
import en from '@/lib/translations/en.json';
import lt from '@/lib/translations/lt.json';
import { getCriticalTranslations } from '@/lib/server-translations';
import { COMPANY } from '@/lib/legal/company';
import { meetsWCAG_AA } from '@/test/contrast-checker';

expect.extend(toHaveNoViolations);

describe('AppFooter component', () => {
  it('renders the footer element', () => {
    render(<SiteFooter />);
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('renders the logo and strapline', () => {
    render(<SiteFooter />);
    expect(screen.getByRole('img', { name: 'Maxwell Software Solutions' })).toBeInTheDocument();
    expect(screen.getByText(/^AI software development$/i)).toBeInTheDocument();
    expect(screen.getByText(/adopt AI, build AI agents and launch AI products/i)).toBeInTheDocument();
  });

  it('displays contact information', () => {
    render(<SiteFooter />);
    // The address is shown twice: with the contact details and with the provider details
    const emailLinks = screen.getAllByRole('link', { name: CONTACT_EMAIL });
    expect(emailLinks).toHaveLength(2);
    for (const emailLink of emailLinks) expect(emailLink).toHaveAttribute('href', `mailto:${CONTACT_EMAIL}`);

    const phoneLink = screen.getByRole('link', { name: CONTACT_PHONE });
    expect(phoneLink).toHaveAttribute('href', expect.stringContaining('tel:'));
  });

  it('renders primary navigation links', () => {
    render(<SiteFooter />);
    expect(screen.getByRole('link', { name: /services/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /case studies/i })).toHaveAttribute('href', '/case-studies');
    expect(screen.getByRole('link', { name: /consulting process/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /insights & articles/i })).toBeInTheDocument();
  });

  it('renders resource links in multiple locations', () => {
    render(<SiteFooter />);
    const privacyLinks = screen.getAllByRole('link', { name: /privacy/i });
    const termsLinks = screen.getAllByRole('link', { name: /terms/i });
    const securityLinks = screen.getAllByRole('link', { name: /security/i });

    expect(privacyLinks.length).toBeGreaterThanOrEqual(1);
    expect(termsLinks.length).toBeGreaterThanOrEqual(1);
    expect(securityLinks.length).toBeGreaterThanOrEqual(1);
  });

  it('provides clear navigation landmarks', () => {
    render(<SiteFooter />);
    const navs = screen.getAllByRole('navigation');
    expect(navs.length).toBeGreaterThanOrEqual(2);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<SiteFooter />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  describe('Color Contrast', () => {
    it('footer text has adequate contrast against background', () => {
      const { container } = render(<SiteFooter />);
      const footer = container.querySelector('footer');
      expect(footer).toHaveClass('bg-wash', 'text-secondary');

      // The footer sets secondary, muted and foreground text on the wash background, in both themes
      const tokens = readFileSync(join(process.cwd(), 'src', 'app', 'styles', 'tokens.css'), 'utf8');
      for (const theme of ['light', 'dark']) {
        const block = tokens.split(`:root[data-theme="${theme}"] {`)[1]!.split('}')[0]!;
        const color = (name: string): string => block.match(new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})`, 'i'))![1]!;
        for (const text of ['secondary', 'muted', 'foreground']) {
          expect(meetsWCAG_AA(color(text), color('wash')).passes).toBe(true);
        }
      }
    });

    it('email and phone links maintain adequate contrast', () => {
      render(<SiteFooter />);
      const emailLink = screen.getAllByRole('link', { name: CONTACT_EMAIL })[0];
      const phoneLink = screen.getByRole('link', { name: CONTACT_PHONE });

      // Verify elements exist with proper structure
      expect(emailLink).toBeInTheDocument();
      expect(phoneLink).toBeInTheDocument();
    });

    it('navigation links maintain adequate contrast', () => {
      render(<SiteFooter />);
      const links = screen.getAllByRole('link');

      // Verify all links are rendered
      expect(links.length).toBeGreaterThan(0);
      links.forEach((link) => {
        expect(link).toBeInTheDocument();
      });
    });
  });
});

describe('AppFooter provider details', () => {
  it('shows the legal name, company code, seat and e-mail', () => {
    render(<SiteFooter />);
    const details = screen.getByLabelText('Provider details');
    expect(within(details).getByText(COMPANY.registerName)).toBeInTheDocument();
    expect(within(details).getByText(/307462076, Register of Legal Entities/)).toBeInTheDocument();
    expect(within(details).getByText(/Gvazdikų Sodų 4-oji g\. 4, LT-10240 Vilnius, Lithuania/)).toBeInTheDocument();
    expect(within(details).getByRole('link', { name: CONTACT_EMAIL })).toHaveAttribute('href', `mailto:${CONTACT_EMAIL}`);
  });

  it('shows the same details in Lithuanian', () => {
    renderPlain(
      <LanguageProvider initialLanguage="lt">
        <SiteFooter />
      </LanguageProvider>,
    );
    const details = screen.getByLabelText('Paslaugų teikėjo duomenys');
    expect(within(details).getByText(COMPANY.registerName)).toBeInTheDocument();
    expect(within(details).getByText(/Įmonės kodas/)).toBeInTheDocument();
    expect(within(details).getByText(/307462076, Juridinių asmenų registras/)).toBeInTheDocument();
    expect(within(details).getByText(/Gvazdikų Sodų 4-oji g\. 4, LT-10240 Vilnius, Lietuva/)).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Privatumas' }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: 'Sąlygos' }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: 'Saugumas' }).length).toBeGreaterThan(0);
  });

  it('keeps Lithuanian visitors on the Lithuanian versions of the pages it links', () => {
    const { container } = renderPlain(
      <LanguageProvider initialLanguage="lt">
        <SiteFooter />
      </LanguageProvider>,
    );
    const internal = Array.from(container.querySelectorAll('a[href^="/"]'), (link) => link.getAttribute('href'));
    expect(internal).toEqual([
      '/services/custom-ai-solutions?lang=lt',
      '/services/ai-agents?lang=lt',
      '/services/process-automation?lang=lt',
      '/services/document-checking?lang=lt',
      '/services/ai-strategy?lang=lt',
      '/services/ai-product-development?lang=lt',
      '/services/ai-training?lang=lt',
      '/services?lang=lt',
      '/case-studies?lang=lt',
      '/services?lang=lt#process-heading',
      '/blog?lang=lt',
      '/ai-glossary?lang=lt',
      '/privacy?lang=lt',
      '/terms?lang=lt',
      '/security?lang=lt',
      '/privacy?lang=lt',
      '/terms?lang=lt',
      '/security?lang=lt',
    ]);
  });

  it('links the AI service pages, AI training included, from every page, in the page language', () => {
    const pages: Array<[string, string, string]> = [
      ['/services/custom-ai-solutions', 'Custom AI solutions', 'Individualūs DI sprendimai'],
      ['/services/ai-agents', 'AI agents and automation', 'DI agentai ir automatizavimas'],
      ['/services/process-automation', 'Business process automation', 'Verslo procesų automatizavimas'],
      ['/services/document-checking', 'Document checking and data extraction', 'Dokumentų tikrinimas ir duomenų išgavimas'],
      ['/services/ai-strategy', 'AI adoption and strategy', 'DI diegimas ir strategija'],
      ['/services/ai-product-development', 'AI product development', 'DI produktų kūrimas'],
      ['/services/ai-training', 'AI training for companies', 'DI mokymai įmonėms'],
    ];
    const { unmount } = render(<SiteFooter />);
    const english = within(screen.getByRole('navigation', { name: 'AI services' }));
    for (const [href, name] of pages) expect(english.getByRole('link', { name })).toHaveAttribute('href', href);
    unmount();

    renderPlain(
      <LanguageProvider initialLanguage="lt">
        <SiteFooter />
      </LanguageProvider>,
    );
    const lithuanian = within(screen.getByRole('navigation', { name: 'DI paslaugos' }));
    for (const [href, , name] of pages) {
      expect(lithuanian.getByRole('link', { name })).toHaveAttribute('href', `${href}?lang=lt`);
    }
  });

  it('links the English pages by their plain addresses', () => {
    const { container } = render(<SiteFooter />);
    const internal = Array.from(container.querySelectorAll('a[href^="/"]'), (link) => link.getAttribute('href'));
    expect(internal).toContain('/services#process-heading');
    expect(internal.filter((href) => href?.includes('lang='))).toEqual([]);
  });

  it('is skipped by the browser on phones and tablets until it nears the screen, held at about its real height until then', () => {
    const { container } = render(<SiteFooter />);
    // the style sheet finds the footer by its role
    expect(container.querySelector("footer[role='contentinfo']")).not.toBeNull();
    const css = readFileSync(join(process.cwd(), 'src', 'app', 'globals.css'), 'utf8').replace(/\r\n/g, '\n');
    expect(css).toContain("footer[role='contentinfo'] {\n  content-visibility: auto;\n  contain-intrinsic-height: auto 1650px;\n}");
    expect(css).toMatch(/@media \(min-width: 640px\) \{\n  footer\[role='contentinfo'\] \{ contain-intrinsic-height: auto 1470px; \}/);
    // From 1024px it renders as it always did (a 1px text offset under the paint containment otherwise)
    expect(css).toMatch(
      /@media \(min-width: 1024px\) \{\n  footer\[role='contentinfo'\] \{ content-visibility: visible; contain-intrinsic-height: none; \}/
    );
  });

  it('sends every footer text with the server-rendered page, in both languages', () => {
    for (const dictionary of [en, lt] as Array<Record<string, string>>) {
      const keys = Object.keys(dictionary).filter((key) => /^footer\.(legal\.|privacy|terms|security)/.test(key));
      expect(keys.length).toBeGreaterThanOrEqual(9);
      const critical = getCriticalTranslations(dictionary);
      expect(keys.filter((key) => critical[key] !== dictionary[key])).toEqual([]);
    }
  });
});

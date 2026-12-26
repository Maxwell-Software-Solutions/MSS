import { existsSync } from 'fs';
import { join } from 'path';
import { render, screen, within } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Page, { generateMetadata } from './page';
import ReadAloudPage from './ReadAloudPage';
import PrivacyPage from './privacy/page';
import { DEMO_VIDEO, MICROSOFT_STORE_URL, PRIVACY_PATH, READ_ALOUD_CONTENT, STORE_BADGE } from './content';
import { LanguageProvider } from '@/lib/LanguageContext';
import { LEGAL_DOCS } from '@/lib/legal';
import { CONTACT_EMAIL } from '@/app/[lang]/contact/contact.constants';
import sitemap from '@/app/sitemap';
import { PAGES } from '@/lib/seo/data';

jest.mock('@/lib/LanguageContext');

expect.extend(toHaveNoViolations);

const PATH = '/read-aloud-for-code';

function renderPage(language: 'en' | 'lt' = 'en'): ReturnType<typeof render> {
  return render(
    <LanguageProvider initialLanguage={language}>
      <ReadAloudPage />
    </LanguageProvider>,
  );
}

async function renderPrivacy(lang: 'en' | 'lt' = 'en'): Promise<ReturnType<typeof render>> {
  const page = await PrivacyPage({ params: Promise.resolve({ lang }) });
  return render(<LanguageProvider initialLanguage={lang}>{page}</LanguageProvider>);
}

/** Every string of a nested object, so the copy rules can be checked wherever the text is. */
function stringsOf(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(stringsOf);
  if (value && typeof value === 'object') return Object.values(value).flatMap(stringsOf);
  return [];
}

describe('Read Aloud for Code page', () => {
  it('has its own address, a short title and description, and is in the sitemap', async () => {
    expect(PAGES.readAloudForCode?.canonical).toBe(PATH);
    const metadata = await generateMetadata({ params: Promise.resolve({ lang: 'en' }) });
    expect(String(metadata.alternates?.canonical).endsWith(PATH)).toBe(true);
    expect(PAGES.readAloudForCode!.title.length).toBeLessThanOrEqual(60);
    expect(PAGES.readAloudForCode!.description.length).toBeLessThanOrEqual(160);
    const urls = sitemap().map((entry) => entry.url);
    expect(urls.filter((url) => url.endsWith(PATH))).toHaveLength(1);
    expect(urls.filter((url) => url.endsWith(PRIVACY_PATH))).toHaveLength(1);
  });

  it('describes the app as a free Windows app that works with Claude Code', () => {
    renderPage();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Read Aloud for Code');
    expect(screen.getAllByText(/Claude Code/).length).toBeGreaterThan(0);
    const features = screen.getAllByRole('article');
    expect(features).toHaveLength(6);
    expect(within(features[0]!).getByRole('heading', { name: 'Replies as they arrive' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Snip and read' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Read the selection' })).toBeInTheDocument();
  });

  it('lists the system requirements: Windows 10 or 11, x64', () => {
    renderPage();
    const requirements = screen.getByRole('heading', { name: 'System requirements' }).closest('section')!;
    expect(within(requirements).getByText(/Windows 11, or Windows 10 version 22H2, 64-bit \(x64\)/)).toBeInTheDocument();
    expect(within(requirements).getByText(/WSL is not supported yet/)).toBeInTheDocument();
  });

  it('keeps a slot for the 30-second demo', () => {
    const { container } = renderPage();
    const demo = screen.getByRole('figure', { name: 'Demo video' });
    if (DEMO_VIDEO) expect(container.querySelector('video')).toHaveAttribute('src', DEMO_VIDEO.src);
    else expect(within(demo).getByText(/30-second demo/)).toBeInTheDocument();
  });

  it('links to the Microsoft Store from one constant, with the official badge served from this site', () => {
    renderPage();
    const links = screen.getAllByRole('link', { name: STORE_BADGE.en.alt });
    expect(links).toHaveLength(2);
    for (const link of links) {
      expect(link).toHaveAttribute('href', MICROSOFT_STORE_URL);
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
    expect(MICROSOFT_STORE_URL).toMatch(/^https:\/\/apps\.microsoft\.com\//);
    for (const { src } of Object.values(STORE_BADGE)) {
      for (const file of [src, src.replace('-dark.svg', '-light.svg')]) {
        expect(existsSync(join(process.cwd(), 'public', file))).toBe(true);
      }
    }
  });

  it('links to its privacy policy and gives the contact address', () => {
    renderPage();
    for (const link of screen.getAllByRole('link', { name: 'Read the privacy policy' })) {
      expect(link).toHaveAttribute('href', PRIVACY_PATH);
    }
    expect(screen.getByRole('link', { name: CONTACT_EMAIL })).toHaveAttribute('href', `mailto:${CONTACT_EMAIL}`);
  });

  it('shows the Lithuanian text and the Lithuanian badge', () => {
    renderPage('lt');
    expect(screen.getByRole('heading', { name: 'Sistemos reikalavimai' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: STORE_BADGE.lt.alt })).toHaveLength(2);
    expect(document.querySelector('[lang="lt"]')).not.toBeNull();
  });

  it('has the same copy in both languages, no em dashes, and no "Claude" in the product name', () => {
    const shape = (value: unknown): unknown =>
      Array.isArray(value) ? value.map(shape) : value && typeof value === 'object'
        ? Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, shape(inner)]))
        : typeof value;
    expect(shape(READ_ALOUD_CONTENT.lt)).toEqual(shape(READ_ALOUD_CONTENT.en));
    const texts = [
      ...stringsOf(READ_ALOUD_CONTENT),
      ...stringsOf(LEGAL_DOCS.readAloudPrivacy),
      ...stringsOf(PAGES.readAloudForCode),
      ...stringsOf(PAGES.readAloudPrivacy),
    ];
    for (const text of texts) expect(text).not.toContain('—');
    for (const lang of ['en', 'lt'] as const) expect(READ_ALOUD_CONTENT[lang].title).not.toMatch(/claude/i);
  });

  it('says it is not made by Anthropic', () => {
    renderPage();
    expect(screen.getByText(/not made, endorsed or supported by Anthropic/)).toBeInTheDocument();
  });

  it('describes itself to search engines as a free Windows application', () => {
    const { container } = render(
      <LanguageProvider>
        <Page />
      </LanguageProvider>,
    );
    const schemas = [...container.querySelectorAll('script[type="application/ld+json"]')].map(
      (script) => JSON.parse(script.textContent ?? '{}') as Record<string, unknown>,
    );
    const app = schemas.find((schema) => schema['@type'] === 'SoftwareApplication');
    expect(app).toMatchObject({
      name: 'Read Aloud for Code',
      operatingSystem: 'Windows 10, Windows 11',
      offers: { price: '0' },
      downloadUrl: MICROSOFT_STORE_URL,
    });
  });

  it('has no accessibility violations in English or Lithuanian', async () => {
    for (const lang of ['en', 'lt'] as const) {
      const { container, unmount } = renderPage(lang);
      expect(await axe(container)).toHaveNoViolations();
      unmount();
    }
  });
});

describe('Read Aloud for Code privacy policy', () => {
  it('has its own address and is titled for the app', async () => {
    expect(PAGES.readAloudPrivacy?.canonical).toBe(PRIVACY_PATH);
    await renderPrivacy();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Read Aloud for Code Privacy Policy');
  });

  it('states what the app does and does not do with data', async () => {
    await renderPrivacy();
    const short = within(document.getElementById('short') as HTMLElement);
    expect(short.getByText(/We collect nothing/)).toBeInTheDocument();
    expect(short.getByText(/your own Azure Speech resource, with your own key/)).toBeInTheDocument();
    expect(short.getByText(/only after you say yes, and only on your own PC \(127\.0\.0\.1\)/)).toBeInTheDocument();
    expect(short.getByText(/Microsoft’s online speech service/)).toBeInTheDocument();
    expect(short.getByText(/choose a Kokoro or Windows voice in Settings/)).toBeInTheDocument();
    const online = within(document.getElementById('online-voices') as HTMLElement);
    expect(online.getByText(/does not pass through us/)).toBeInTheDocument();
    expect(online.getByRole('link', { name: 'Microsoft Privacy Statement' })).toHaveAttribute(
      'href',
      'https://privacy.microsoft.com/privacystatement',
    );
    const claude = within(document.getElementById('claude-code') as HTMLElement);
    expect(claude.getByText(/backup copy/)).toBeInTheDocument();
    expect(claude.getByText('Disconnect from Claude Code')).toBeInTheDocument();
    expect(within(document.getElementById('stored') as HTMLElement).getAllByRole('row')).toHaveLength(5);
  });

  it('gives the contact address', async () => {
    await renderPrivacy();
    const who = within(document.getElementById('who') as HTMLElement);
    expect(who.getByRole('link', { name: CONTACT_EMAIL })).toHaveAttribute('href', `mailto:${CONTACT_EMAIL}`);
  });

  it('shows the Lithuanian text when asked', async () => {
    await renderPrivacy('lt');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Read Aloud for Code privatumo politika');
    expect(document.querySelector('[lang="lt"]')).not.toBeNull();
  });

  it('has no accessibility violations', async () => {
    const { container } = await renderPrivacy();
    expect(await axe(container)).toHaveNoViolations();
  });
});

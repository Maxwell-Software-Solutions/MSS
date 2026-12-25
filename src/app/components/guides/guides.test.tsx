import { existsSync } from 'fs';
import { join } from 'path';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { LanguageProvider } from '@/lib/LanguageContext';
import { BOOKING_URL } from '@/lib/booking';
import { BLOG_POSTS, PAGES } from '@/lib/seo/data';
import { inlineText, type Inline } from '@/app/[lang]/services/service-pages/types';
import GuidePage from './GuidePage';
import { GUIDES, type GuideKey } from './guides';

expect.extend(toHaveNoViolations);

jest.mock('@/lib/LanguageContext');

const KEYS = Object.keys(GUIDES) as GuideKey[];
const FREE_RULE = 'Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.';

function renderGuide(key: GuideKey): ReturnType<typeof render> {
  return render(
    <LanguageProvider initialLanguage="lt">
      <GuidePage page={key} />
    </LanguageProvider>
  );
}

describe.each(KEYS)('guide %s', (key) => {
  const guide = GUIDES[key];
  const page = PAGES[key]!;

  it('lives under /lt/ with its own page file', () => {
    expect(page.canonical).toMatch(/^\/lt\/[a-z-]+$/);
    expect(existsSync(join(process.cwd(), 'src', 'app', '[lang]', page.canonical, 'page.tsx'))).toBe(true);
  });

  it('has one H1, no skipped heading level, unique ids, the free rule and no dashes', () => {
    const { container } = renderGuide(key);
    expect(container.querySelectorAll('h1')).toHaveLength(1);
    const levels = Array.from(container.querySelectorAll('h1, h2, h3'), (h) => Number(h.tagName[1]));
    levels.forEach((level, i) => i > 0 && expect(level - levels[i - 1]!).toBeLessThanOrEqual(1));
    const ids = Array.from(container.querySelectorAll('[id]'), (node) => node.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(container.textContent).toContain(FREE_RULE);
    expect(container.innerHTML).not.toMatch(/[–—]/);
  });

  it('lists every other guide under "Kiti gidai"', () => {
    const { container } = renderGuide(key);
    const hrefs = Array.from(container.querySelectorAll('#kiti-gidai ~ ul a'), (a) => a.getAttribute('href'));
    expect(hrefs).toEqual(KEYS.filter((other) => other !== key).map((other) => PAGES[other]!.canonical));
  });

  it('links site pages that exist, files that exist and other sites in a new tab', () => {
    const { container } = renderGuide(key);
    const registry = new Set([...Object.values(PAGES), ...Object.values(BLOG_POSTS)].map((entry) => entry.canonical));
    for (const anchor of container.querySelectorAll('a')) {
      const href = anchor.getAttribute('href')!;
      if (href.startsWith('https://')) expect(anchor).toHaveAttribute('target', '_blank');
      else if (href.startsWith('/data/')) expect(existsSync(join(process.cwd(), 'public', href))).toBe(true);
      else expect(registry.has(href.replace(/[?#].*$/, ''))).toBe(true);
    }
    expect(screen.getByRole('link', { name: /Susitarti dėl nemokamo 30 min\. pokalbio/ })).toHaveAttribute('href', BOOKING_URL);
  });

  it('marks up its questions word for word as FAQPage', () => {
    const { container } = renderGuide(key);
    const nodes = Array.from(container.querySelectorAll('script[type="application/ld+json"]'), (s) => JSON.parse(s.textContent!));
    expect(nodes.map((node) => node['@type'])).toEqual(['BreadcrumbList', 'WebPage', 'FAQPage']);
    expect(nodes[2].mainEntity.map((q: { acceptedAnswer: { text: string } }) => q.acceptedAnswer.text)).toEqual(
      guide.faq.map((item) => inlineText(item.answer))
    );
  });

  it('has no accessibility violations', async () => {
    const { container } = renderGuide(key);
    expect(await axe(container)).toHaveNoViolations();
  });
});

it('says in the system guides that we have not loaded an order or an invoice into a client system yet', () => {
  const words = (key: GuideKey): string => GUIDES[key].intro.map((runs: Inline[]) => inlineText(runs)).join(' ');
  for (const key of ['rivileImportLt', 'finvaldaImportLt'] as const) expect(words(key)).toMatch(/užsakymų dar nesame įkėlę/);
  expect(words('rivileInvoicesLt')).toMatch(/sąskaitų dar nesame įkėlę/);
});

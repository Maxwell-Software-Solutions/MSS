/**
 * @jest-environment node
 */
import type { ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ArticleHeader, ArtImage } from './BlogPostLayout';

interface NextImageProps {
  src: string;
  alt: string;
  fill: boolean;
  className: string;
  priority?: boolean;
  fetchPriority?: 'high';
}

// The real next/image (the jest config maps 'next/image' to a test mock), with Next's default image settings: like the
// site's, they serve SVGs as they are
const { default: NextImage } = jest.requireActual<{ default: ComponentType<NextImageProps> }>(
  'next/dist/shared/lib/image-external'
);

const art = { src: '/images/blog/card-code-health.svg', alt: 'Abstract heartbeat pulse over a circuit board' };

// HTML attribute names are case-insensitive: React writes fetchPriority, the browser reads fetchpriority
describe('ArtImage', () => {
  it('renders the server HTML next/image rendered for SVG art loaded first (fetchpriority high, not lazy)', () => {
    const html = renderToStaticMarkup(<ArtImage {...art} priority />);
    expect(html).toBe(
      renderToStaticMarkup(<NextImage {...art} fill className="object-cover" priority fetchPriority="high" />)
    );
    // The same preload link as before too: React adds it for an image that is not lazy
    expect(html).toMatch(/^<link rel="preload" as="image" href="[^"]+" fetchpriority="high"\/><img [^>]*fetchpriority="high"/i);
    expect(html).not.toContain('loading=');
  });

  it('renders the server HTML next/image rendered for other SVG art (lazy)', () => {
    const html = renderToStaticMarkup(<ArtImage {...art} />);
    expect(html).toBe(renderToStaticMarkup(<NextImage {...art} fill className="object-cover" />));
    expect(html).toMatch(/^<img [^>]*loading="lazy"/);
    expect(html).not.toMatch(/fetchpriority|preload/i);
  });
});

describe('ArticleHeader', () => {
  const header = { title: 'A post', readTime: '5 min read', category: 'Code Health' };
  /** The meta line as readers see it: tags dropped, the <time> days kept */
  const meta = (html: string): { text: string; days: string[] } => ({
    text: html.replace(/<[^>]+>/g, ''),
    days: Array.from(html.matchAll(/<time datetime="([^"]+)"/gi), (match) => match[1]!),
  });

  it('shows the updated date also when it equals the published date', () => {
    const { text, days } = meta(
      renderToStaticMarkup(<ArticleHeader {...header} published="2026-12-10" updated="2026-12-10T10:23:00.000Z" />)
    );
    expect(days).toEqual(['2026-12-10', '2026-12-10']);
    expect(text).toContain('Published December 10, 2026•Updated December 10, 2026');
  });

  it('shows a later updated date as given', () => {
    const { text, days } = meta(
      renderToStaticMarkup(<ArticleHeader {...header} published="2024-12-19T00:00:00.000Z" updated="2026-12-10" />)
    );
    expect(days).toEqual(['2024-12-19', '2026-12-10']);
    expect(text).toContain('Published December 19, 2024•Updated December 10, 2026');
  });

  it('shows the published date as the updated date when no updated date is given, in Lithuanian too', () => {
    const { text, days } = meta(renderToStaticMarkup(<ArticleHeader {...header} published="2026-12-10" lang="lt" />));
    expect(days).toEqual(['2026-12-10', '2026-12-10']);
    expect(text).toContain('Paskelbta 2026 m. gruodžio 10 d.•Atnaujinta 2026 m. gruodžio 10 d.');
  });
});

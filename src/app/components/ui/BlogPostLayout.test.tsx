/**
 * @jest-environment node
 */
import type { ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ArtImage } from './BlogPostLayout';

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

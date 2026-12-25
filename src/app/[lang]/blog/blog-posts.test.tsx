import { existsSync, readFileSync } from 'fs';
import { join } from 'path';
import { render, screen, within } from '@testing-library/react';
import type { ReactElement } from 'react';
import type { Metadata } from 'next';
import { isAiPostSlug } from '@/lib/seo/blog-ai-posts';
import { BLOG_POSTS, SITE_CONFIG } from '@/lib/seo/data';
import { generateBlogMetadata } from '@/lib/seo/utils';
import { toSchemaDateTime } from '@/lib/seo/structured-data';
import SolidPage, { metadata as solidMetadata } from './solid-principles/page';
import TddPage, { metadata as tddMetadata } from './test-driven-development/page';
import RefactoringPage, { metadata as refactoringMetadata } from './refactoring-legacy-code/page';
import MicroservicesPage, { metadata as microservicesMetadata } from './microservices-architecture/page';
import CicdPage, { metadata as cicdMetadata } from './ci-cd-pipelines/page';
import ApiDesignPage, { metadata as apiDesignMetadata } from './api-design-best-practices/page';
import CodeHealthPage, { metadata as codeHealthMetadata } from './code-health-audit-business-impact/page';
import SprintPage, { metadata as sprintMetadata } from './what-to-expect-2-week-sprint/page';

const SITE = SITE_CONFIG.url;
const DASHES = /[\u2013\u2014]/;

const posts: Array<[string, () => ReactElement, Metadata]> = [
  ['solid-principles', SolidPage, solidMetadata],
  ['test-driven-development', TddPage, tddMetadata],
  ['refactoring-legacy-code', RefactoringPage, refactoringMetadata],
  ['microservices-architecture', MicroservicesPage, microservicesMetadata],
  ['ci-cd-pipelines', CicdPage, cicdMetadata],
  ['api-design-best-practices', ApiDesignPage, apiDesignMetadata],
  ['code-health-audit-business-impact', CodeHealthPage, codeHealthMetadata],
  ['what-to-expect-2-week-sprint', SprintPage, sprintMetadata],
];

const dateFormat = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
const shown = (iso: string): string => dateFormat.format(new Date(`${iso.slice(0, 10)}T00:00:00Z`));

function jsonLd(container: HTMLElement): Array<Record<string, unknown>> {
  return Array.from(container.querySelectorAll('script[type="application/ld+json"]')).map(
    (script) => JSON.parse(script.textContent ?? '{}') as Record<string, unknown>
  );
}

describe('blog posts', () => {
  it('covers every older post in the registry (the AI posts have their own suite in ai-posts/)', () => {
    expect(posts.map(([slug]) => slug).sort()).toEqual(
      Object.keys(BLOG_POSTS)
        .filter((slug) => !isAiPostSlug(slug))
        .sort()
    );
  });

  describe.each(posts)('%s', (slug, Page, metadata) => {
    const post = BLOG_POSTS[slug]!;

    it('has one h1, equal to the registry title (the BlogPosting headline and og:title)', () => {
      const { container } = render(<Page />);
      const h1s = container.querySelectorAll('h1');
      expect(h1s).toHaveLength(1);
      expect(h1s[0]?.textContent?.trim()).toBe(post.title);
    });

    it('never skips a heading level', () => {
      const { container } = render(<Page />);
      const headings = Array.from(container.querySelectorAll('h1, h2, h3, h4, h5, h6'));
      const levels = headings.map((h) => Number(h.tagName.slice(1)));
      expect(levels[0]).toBe(1);
      const skips = levels
        .map((level, i) => ({ level, previous: i === 0 ? 0 : levels[i - 1]!, text: headings[i]?.textContent }))
        .filter(({ level, previous }) => level > previous + 1);
      expect(skips).toEqual([]);
    });

    it('has no duplicate element ids', () => {
      const { container } = render(<Page />);
      const ids = Array.from(container.querySelectorAll('[id]')).map((element) => element.id);
      expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);
    });

    it('shows the byline and the dates the registry and the sitemap hold', () => {
      const { container } = render(<Page />);
      const meta = container.querySelector('.article-meta') as HTMLElement;
      expect(meta).not.toBeNull();
      expect(meta.textContent).toContain(`By ${post.author}`);
      expect(within(meta).getByRole('link', { name: post.author })).toHaveAttribute('href', '/about');
      const times = Array.from(meta.querySelectorAll('time'));
      expect(times.map((time) => time.getAttribute('datetime'))).toEqual([
        post.publishedTime.slice(0, 10),
        post.modifiedTime.slice(0, 10),
      ]);
      expect(times.map((time) => time.textContent)).toEqual([shown(post.publishedTime), shown(post.modifiedTime)]);
      expect(meta.textContent).toContain(`Published ${shown(post.publishedTime)}`);
      expect(meta.textContent).toContain(`Updated ${shown(post.modifiedTime)}`);
    });

    it('loads its hero art first', () => {
      const { container } = render(<Page />);
      const hero = container.querySelector('.article-art img');
      expect(hero).toHaveAttribute('fetchpriority', 'high');
      expect(hero).not.toHaveAttribute('loading');
      expect(hero?.getAttribute('alt')).toBeTruthy();
      // Any other art on the page waits until it is near the screen
      container.querySelectorAll('.art img').forEach((image) => {
        if (image !== hero) expect(image).toHaveAttribute('loading', 'lazy');
      });
    });

    it('carries a BlogPosting and a BreadcrumbList from the registry', () => {
      const { container } = render(<Page />);
      const nodes = jsonLd(container);
      expect(nodes.map((node) => node['@type'])).toEqual(['BreadcrumbList', 'BlogPosting']);
      const url = `${SITE}${post.canonical}`;
      expect(nodes[0]?.['itemListElement']).toEqual([
        expect.objectContaining({ position: 1, item: `${SITE}/` }),
        expect.objectContaining({ position: 2, item: `${SITE}/blog` }),
        expect.objectContaining({ position: 3, item: url }),
      ]);
      expect(nodes[1]).toMatchObject({
        '@id': `${url}#article`,
        headline: post.title,
        datePublished: toSchemaDateTime(post.publishedTime),
        dateModified: toSchemaDateTime(post.modifiedTime),
        author: { '@id': `${SITE}/#organization` },
        publisher: { '@id': `${SITE}/#organization` },
        image: { url: `${SITE}/blog/${slug}/opengraph-image/og`, width: 1200, height: 630 },
      });
    });

    it('takes its metadata from the registry: article, own URL, English, own share image', () => {
      expect(metadata).toEqual(generateBlogMetadata(slug));
      const url = `${SITE}${post.canonical}`;
      expect(metadata.alternates?.canonical).toBe(url);
      expect(metadata.openGraph).toMatchObject({
        type: 'article',
        url,
        locale: 'en_US',
        publishedTime: post.publishedTime,
        modifiedTime: post.modifiedTime,
      });
      expect(JSON.stringify(metadata.openGraph?.images)).toContain(`${SITE}/blog/${slug}/opengraph-image/og`);
    });

    it('ends with links to related posts', () => {
      render(<Page />);
      const related = screen.getByRole('region', { name: 'Related Reading' });
      const links = within(related).getAllByRole('link');
      expect(links).toHaveLength(3);
      const canonicals = Object.values(BLOG_POSTS).map((other) => other.canonical);
      links.forEach((link) => {
        expect(canonicals).toContain(link.getAttribute('href'));
        expect(link).not.toHaveAttribute('href', post.canonical);
      });
    });

    it('keeps decorative bullets out of the text screen readers get', () => {
      const { container } = render(<Page />);
      container.querySelectorAll('[aria-hidden="true"]').forEach((node) => node.remove());
      expect(container.textContent).not.toContain('•');
    });

    it('shows no en or em dash', () => {
      const { container } = render(<Page />);
      expect(container.innerHTML).not.toMatch(DASHES);
    });
  });

  describe('refactoring-legacy-code', () => {
    it('renders each section once (no stub copies at the end)', () => {
      const { container } = render(<RefactoringPage />);
      const h2s = Array.from(container.querySelectorAll('h2')).map((h) => h.textContent);
      expect(h2s.filter((text, index) => h2s.indexOf(text) !== index)).toEqual([]);
      expect(screen.queryByText(/Real-World Refactoring Case Studies/)).not.toBeInTheDocument();
      ['refactoring-strategies', 'step-by-step-process', 'tools-and-techniques', 'common-pitfalls', 'measuring-success', 'case-studies'].forEach(
        (id) => expect(container.querySelectorAll(`[id="${id}"]`)).toHaveLength(1)
      );
    });

    it('names the pattern in its hero art as the text does', () => {
      const svg = readFileSync(join(process.cwd(), 'public/images/blog/refactoring-legacy-code.svg'), 'utf8');
      expect(svg).toContain('Strangler Fig Pattern');
    });

    it('no longer loads the split-out stub sections', () => {
      const dir = join(process.cwd(), 'src', 'app', '[lang]', 'blog', 'refactoring-legacy-code');
      expect(readFileSync(join(dir, 'page.tsx'), 'utf8')).not.toMatch(/next\/dynamic|\.\/sections\//);
      expect(existsSync(join(dir, 'sections'))).toBe(false);
    });
  });

  it.each([
    ['solid-principles', SolidPage, 'Code Quality Audit service', '/services/code-audit'],
    ['api-design-best-practices', ApiDesignPage, 'code audit', '/services/code-audit'],
    ['code-health-audit-business-impact', CodeHealthPage, 'full architecture, security, and performance review', '/services/code-audit'],
    ['ci-cd-pipelines', CicdPage, 'CI/CD Accelerator package', '/services/packages#ci-cd-accelerator'],
    ['microservices-architecture', MicroservicesPage, 'Reliability Engineering service', '/services#engineering'],
    ['refactoring-legacy-code', RefactoringPage, 'Technical Debt Reduction service', '/services#engineering'],
    ['test-driven-development', TddPage, 'Testing Strategy & Implementation service', '/services#engineering'],
  ] as const)('%s links the service it names to the page about it', (_slug, Page, name, href) => {
    render(<Page />);
    expect(screen.getByRole('link', { name })).toHaveAttribute('href', href);
  });

  it('ci-cd-pipelines links the report its figures come from', () => {
    render(<CicdPage />);
    expect(screen.getByRole('link', { name: '2016 State of DevOps Report' })).toHaveAttribute(
      'href',
      'https://dora.dev/research/2016/'
    );
  });

  it.each([
    ['ci-cd-pipelines', CicdPage, "Google's testing blog", 'https://testing.googleblog.com/2015/04/just-say-no-to-more-end-to-end-tests.html'],
    ['ci-cd-pipelines', CicdPage, 'ten-minute build', 'https://martinfowler.com/articles/continuousIntegration.html'],
    ['ci-cd-pipelines', CicdPage, 'DORA metrics', 'https://dora.dev/guides/dora-metrics/'],
    ['api-design-best-practices', ApiDesignPage, "Roy Fielding's dissertation", 'https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm'],
    ['api-design-best-practices', ApiDesignPage, 'RFC 9110', 'https://www.rfc-editor.org/rfc/rfc9110.html#name-status-codes'],
    ['api-design-best-practices', ApiDesignPage, 'RFC 6585', 'https://www.rfc-editor.org/rfc/rfc6585.html#section-4'],
    ['api-design-best-practices', ApiDesignPage, 'OpenAPI', 'https://spec.openapis.org/oas/latest.html'],
  ] as const)('%s links the primary source of "%s"', (_slug, Page, name, href) => {
    render(<Page />);
    expect(screen.getByRole('link', { name })).toHaveAttribute('href', href);
  });

  it('api-design-best-practices names 422 as RFC 9110 does', () => {
    render(<ApiDesignPage />);
    expect(screen.getByText('422 Unprocessable Content:')).toBeInTheDocument();
    expect(screen.queryByText(/Unprocessable Entity/)).not.toBeInTheDocument();
  });

  it('api-design-best-practices offers the code audit, not an API audit service that does not exist', () => {
    render(<ApiDesignPage />);
    expect(screen.getByRole('link', { name: 'Ask about a code audit' })).toHaveAttribute('href', '/contact');
    expect(screen.queryByText(/API Audit/)).not.toBeInTheDocument();
  });

  it('ci-cd-pipelines gives the current DORA metrics and promises nothing the package does not list', () => {
    const { container } = render(<CicdPage />);
    expect(container.textContent).toContain('DORA now uses five, with failed deployment recovery time in place of MTTR');
    expect(container.textContent).not.toContain('track the result with the DORA metrics');
  });

  // The microservices post was "discovered, not indexed" on 17 Dec 2026: related older posts link to it in their text
  it.each([
    ['api-design-best-practices', ApiDesignPage, 'microservices'],
    ['ci-cd-pipelines', CicdPage, 'microservices'],
    ['code-health-audit-business-impact', CodeHealthPage, 'microservices migration'],
    ['refactoring-legacy-code', RefactoringPage, 'monolith'],
  ] as const)('%s links "%s" to the microservices post', (_slug, Page, name) => {
    render(<Page />);
    expect(screen.getByRole('link', { name })).toHaveAttribute('href', '/blog/microservices-architecture');
  });

  it.each([
    ['code-health-audit-business-impact', CodeHealthPage, '/images/blog/card-code-health.svg'],
    ['what-to-expect-2-week-sprint', SprintPage, '/images/blog/card-sprint.svg'],
  ] as const)('%s shows its own art, not the art of another post', (_slug, Page, art) => {
    const { container } = render(<Page />);
    expect(container.querySelector('.article-art img')).toHaveAttribute('src', art);
  });
});

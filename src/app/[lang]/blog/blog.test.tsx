import { render, screen, within } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import type { ImgHTMLAttributes, ReactElement } from 'react';
import BlogIndexPage, { generateMetadata } from './page';
import { BLOG_POSTS } from '@/lib/seo/data';
import en from '@/lib/translations/en.json';
import lt from '@/lib/translations/lt.json';

expect.extend(toHaveNoViolations);

// Keeps priority and fetchPriority visible, so the test can see which card image loads first
jest.mock('next/image', () => ({
  __esModule: true,
  default: function MockImage({
    priority,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    fill: _fill,
    ...rest
  }: ImgHTMLAttributes<HTMLImageElement> & { priority?: boolean; fill?: boolean }): ReactElement {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...rest} data-priority={priority ? 'true' : undefined} />;
  },
}));

const SITE = 'https://www.maxwellsoftwaresolutions.com';
const DASHES = /[\u2013\u2014]/;

async function renderBlog(lang: 'en' | 'lt'): Promise<ReturnType<typeof render>> {
  return render(await BlogIndexPage({ params: Promise.resolve({ lang }) }));
}

function jsonLd(container: HTMLElement): Array<Record<string, unknown>> {
  return Array.from(container.querySelectorAll('script[type="application/ld+json"]')).map(
    (script) => JSON.parse(script.textContent ?? '{}') as Record<string, unknown>
  );
}

function headingLevels(container: HTMLElement): number[] {
  return Array.from(container.querySelectorAll('h1, h2, h3, h4, h5, h6')).map((h) => Number(h.tagName.slice(1)));
}

describe('Blog page (English)', () => {
  it('renders the main heading and the page description', async () => {
    await renderBlog('en');
    expect(screen.getByRole('heading', { level: 1, name: en['blog.title'] })).toBeInTheDocument();
    expect(screen.getByText(en['blog.subtitle'])).toBeInTheDocument();
    expect(screen.getByText('Engineering Insights')).toBeInTheDocument();
  });

  it('has a card for every post, linking to the post and dated as the registry dates it', async () => {
    const { container } = await renderBlog('en');
    const cards = container.querySelectorAll('article a.post');
    expect(cards).toHaveLength(Object.keys(BLOG_POSTS).length);
    for (const post of Object.values(BLOG_POSTS)) {
      const card = container.querySelector(`a.post[href="${post.canonical}"]`) as HTMLElement;
      expect(card).not.toBeNull();
      const time = card.querySelector('time') as HTMLTimeElement;
      expect(time.getAttribute('datetime')).toBe(post.publishedTime.slice(0, 10));
    }
    expect(screen.getAllByText('December 19, 2024')).toHaveLength(3);
    expect(screen.getAllByText('March 28, 2026')).toHaveLength(2);
    expect(screen.getByText('December 20, 2024')).toBeInTheDocument();
    expect(screen.getByText('December 21, 2024')).toBeInTheDocument();
    expect(screen.getByText('December 22, 2024')).toBeInTheDocument();
  });

  it('renders the SOLID Principles card', async () => {
    await renderBlog('en');
    const solidPost = screen.getByRole('link', { name: /SOLID Principles/i });
    expect(solidPost).toHaveAttribute('href', '/blog/solid-principles');
    expect(screen.getByText(/Master the five SOLID principles/i)).toBeInTheDocument();
    expect(within(solidPost).getByText(/8 min read/i)).toBeInTheDocument();
    expect(within(solidPost).getByText('Software Architecture')).toBeInTheDocument();
  });

  it('renders the Test-Driven Development and Refactoring Legacy Code cards', async () => {
    await renderBlog('en');
    expect(screen.getByRole('link', { name: /Test-Driven Development/i })).toBeInTheDocument();
    expect(screen.getByText(/Discover how TDD reduces costs/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Refactoring Legacy Code/i })).toBeInTheDocument();
  });

  it('renders card images with descriptive alt text, the first one loaded first', async () => {
    const { container } = await renderBlog('en');
    expect(screen.getByAltText('Abstract coloured vertical blocks representing the five SOLID principles')).toBeInTheDocument();
    expect(screen.getByAltText('Abstract red green and blue circles representing the TDD cycle')).toBeInTheDocument();
    const images = Array.from(container.querySelectorAll('img'));
    expect(images).toHaveLength(8);
    expect(images[0]).toHaveAttribute('fetchpriority', 'high');
    expect(images[0]).toHaveAttribute('data-priority', 'true');
    images.slice(1).forEach((image) => {
      expect(image).not.toHaveAttribute('fetchpriority');
      expect(image).not.toHaveAttribute('data-priority');
    });
  });

  it('renders "Read more" for each post', async () => {
    await renderBlog('en');
    expect(screen.getAllByText(en['blog.readMore'])).toHaveLength(8);
  });

  it('has an h1, then one h2 per card, and no skipped heading level', async () => {
    const { container } = await renderBlog('en');
    expect(headingLevels(container)).toEqual([1, 2, 2, 2, 2, 2, 2, 2, 2]);
  });

  it('describes itself as a collection page under Home, in English', async () => {
    const { container } = await renderBlog('en');
    const nodes = jsonLd(container);
    const breadcrumb = nodes.find((node) => node['@type'] === 'BreadcrumbList');
    expect(breadcrumb?.['itemListElement']).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
    ]);
    const page = nodes.find((node) => node['@type'] === 'CollectionPage');
    expect(page?.['@id']).toBe(`${SITE}/blog#webpage`);
    expect(page?.['inLanguage']).toBe('en');
    expect(page?.['breadcrumb']).toEqual({ '@id': `${SITE}/blog#breadcrumb` });
  });

  it('takes its title, description and links from the registry', async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ lang: 'en' }) });
    expect(metadata.title).toBe('Software Engineering Insights and Guides');
    expect(metadata.alternates?.canonical).toBe(`${SITE}/blog`);
    expect(metadata.alternates?.languages).toEqual({
      en: `${SITE}/blog`,
      lt: `${SITE}/blog?lang=lt`,
      'x-default': `${SITE}/blog`,
    });
    expect(metadata.openGraph).toMatchObject({ url: `${SITE}/blog`, locale: 'en_US' });
  });

  it('shows no en or em dash', async () => {
    const { container } = await renderBlog('en');
    expect(container.innerHTML).not.toMatch(DASHES);
  });

  it('has no accessibility violations', async () => {
    const { container } = await renderBlog('en');
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Blog page (Lithuanian)', () => {
  it('is in Lithuanian: heading, eyebrow, cards, dates and image descriptions', async () => {
    const { container } = await renderBlog('lt');
    expect(screen.getByRole('heading', { level: 1, name: lt['blog.title'] })).toBeInTheDocument();
    expect(screen.getByText(lt['blog.subtitle'])).toBeInTheDocument();
    expect(screen.getByText('Tinklaraštis')).toBeInTheDocument();
    expect(screen.queryByText('Engineering Insights')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: lt['blog.solid.title'] })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: new RegExp(lt['blog.solid.title'].slice(0, 12)) })).toHaveAttribute(
      'href',
      '/blog/solid-principles'
    );
    expect(screen.getAllByText(lt['blog.readMore'])).toHaveLength(8);
    expect(screen.getAllByText('2024 m. gruodžio 19 d.')).toHaveLength(3);
    expect(screen.getAllByText('2026 m. kovo 28 d.')).toHaveLength(2);
    expect(screen.queryByText(/December|March/)).not.toBeInTheDocument();
    expect(
      screen.getByAltText('Abstraktūs spalvoti vertikalūs blokai, simbolizuojantys penkis SOLID principus')
    ).toBeInTheDocument();
    expect(screen.queryByAltText(/^Abstract /)).not.toBeInTheDocument();
    container.querySelectorAll('img').forEach((image) => expect(image.getAttribute('alt')).toMatch(/^Abstrakt/));
  });

  it('marks the card links as leading to English posts', async () => {
    const { container } = await renderBlog('lt');
    container.querySelectorAll('a.post').forEach((link) => expect(link).toHaveAttribute('hreflang', 'en'));
  });

  it('describes itself in Lithuanian, at the Lithuanian address', async () => {
    const { container } = await renderBlog('lt');
    const nodes = jsonLd(container);
    const breadcrumb = nodes.find((node) => node['@type'] === 'BreadcrumbList');
    expect(breadcrumb?.['itemListElement']).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Pradžia', item: `${SITE}/?lang=lt` },
      { '@type': 'ListItem', position: 2, name: 'Tinklaraštis', item: `${SITE}/blog?lang=lt` },
    ]);
    const page = nodes.find((node) => node['@type'] === 'CollectionPage');
    expect(page?.['@id']).toBe(`${SITE}/blog?lang=lt#webpage`);
    expect(page?.['inLanguage']).toBe('lt');
    expect(page?.['name']).toBe('Straipsniai apie programinės įrangos kūrimą | Maxwell');
  });

  it('takes the Lithuanian title, description and address from the registry', async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ lang: 'lt' }) });
    expect(metadata.title).toBe('Straipsniai apie programinės įrangos kūrimą');
    expect(metadata.alternates?.canonical).toBe(`${SITE}/blog?lang=lt`);
    expect(metadata.openGraph).toMatchObject({ url: `${SITE}/blog?lang=lt`, locale: 'lt_LT' });
  });

  it('shows no en or em dash', async () => {
    const { container } = await renderBlog('lt');
    expect(container.innerHTML).not.toMatch(DASHES);
  });

  it('has no accessibility violations', async () => {
    const { container } = await renderBlog('lt');
    expect(await axe(container)).toHaveNoViolations();
  });
});

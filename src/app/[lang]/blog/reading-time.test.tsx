import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { LanguageProvider } from '@/lib/LanguageContext';
import { AI_BLOG_POSTS, AI_POST_SLUGS } from '@/lib/seo/blog-ai-posts';
import { BLOG_POSTS } from '@/lib/seo/data';
import AiPost from './ai-posts/AiPost';
import ApiDesignPage from './api-design-best-practices/page';
import CicdPage from './ci-cd-pipelines/page';
import CodeHealthPage from './code-health-audit-business-impact/page';
import MicroservicesPage from './microservices-architecture/page';
import RefactoringPage from './refactoring-legacy-code/page';
import SolidPage from './solid-principles/page';
import TddPage from './test-driven-development/page';
import SprintPage from './what-to-expect-2-week-sprint/page';

jest.mock('@/lib/LanguageContext');

const olderPosts: Record<string, () => ReactElement> = {
  'api-design-best-practices': ApiDesignPage,
  'ci-cd-pipelines': CicdPage,
  'code-health-audit-business-impact': CodeHealthPage,
  'microservices-architecture': MicroservicesPage,
  'refactoring-legacy-code': RefactoringPage,
  'solid-principles': SolidPage,
  'test-driven-development': TddPage,
  'what-to-expect-2-week-sprint': SprintPage,
};

/** Every post page: name, content, and the reading time the registry gives it (page, card and share image show it) */
const posts: Array<[string, () => ReactElement, string]> = [
  ...Object.entries(olderPosts).map(([slug, Page]): [string, () => ReactElement, string] => [slug, Page, BLOG_POSTS[slug]!.readTime]),
  ...AI_POST_SLUGS.flatMap((slug): Array<[string, () => ReactElement, string]> => [
    [`${slug} (en)`, () => <AiPost slug={slug} lang="en" />, AI_BLOG_POSTS[slug].readTime],
    [`${slug} (lt)`, () => <AiPost slug={slug} lang="lt" />, AI_BLOG_POSTS[slug].lt.readTime],
  ]),
];

/** Not the post's text: header, contents list, related posts, drawings, and words only screen readers get or miss */
const NOT_BODY = '.article-head, .toc, .related-reading, .sr-only, [aria-hidden="true"], svg, script';
const INLINE = 'a, b, code, em, i, small, span, strong, sub, sup, time';

/** The one rule for every post: words of the rendered body divided by 220, rounded up, at least 1 */
function readingMinutes(article: Element): number {
  article.querySelectorAll(NOT_BODY).forEach((node) => node.remove());
  // Text of neighbouring blocks (cells, list items) must not run together into one word
  article.querySelectorAll('*').forEach((node) => {
    if (!node.matches(INLINE)) node.after(' ');
  });
  const words = (article.textContent ?? '').split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word));
  return Math.max(1, Math.ceil(words.length / 220));
}

describe('reading times', () => {
  it('covers every post in the registry', () => {
    expect([...Object.keys(olderPosts), ...AI_POST_SLUGS].sort()).toEqual(Object.keys(BLOG_POSTS).sort());
  });

  // A small edit may move the exact number by one; set the registry's readTime again when this fails
  it.each(posts)('%s: the shown time is within 2 minutes of the text', (_name, Page, readTime) => {
    const { container } = render(<Page />, { wrapper: LanguageProvider });
    expect(container.querySelector('.article-meta')?.textContent).toContain(readTime);
    const minutes = readingMinutes(container.querySelector('article.article')!);
    expect(Math.abs(Number.parseInt(readTime, 10) - minutes)).toBeLessThanOrEqual(2);
  });
});

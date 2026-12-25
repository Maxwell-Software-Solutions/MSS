import { AI_POST_SLUGS } from '@/lib/seo/blog-ai-posts';
import { aiPostSchemas } from '@/app/[lang]/blog/ai-posts/seo';
import { BLOG_POSTS, PAGES } from '../data';
import { toSchemaDateTime } from './date';
import { generateBlogPostingSchema, generateWebPageSchema } from '.';
import type { JsonLdNode } from './types';

const DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?(Z|[+-]\d{2}:\d{2})$/;
const DATE_KEYS = ['datePublished', 'dateModified', 'dateCreated', 'uploadDate'];

/** Every schema date found anywhere in a node, as "key=value" */
function collectDates(value: unknown, found: Array<[string, unknown]> = []): Array<[string, unknown]> {
  if (Array.isArray(value)) {
    value.forEach((item) => collectDates(item, found));
  } else if (value && typeof value === 'object') {
    for (const [key, inner] of Object.entries(value)) {
      if (DATE_KEYS.includes(key)) found.push([key, inner]);
      else collectDates(inner, found);
    }
  }
  return found;
}

function expectFullDateTimes(nodes: JsonLdNode[]): number {
  const dates = collectDates(nodes);
  for (const [key, value] of dates) {
    expect(`${key}=${String(value)}`).toMatch(new RegExp(`^${key}=${DATE_TIME.source.slice(1)}`));
  }
  return dates.length;
}

describe('toSchemaDateTime', () => {
  it('adds midnight UTC to a date-only value', () => {
    expect(toSchemaDateTime('2026-12-10')).toBe('2026-12-10T00:00:00.000Z');
  });

  it('returns full date-times unchanged', () => {
    expect(toSchemaDateTime('2024-12-20T00:00:00.000Z')).toBe('2024-12-20T00:00:00.000Z');
    expect(toSchemaDateTime('2026-12-10T10:23:00.000Z')).toBe('2026-12-10T10:23:00.000Z');
    expect(toSchemaDateTime('2026-12-10T10:23:00+02:00')).toBe('2026-12-10T10:23:00+02:00');
  });

  it('is idempotent', () => {
    expect(toSchemaDateTime(toSchemaDateTime('2026-12-10'))).toBe('2026-12-10T00:00:00.000Z');
  });
});

describe('every JSON-LD date is a full date-time with a timezone', () => {
  it.each(AI_POST_SLUGS.flatMap((slug) => [[slug, 'en'] as const, [slug, 'lt'] as const]))(
    'AI post %s (%s)',
    (slug, lang) => {
      expect(expectFullDateTimes(aiPostSchemas(slug, lang, []))).toBeGreaterThanOrEqual(3);
    }
  );

  it.each(Object.keys(BLOG_POSTS))('BlogPosting %s', (slug) => {
    expect(expectFullDateTimes([generateBlogPostingSchema(slug)])).toBe(2);
  });

  it('WebPage nodes of every registered page, in both languages', () => {
    for (const page of Object.values(PAGES)) {
      for (const path of [page.canonical, `${page.canonical}?lang=lt`]) {
        const node = generateWebPageSchema({ path, name: 'x', description: 'y', lang: path.includes('lt') ? 'lt' : 'en' });
        expectFullDateTimes([node]);
      }
    }
  });
});

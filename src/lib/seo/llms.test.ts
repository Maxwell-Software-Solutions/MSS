/** @jest-environment node */
import { readFileSync } from 'fs';
import { join } from 'path';
import { isBilingualPath } from '@/lib/localize';
import { AI_POST_SLUGS } from './blog-ai-posts';
import { BLOG_POSTS, MORE_SERVICE_KEYS, PAGES, SERVICES, SERVICE_ANCHORS, SITE_CONFIG } from './data';

// Line endings as committed (a Windows checkout may turn them into CRLF)
const text = readFileSync(join(process.cwd(), 'public', 'llms.txt'), 'utf8').replace(/\r\n/g, '\n');
const links = Array.from(text.matchAll(/\]\((https:\/\/[^)\s]+)\)/g), (match) => match[1]!);
// Pages of the site; /llms-full.txt is the full text, built by a route (its own test: llms-full.test.ts)
const FULL = `${SITE_CONFIG.url}/llms-full.txt`;
const ownLinks = links.filter((link) => link.startsWith(`${SITE_CONFIG.url}/`) && link !== FULL);

describe('llms.txt', () => {
  it('follows the format: H1, summary blockquote, linked sections', () => {
    expect(text.startsWith('# Maxwell Software Solutions\n\n> ')).toBe(true);
    expect(text).toMatch(/^## Services$/m);
    expect(text).toMatch(/^## AI articles$/m);
  });

  it('links /llms-full.txt, the full text built from the same content as the pages', () => {
    expect(links).toContain(FULL);
  });

  it('links only pages of the site that exist, with ?lang=lt only on pages that have a Lithuanian version', () => {
    const registry = new Set([...Object.values(PAGES), ...Object.values(BLOG_POSTS)].map((page) => page.canonical));
    expect(ownLinks.length).toBeGreaterThan(30);
    for (const link of ownLinks) {
      const url = new URL(link);
      expect(registry.has(url.pathname)).toBe(true);
      expect(url.hash).toBe('');
      if (url.search) {
        expect(url.search).toBe('?lang=lt');
        expect(isBilingualPath(url.pathname)).toBe(true);
      }
    }
  });

  it('lists the AI service pages (the six, AI training and invoice checking) and every AI article, in English and Lithuanian', () => {
    for (const anchor of [...SERVICE_ANCHORS, ...MORE_SERVICE_KEYS]) {
      const path = PAGES[SERVICES[anchor].pageKey]!.canonical;
      expect(ownLinks).toContain(`${SITE_CONFIG.url}${path}`);
      expect(ownLinks).toContain(`${SITE_CONFIG.url}${path}?lang=lt`);
    }
    for (const slug of AI_POST_SLUGS) {
      expect(ownLinks).toContain(`${SITE_CONFIG.url}/blog/${slug}`);
      expect(ownLinks).toContain(`${SITE_CONFIG.url}/blog/${slug}?lang=lt`);
    }
  });

  it('lists every Lithuanian-only page: the document check, the list tool and the guides', () => {
    const pages = Object.values(PAGES).filter((page) => page.canonical.startsWith('/lt/'));
    expect(pages.length).toBeGreaterThan(2);
    for (const page of pages) expect(ownLinks).toContain(`${SITE_CONFIG.url}${page.canonical}`);
  });
});

import { PAGES, SITE_CONFIG, type PageMetadata } from './data';

/** One share image: the language and name in its address, and the words on it */
export interface PageCard {
  lang: 'en' | 'lt';
  name: string;
  title: string;
}

/** A page's share image as Open Graph describes it */
export interface PageImage {
  url: string;
  width: number;
  height: number;
  alt: string;
  type: string;
}

/**
 * The share image of a page version. The words are the registry title of that version without the brand (the logo is
 * on the image), so they cannot drift from the page. A page without a Lithuanian version has its English image in both
 * languages; a page under /lt/ has only a Lithuanian one.
 */
function pageCard(page: PageMetadata, lang?: string): PageCard {
  const lt = lang === 'lt' ? page.lt : undefined;
  return {
    lang: lt || page.canonical.startsWith('/lt/') ? 'lt' : 'en',
    name: page.canonical.replace(/^\/(lt\/)?/, '').replaceAll('/', '-') || 'home',
    title: (lt ?? page).title.split(' | ')[0]!,
  };
}

/** Every page image there is, one per indexed page address; src/app/og/[lang]/[image]/route.tsx draws them */
export const PAGE_CARDS: readonly PageCard[] = Object.values(PAGES).flatMap((page) =>
  page.lt ? [pageCard(page, 'en'), pageCard(page, 'lt')] : [pageCard(page)]
);

/**
 * The share image of a page version, absolute: /og/en/services-ai-agents.png, /og/lt/home.png.
 */
export function pageImage(page: PageMetadata, lang?: string): PageImage {
  const card = pageCard(page, lang);
  return {
    url: `${SITE_CONFIG.url}/og/${card.lang}/${card.name}.png`,
    width: 1200,
    height: 630,
    alt: `${SITE_CONFIG.name}. ${card.title}`,
    type: 'image/png',
  };
}

/**
 * @jest-environment node
 */
import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LanguageProvider } from '@/lib/LanguageContext';
import HeroStage from './HeroStage';

jest.mock('@/lib/LanguageContext');

// The Link the App Router renders (next/link resolves to the Pages Router one outside a Next build). Its router code
// needs the RSC client a Next build provides; rendering a link never calls it.
jest.mock('next/link', () => jest.requireActual('next/dist/client/app-dir/link'));
jest.mock('react-server-dom-webpack/client', () => ({}), { virtual: true });

// The hero is protected: its buttons stay plain next/link, which prefetches /contact and /services as soon as they are
// on screen, as before. IntentLink (prefetch on intent) must not reach them.
jest.mock('@/app/components/IntentLink', () => ({ __esModule: true, default: jest.fn(() => null) }));

const heroHtml = (lang: 'en' | 'lt'): string =>
  renderToStaticMarkup(
    <LanguageProvider initialLanguage={lang}>
      <HeroStage />
    </LanguageProvider>
  );

describe('HeroStage buttons', () => {
  it.each([
    ['en', ['/contact', '/services']],
    ['lt', ['/contact?lang=lt', '/services?lang=lt']],
  ] as const)('stay plain next/link, in the page language (%s)', (lang, hrefs) => {
    const html = heroHtml(lang);
    const actions = /<div class="hero-actions[^"]*">(.*?)<\/div>/.exec(html)?.[1] ?? '';
    expect(Array.from(actions.matchAll(/<a [^>]*href="([^"]*)"/g), (match) => match[1])).toEqual(hrefs);
    const intentLink = jest.requireMock<{ default: jest.Mock<ReactElement | null> }>('@/app/components/IntentLink');
    expect(intentLink.default).not.toHaveBeenCalled();
  });
});

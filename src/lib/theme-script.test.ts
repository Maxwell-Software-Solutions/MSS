import { readFileSync } from 'fs';
import { join } from 'path';
import { THEME_SCRIPT, THEME_STORAGE_KEY } from './theme-script';
import { getInitialTheme } from '@/hooks/useTheme';

const root = document.documentElement;
const layoutSource = readFileSync(join(process.cwd(), 'src', 'app', '[lang]', 'layout.tsx'), 'utf8');

/** The layout's loader script, as written in layout.tsx (a sum of string literals) */
const FIRST_LOAD_SCRIPT = new Function(`return (${/const FIRST_LOAD_SCRIPT =([\s\S]*?);\r?\n/.exec(layoutSource)![1]});`)() as string;

const run = (script: string): void => (new Function(script) as () => void)();

const originalMatchMedia = window.matchMedia;
/** The system preference, as matchMedia reports it (null: no matchMedia at all) */
function prefer(light: boolean | null): void {
  window.matchMedia = (
    light === null
      ? undefined
      : (query: string) => ({
          matches: query === '(prefers-color-scheme: light)' ? light : !light,
          media: query,
          addEventListener: jest.fn(),
          removeEventListener: jest.fn(),
        })
  ) as unknown as typeof window.matchMedia;
}

afterEach(() => {
  jest.restoreAllMocks();
  jest.useRealTimers();
  localStorage.clear();
  root.removeAttribute('data-theme');
  root.removeAttribute('data-loading');
  window.matchMedia = originalMatchMedia;
});

describe('the theme before the first paint', () => {
  const stored = ['light', 'dark', null, 'not-a-theme'] as const;
  const systems = [true, false, null] as const;
  const cases = stored.flatMap((choice) => systems.map((light) => [choice, light] as const));

  it.each(cases)('stored %p, system light %p: the same theme as useTheme', (choice, light) => {
    if (choice !== null) localStorage.setItem(THEME_STORAGE_KEY, choice);
    prefer(light);
    run(THEME_SCRIPT);
    expect(root.getAttribute('data-theme')).toBe(getInitialTheme());
  });

  it('takes a stored choice first, then the system light preference, else dark', () => {
    prefer(true);
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    run(THEME_SCRIPT);
    expect(root.dataset.theme).toBe('dark');

    localStorage.removeItem(THEME_STORAGE_KEY);
    run(THEME_SCRIPT);
    expect(root.dataset.theme).toBe('light');

    prefer(false);
    run(THEME_SCRIPT);
    expect(root.dataset.theme).toBe('dark');
  });

  it('follows the system when storage is blocked, without throwing', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Access is denied for this document.', 'SecurityError');
    });
    prefer(true);
    expect(() => run(THEME_SCRIPT)).not.toThrow();
    expect(root.dataset.theme).toBe('light');
  });
});

describe('the layout head script', () => {
  it('is one inline script: the theme first, then the loader, with hydration warnings off on <html>', () => {
    expect(layoutSource.match(/<script\b/g)).toHaveLength(1);
    expect(layoutSource).toContain('<script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT + FIRST_LOAD_SCRIPT }} />');
    expect(layoutSource).toMatch(/<html [^>]*suppressHydrationWarning>/);
    expect(FIRST_LOAD_SCRIPT).toMatch(/^\(function\(\)\{var d=document\.documentElement.*setTimeout\(done,10000\)\}\)\(\)$/);
  });

  it('still runs the first-load loader after the theme, even when storage is blocked', async () => {
    jest.useFakeTimers();
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Access is denied for this document.', 'SecurityError');
    });
    prefer(false);
    run(THEME_SCRIPT + FIRST_LOAD_SCRIPT);
    expect(root.dataset.theme).toBe('dark');
    expect(root.hasAttribute('data-loading')).toBe(false);

    jest.advanceTimersByTime(400);
    expect(root.hasAttribute('data-loading')).toBe(true); // a slow page shows the loader

    window.dispatchEvent(new Event('load'));
    await Promise.resolve();
    await Promise.resolve();
    expect(root.hasAttribute('data-loading')).toBe(false); // gone at the load event
  });
});

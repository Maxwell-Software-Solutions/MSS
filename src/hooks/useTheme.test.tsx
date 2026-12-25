import { act, renderHook, type RenderHookResult } from '@testing-library/react';
import { getInitialTheme, useTheme } from './useTheme';
import { THEME_STORAGE_KEY } from '@/lib/theme-script';

const root = document.documentElement;
let watcher: MutationObserver;

/** How often html[data-theme] was written since the last look (a write of the same value counts too) */
const writes = (): number => watcher.takeRecords().length;

beforeEach(() => {
  localStorage.clear();
  root.removeAttribute('data-theme');
  watcher = new MutationObserver(() => undefined);
});

afterEach(() => {
  watcher.disconnect();
  localStorage.clear();
  root.removeAttribute('data-theme');
});

const watch = (): void => watcher.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

describe('useTheme', () => {
  it('leaves the theme the head script set as it is when the page starts', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'light');
    root.setAttribute('data-theme', 'light'); // what the layout's head script did before the first paint
    watch();
    const { result } = renderHook(() => useTheme());
    expect(result.current.mounted).toBe(true);
    expect(result.current.theme).toBe('light');
    expect(writes()).toBe(0);
  });

  it('writes the attribute when the theme changes, and only then', () => {
    root.setAttribute('data-theme', 'dark'); // no stored choice and no light preference (matchMedia mock): dark
    watch();
    const { result } = renderHook(() => useTheme());
    expect(writes()).toBe(0);

    act(() => result.current.toggleTheme());
    expect(root.dataset.theme).toBe('light');
    expect(writes()).toBe(1);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');

    act(() => result.current.setTheme('light'));
    expect(writes()).toBe(0);
  });

  it('still sets the theme when the head script did not run', () => {
    watch();
    renderHook(() => useTheme());
    expect(root.dataset.theme).toBe('dark');
    expect(writes()).toBe(1);
  });

  it('falls back to the system theme when storage is blocked', () => {
    // Safari with all cookies blocked and Chromium's "block site data" throw on every storage call
    const blocked = (): never => {
      throw new DOMException('The operation is insecure.', 'SecurityError');
    };
    const getItem = jest.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
    const setItem = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
    const systemLight = jest.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
      matches: query === '(prefers-color-scheme: light)',
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));
    try {
      expect(() => getInitialTheme()).not.toThrow();
      expect(getInitialTheme()).toBe('light');

      let hook!: RenderHookResult<ReturnType<typeof useTheme>, unknown>;
      expect(() => {
        hook = renderHook(() => useTheme());
      }).not.toThrow();
      expect(hook.result.current.theme).toBe('light');
      expect(root.dataset.theme).toBe('light');

      expect(() => act(() => hook.result.current.toggleTheme())).not.toThrow();
      expect(hook.result.current.theme).toBe('dark');
      expect(root.dataset.theme).toBe('dark');
      expect(getItem).toHaveBeenCalled();
      expect(setItem).toHaveBeenCalled();
    } finally {
      getItem.mockRestore();
      setItem.mockRestore();
      systemLight.mockRestore();
    }
  });
});

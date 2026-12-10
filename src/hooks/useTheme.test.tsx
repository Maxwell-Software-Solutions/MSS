import { act, renderHook } from '@testing-library/react';
import { useTheme } from './useTheme';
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
});

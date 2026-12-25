/**
 * @jest-environment-options {"url": "https://www.maxwellsoftwaresolutions.com/"}
 */
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { ReactElement } from 'react';
import { LanguageProvider, useLanguage } from './LanguageContext';
import { useHydratedTranslation } from './useHydratedTranslation';

// Each dictionary counts how often it is read, so a test can tell whether a page fetched it
const mockLoads = { en: 0, lt: 0 };
jest.mock('@/lib/translations/en.json', () => ({
  __esModule: true,
  get default() {
    mockLoads.en += 1;
    return { greeting: 'Hello', 'extra.key': 'Only in the whole dictionary', 'menu.close': 'Close menu' };
  },
}));
jest.mock('@/lib/translations/lt.json', () => ({
  __esModule: true,
  get default() {
    mockLoads.lt += 1;
    return { greeting: 'Labas', 'extra.key': 'Tik visame žodyne', 'menu.close': 'Uždaryti meniu' };
  },
}));

let renders = 0;

function Greeting({ keys }: { keys: string[] }): ReactElement {
  const { t, language, setLanguage } = useLanguage();
  renders += 1;
  return (
    <div>
      <p data-testid="language">{language}</p>
      {keys.map((key) => (
        <p key={key}>{t(key)}</p>
      ))}
      <button type="button" onClick={() => setLanguage(language === 'en' ? 'lt' : 'en')}>
        switch
      </button>
    </div>
  );
}

function Fallback(): ReactElement {
  const ht = useHydratedTranslation();
  return <p>{ht('menu.close', 'Close menu (fallback)')}</p>;
}

// long enough for an idle callback (a timer in jsdom) and a dynamic import to have run
const settle = (): Promise<void> => act(() => new Promise<void>((resolve) => setTimeout(resolve, 50)));

describe('LanguageProvider', () => {
  beforeEach(() => {
    mockLoads.en = 0;
    mockLoads.lt = 0;
    renders = 0;
    localStorage.clear();
    document.cookie = 'language=; path=/; max-age=0';
  });

  it('renders the server strings once and fetches no dictionary when every key came from the server', async () => {
    render(
      <LanguageProvider initialLanguage="en" criticalTranslations={{ greeting: 'Hello from the server' }}>
        <Greeting keys={['greeting']} />
      </LanguageProvider>
    );
    expect(screen.getByText('Hello from the server')).toBeInTheDocument();
    await settle();
    expect(screen.getByText('Hello from the server')).toBeInTheDocument();
    expect(mockLoads).toEqual({ en: 0, lt: 0 });
    expect(renders).toBe(1);
    expect(document.documentElement.lang).toBe('en');
  });

  it('fetches the whole dictionary once, when idle, for a key the server did not send, and then shows it', async () => {
    render(
      <LanguageProvider initialLanguage="en" criticalTranslations={{ greeting: 'Hello from the server' }}>
        <Greeting keys={['greeting', 'extra.key', 'missing.everywhere']} />
        <Fallback />
      </LanguageProvider>
    );
    // the first render matches the server: the key itself, or the fallback
    expect(screen.getByText('extra.key')).toBeInTheDocument();
    expect(screen.getByText('Close menu (fallback)')).toBeInTheDocument();
    expect(mockLoads.en).toBe(0);
    expect(await screen.findByText('Only in the whole dictionary')).toBeInTheDocument();
    expect(screen.getByText('Close menu')).toBeInTheDocument();
    expect(screen.getByText('Hello')).toBeInTheDocument();
    await settle();
    // a key missing from the whole dictionary too does not fetch it again
    expect(screen.getByText('missing.everywhere')).toBeInTheDocument();
    expect(mockLoads).toEqual({ en: 1, lt: 0 });
  });

  it('switches language: loads that dictionary, then writes the cookie and local storage', async () => {
    const cookies: string[] = [];
    const descriptor = Object.getOwnPropertyDescriptor(Document.prototype, 'cookie')!;
    Object.defineProperty(document, 'cookie', {
      configurable: true,
      get: () => descriptor.get!.call(document),
      set: (value: string) => {
        cookies.push(value);
        descriptor.set!.call(document, value);
      },
    });
    try {
      render(
        <LanguageProvider initialLanguage="en" criticalTranslations={{ greeting: 'Hello from the server' }}>
          <Greeting keys={['greeting']} />
        </LanguageProvider>
      );
      fireEvent.click(screen.getByRole('button', { name: 'switch' }));
      await waitFor(() => expect(screen.getByText('Labas')).toBeInTheDocument());
      expect(screen.getByTestId('language')).toHaveTextContent('lt');
      expect(mockLoads.lt).toBe(1);
      expect(mockLoads.en).toBe(0);
      expect(localStorage.getItem('language')).toBe('lt');
      expect(document.documentElement.lang).toBe('lt');
      expect(cookies).toHaveLength(1);
      expect(cookies[0]).toMatch(/^language=lt; path=\/; max-age=31536000; SameSite=Lax; Secure$/);
      expect(document.cookie).toContain('language=lt');

      fireEvent.click(screen.getByRole('button', { name: 'switch' }));
      await waitFor(() => expect(screen.getByText('Hello')).toBeInTheDocument());
      expect(screen.getByTestId('language')).toHaveTextContent('en');
      expect(localStorage.getItem('language')).toBe('en');
    } finally {
      delete (document as unknown as { cookie?: string }).cookie;
    }
  });

  it('keeps the newest choice when the visitor switches twice before a dictionary arrives', async () => {
    function Switches(): ReactElement {
      const { setLanguage } = useLanguage();
      return (
        <>
          <button type="button" onClick={() => setLanguage('lt')}>
            to lt
          </button>
          <button type="button" onClick={() => setLanguage('en')}>
            to en
          </button>
        </>
      );
    }
    render(
      <LanguageProvider initialLanguage="en" criticalTranslations={{ greeting: 'Hello from the server' }}>
        <Greeting keys={['greeting']} />
        <Switches />
      </LanguageProvider>
    );
    fireEvent.click(screen.getByRole('button', { name: 'to lt' }));
    fireEvent.click(screen.getByRole('button', { name: 'to en' }));
    await settle();
    expect(screen.getByTestId('language')).toHaveTextContent('en');
    expect(screen.getByText('Hello')).toBeInTheDocument();
    expect(screen.queryByText('Labas')).not.toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
  });
});

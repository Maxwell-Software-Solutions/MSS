import type { ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HeaderNav from './HeaderNav';
import { LanguageProvider } from '@/lib/LanguageContext';

jest.mock('@/lib/LanguageContext');

// The path below the [lang] segment, as the layout segments give it
let mockSegments: string[] = [];
jest.mock('next/navigation', () => ({
  useSelectedLayoutSegments: () => mockSegments,
  usePathname: () => `/${mockSegments.join('/')}`,
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: jest.fn(), replace: jest.fn(), prefetch: jest.fn(), back: jest.fn(), forward: jest.fn(), refresh: jest.fn() }),
}));

// The page settles (loaded, painted, idle) when a test says so
let mockSettle: (() => void) | null = null;
const mockCancelSettle = jest.fn();
jest.mock('./hero/whenPageSettled', () => ({
  whenPageSettled: (task: () => void) => {
    mockSettle = task;
    return mockCancelSettle;
  },
}));
const settle = (): void => act(() => mockSettle?.());

/** Lets this many frames pass (jsdom runs requestAnimationFrame callbacks on a 60 Hz timer) */
const frames = async (count: number): Promise<void> => {
  await act(
    () =>
      new Promise<void>((resolve) => {
        const next = (left: number): void => {
          if (left === 0) resolve();
          else requestAnimationFrame(() => next(left - 1));
        };
        next(count);
      })
  );
};

const header = (lang: 'en' | 'lt'): ReactElement => (
  <LanguageProvider initialLanguage={lang}>
    <HeaderNav />
  </LanguageProvider>
);

/** What the server sends: no effects have run, so the theme switch still shows its placeholder */
const serverHtml = (lang: 'en' | 'lt'): string => renderToString(header(lang));

const langSwitch = (container: HTMLElement): HTMLElement =>
  container.querySelector<HTMLElement>('.nav-links .lang-toggle')!;

beforeEach(() => {
  mockSegments = [];
  mockSettle = null;
  mockCancelSettle.mockClear();
});

describe('HeaderNav language switch', () => {
  it('links an English page to its Lithuanian version, named in Lithuanian', () => {
    mockSegments = ['about'];
    const { container } = render(header('en'));
    const link = langSwitch(container);
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', '/about?lang=lt');
    expect(link).toHaveAttribute('hreflang', 'lt');
    expect(link).toHaveAttribute('lang', 'lt');
    expect(link).toHaveTextContent('LT');
    expect(link).toHaveAccessibleName('Lietuvių kalba (LT)');
  });

  it('links the Lithuanian home page back to the English address', () => {
    const { container } = render(header('lt'));
    const link = langSwitch(container);
    expect(link).toHaveAttribute('href', '/');
    expect(link).toHaveAttribute('hreflang', 'en');
    expect(link).toHaveTextContent('EN');
    expect(link).toHaveAccessibleName('English (EN)');
  });

  it('links the English home page to /?lang=lt in the server HTML', () => {
    expect(serverHtml('en')).toContain('href="/?lang=lt"');
  });

  it('sends a Lithuanian-only page to the English home page', () => {
    mockSegments = ['lt', 'dokumentu-sutikrinimas'];
    const { container } = render(header('lt'));
    expect(langSwitch(container)).toHaveAttribute('href', '/');
  });

  it('switches English-only pages in place with a button', () => {
    mockSegments = ['services', 'code-audit'];
    const { container } = render(header('en'));
    const button = langSwitch(container);
    expect(button.tagName).toBe('BUTTON');
    expect(button).toHaveAccessibleName('Lietuvių kalba (LT)');
    fireEvent.click(button);
    expect(langSwitch(container)).toHaveAccessibleName('English (EN)');
    expect(langSwitch(container)).toHaveTextContent('EN');
  });
});

describe('HeaderNav on Lithuanian pages', () => {
  it('links the menu and the logo to the Lithuanian versions', () => {
    const { container } = render(header('lt'));
    const nav = within(container.querySelector('.nav-links')!);
    expect(nav.getByRole('link', { name: 'Paslaugos' })).toHaveAttribute('href', '/services?lang=lt');
    expect(nav.getByRole('link', { name: 'Atvejų studijos' })).toHaveAttribute('href', '/case-studies?lang=lt');
    expect(nav.getByRole('link', { name: 'Apie' })).toHaveAttribute('href', '/about?lang=lt');
    expect(nav.getByRole('link', { name: 'Tinklaraštis' })).toHaveAttribute('href', '/blog?lang=lt');
    expect(screen.getByRole('link', { name: 'Pagrindinis puslapis' })).toHaveAttribute('href', '/?lang=lt');
  });

  it('keeps English links plain on English pages', () => {
    const { container } = render(header('en'));
    const hrefs = Array.from(container.querySelectorAll('a[href^="/"]'), (link) => link.getAttribute('href'));
    expect(hrefs.filter((href) => href !== '/?lang=lt' && href?.includes('lang='))).toEqual([]);
    expect(hrefs).toContain('/services');
  });

  it('sends no English interface text in the server HTML', () => {
    const html = serverHtml('lt');
    for (const english of ['Site header', 'Primary navigation', 'Homepage', 'Toggle theme', 'Loading theme', 'Close menu', 'Open menu', 'Switch to']) {
      expect([english, html.includes(english)]).toEqual([english, false]);
    }
    expect(html).toContain('aria-label="Svetainės antraštė"');
    expect(html).toContain('aria-label="Pagrindinė navigacija"');
    expect(html).toContain('aria-label="Keisti temą"');
    expect(html).toContain('Įkeliama tema...');
    expect(html).toContain('aria-label="Atidaryti meniu"');
  });

  it('names the theme switch in Lithuanian once it is ready', () => {
    const { container } = render(header('lt'));
    const theme = container.querySelector('.nav-links .theme-toggle')!;
    expect(theme.getAttribute('aria-label')).toMatch(/^Perjungti į (tamsią|šviesią) temą$/);
  });

  it('keeps the English labels on English pages', () => {
    const html = serverHtml('en');
    expect(html).toContain('aria-label="Site header"');
    expect(html).toContain('aria-label="Primary navigation"');
    expect(html).toContain('aria-label="Toggle theme"');
    expect(html).toContain('Loading theme...');
  });
});

describe('MobileMenu language switch', () => {
  it('links the same page in the other language, with the language named in that language', () => {
    mockSegments = ['services'];
    const { container } = render(header('lt'));
    settle();
    expect(container.querySelector('#mobile-nav-panel [data-test="menu-close"]')).toHaveAccessibleName('Uždaryti meniu');
    const link = container.querySelector('#mobile-nav-panel .mobile-nav-lang-btn')!;
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', '/services');
    expect(link).toHaveAttribute('lang', 'en');
    expect(link).toHaveTextContent('English');
    expect(link).toHaveAccessibleName('English (EN)');
    expect(container.querySelector('#mobile-nav-panel a[href="/services?lang=lt"]')).not.toBeNull();
  });
});

describe('Phone menu panel', () => {
  const toggle = (): HTMLElement => screen.getByRole('button', { name: 'Open menu' });
  const panel = (container: HTMLElement): HTMLElement | null => container.querySelector('#mobile-nav-panel');

  afterEach(() => jest.restoreAllMocks());

  it('is left out of the server HTML and the first render, while the header keeps the same links', () => {
    const html = serverHtml('en');
    expect(html).not.toContain('mobile-nav-panel');
    expect(html).not.toContain('menu-close');
    for (const href of ['/services', '/case-studies', '/about', '/blog']) expect(html).toContain(`href="${href}"`);

    const { container } = render(header('en'));
    expect(panel(container)).toBeNull();
    expect(toggle()).toHaveAttribute('aria-expanded', 'false');
    expect(toggle()).not.toHaveAttribute('aria-controls'); // never names a panel that is not there
  });

  it('goes in, closed, once the page has settled', () => {
    const { container, unmount } = render(header('en'));
    expect(mockSettle).not.toBeNull();
    settle();
    expect(panel(container)).toHaveAttribute('aria-hidden', 'true');
    expect(panel(container)).toHaveClass('mobile-nav');
    expect(panel(container)).not.toHaveClass('open');
    expect(toggle()).toHaveAttribute('aria-controls', 'mobile-nav-panel');
    unmount();
    expect(mockCancelSettle).toHaveBeenCalled();
  });

  it('goes in, closed, when a pointer goes down on the menu button, before the click opens it', async () => {
    const { container } = render(header('en'));
    fireEvent.pointerDown(toggle());
    expect(panel(container)).not.toHaveClass('open');
    expect(toggle()).toHaveAttribute('aria-controls', 'mobile-nav-panel');

    await frames(2); // a finger rests on the button for longer than that
    fireEvent.click(toggle());
    expect(panel(container)).toHaveClass('mobile-nav open');
    expect(panel(container)).toHaveAttribute('role', 'dialog');
    expect(screen.getByRole('button', { name: 'Close menu', expanded: true })).toHaveAttribute('aria-controls', 'mobile-nav-panel');
  });

  it('opens a quick tap two frames after the pointer went down, once the closed panel has been drawn', async () => {
    const { container } = render(header('en'));
    fireEvent.pointerDown(toggle());
    fireEvent.click(toggle());
    expect(panel(container)).not.toHaveClass('open');
    expect(toggle()).toHaveAttribute('aria-expanded', 'false');

    await frames(2);
    expect(panel(container)).toHaveClass('mobile-nav open');
    expect(screen.getByRole('button', { name: 'Close menu', expanded: true })).toBeInTheDocument();
  });

  it('works from the keyboard: focus puts it in place, Enter opens, Escape closes and focus comes back, Space opens', async () => {
    const user = userEvent.setup();
    const { container } = render(header('en'));
    const button = toggle();
    act(() => button.focus());
    expect(panel(container)).not.toBeNull();
    expect(panel(container)).not.toHaveClass('open');
    await frames(2); // a key press comes well after the focus

    await user.keyboard('{Enter}');
    expect(panel(container)).toHaveClass('open');
    await waitFor(() => expect(within(panel(container)!).getByRole('link', { name: 'Services' })).toHaveFocus());

    await user.keyboard('{Escape}');
    expect(panel(container)).not.toHaveClass('open');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => expect(button).toHaveFocus());

    await user.keyboard(' ');
    expect(panel(container)).toHaveClass('open');
  });

  it('puts the panel in place on a click with nothing before it, lets one frame draw it closed, then opens it', async () => {
    const { container } = render(header('en'));
    fireEvent.click(toggle());
    expect(panel(container)).toHaveClass('mobile-nav');
    expect(panel(container)).not.toHaveClass('open');
    expect(toggle()).toHaveAttribute('aria-controls', 'mobile-nav-panel');
    // What the next frame draws: the closed panel, the starting point of the slide
    const drawnFirst = new Promise<string>((resolve) => requestAnimationFrame(() => resolve(panel(container)!.className)));

    await frames(2);
    expect(await drawnFirst).toBe('mobile-nav');
    expect(panel(container)).toHaveClass('mobile-nav open');
    expect(panel(container)).toHaveAttribute('role', 'dialog');
  });

  it('takes back a click with a second one before the panel has been drawn, and toggles at once after that', async () => {
    const { container } = render(header('en'));
    fireEvent.click(toggle());
    fireEvent.click(toggle());
    await frames(2);
    expect(panel(container)).not.toHaveClass('open');
    expect(toggle()).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(toggle());
    expect(panel(container)).toHaveClass('mobile-nav open');
    fireEvent.click(screen.getByRole('button', { name: 'Close menu', expanded: true }));
    expect(panel(container)).not.toHaveClass('open');
  });
});

describe('Phone menu panel while the first-load loader runs', () => {
  // jsdom has no Web Animations, so each logo stroke gets a stand-in for its loader animation: the header logo's from
  // `leads` (by position), the panel logo's made when the panel first asks, as the browser makes them at mount
  interface FakeAnimation {
    animationName: string;
    startTime: number | null;
    effect: { getTiming: () => EffectTiming; updateTiming: jest.Mock };
    cancel: jest.Mock;
  }
  const loaderAnimation = (startTime: number | null, iterations: number): FakeAnimation => ({
    animationName: 'loader-stroke',
    startTime,
    effect: { getTiming: () => ({ iterations }), updateTiming: jest.fn() },
    cancel: jest.fn(),
  });
  let leads: Array<FakeAnimation | undefined> = [];
  const panelAnimations = new Map<Element, FakeAnimation>();

  beforeEach(() => {
    panelAnimations.clear();
    document.documentElement.setAttribute('data-loading', '');
    Object.defineProperty(Element.prototype, 'getAnimations', {
      configurable: true,
      value(this: Element): FakeAnimation[] {
        if (!this.classList.contains('logo-stroke')) return [];
        if (this.closest('.site-logo')) {
          const lead = leads[Array.from(this.parentElement!.children).indexOf(this)];
          return lead ? [lead] : [];
        }
        const own = panelAnimations.get(this) ?? loaderAnimation(null, Infinity);
        panelAnimations.set(this, own);
        return [own];
      },
    });
  });

  afterEach(() => {
    document.documentElement.removeAttribute('data-loading');
    delete (Element.prototype as Partial<Element>).getAnimations;
  });

  /** The header as the layout renders it, with the panel put in place by a pointer on the menu button */
  const openPanelLogo = (): Array<FakeAnimation | undefined> => {
    const { container } = render(<header className="site-header">{header('en')}</header>);
    fireEvent.pointerDown(screen.getByRole('button', { name: 'Open menu' }));
    const strokes = container.querySelectorAll('#mobile-nav-panel .logo-stroke');
    expect(strokes).toHaveLength(3);
    return Array.from(strokes, (stroke) => panelAnimations.get(stroke));
  };

  it('gives each panel stroke the timing of the header stroke in its place, and stops one whose twin has stopped', () => {
    // After the load event: the first header stroke has finished, the second plays its last cycle, the third still runs
    leads = [undefined, loaderAnimation(1200, 3), loaderAnimation(1200, Infinity)];
    const [first, second, third] = openPanelLogo();
    expect(first?.cancel).toHaveBeenCalledTimes(1);
    expect(first?.effect.updateTiming).not.toHaveBeenCalled();
    expect(second?.effect.updateTiming).toHaveBeenCalledWith({ iterations: 3 });
    expect(second?.startTime).toBe(1200);
    expect(third?.effect.updateTiming).toHaveBeenCalledWith({ iterations: Infinity });
    expect(third?.startTime).toBe(1200);
    expect([second?.cancel, third?.cancel].every((cancel) => cancel?.mock.calls.length === 0)).toBe(true);
  });

  it('leaves the start to the browser when the header strokes have no start time yet', () => {
    leads = [loaderAnimation(null, Infinity), loaderAnimation(null, Infinity), loaderAnimation(null, Infinity)];
    for (const own of openPanelLogo()) {
      expect(own?.startTime).toBeNull();
      expect(own?.effect.updateTiming).toHaveBeenCalledWith({ iterations: Infinity });
      expect(own?.cancel).not.toHaveBeenCalled();
    }
  });

  it('touches nothing when the loader is not running', () => {
    document.documentElement.removeAttribute('data-loading');
    leads = [loaderAnimation(1200, 3), loaderAnimation(1200, 3), loaderAnimation(1200, 3)];
    const { container } = render(<header className="site-header">{header('en')}</header>);
    fireEvent.pointerDown(screen.getByRole('button', { name: 'Open menu' }));
    expect(container.querySelectorAll('#mobile-nav-panel .logo-stroke')).toHaveLength(3);
    expect(panelAnimations.size).toBe(0);
  });
});

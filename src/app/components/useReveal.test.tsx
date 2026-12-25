import type { ReactElement } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { useReveal } from './useReveal';

type Report = { target: Element; top: number; isIntersecting?: boolean; viewport?: number | null };

/** IntersectionObserver as the browser runs it: a report after its own layout, here whenever a test calls report() */
class FakeIntersectionObserver {
  static all: FakeIntersectionObserver[] = [];
  readonly targets = new Set<Element>();
  constructor(
    private readonly callback: IntersectionObserverCallback,
    readonly options: IntersectionObserverInit = {}
  ) {
    FakeIntersectionObserver.all.push(this);
  }
  observe(target: Element): void {
    this.targets.add(target);
  }
  unobserve(target: Element): void {
    this.targets.delete(target);
  }
  disconnect(): void {
    this.targets.clear();
  }
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
  report(reports: Report[]): void {
    const entries = reports.map(({ target, top, isIntersecting = false, viewport = 800 }) => ({
      target,
      isIntersecting,
      boundingClientRect: { top, bottom: top + 200 },
      rootBounds: viewport === null ? null : { top: 0, bottom: viewport },
    }));
    this.callback(entries as unknown as IntersectionObserverEntry[], this as unknown as IntersectionObserver);
  }
}

const original = { observer: global.IntersectionObserver, matchMedia: window.matchMedia };
let phoneWithMotion = true;

beforeEach(() => {
  phoneWithMotion = true;
  FakeIntersectionObserver.all = [];
  global.IntersectionObserver = FakeIntersectionObserver as unknown as typeof IntersectionObserver;
  window.matchMedia = ((query: string) => ({
    matches: query === '(max-width: 767px) and (prefers-reduced-motion: no-preference)' && phoneWithMotion,
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  })) as unknown as typeof window.matchMedia;
  jest.spyOn(Element.prototype, 'getBoundingClientRect');
});

afterEach(() => {
  jest.restoreAllMocks();
  global.IntersectionObserver = original.observer;
  window.matchMedia = original.matchMedia;
});

/** The home page's story: blocks are the children of each section's .wrap, up to the contact section */
function Story(): ReactElement {
  useReveal();
  return (
    <main>
      <section className="section">
        <div className="wrap">
          <h2>Services</h2>
          <p>Cards</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>Process</h2>
          <p>Steps</p>
        </div>
      </section>
      <section id="contact" className="section">
        <div className="wrap">
          <h2>Contact</h2>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>After contact</h2>
        </div>
      </section>
    </main>
  );
}

const sorter = (): FakeIntersectionObserver => FakeIntersectionObserver.all.find((o) => !o.options.rootMargin)!;
const revealer = (): FakeIntersectionObserver => FakeIntersectionObserver.all.find((o) => o.options.rootMargin)!;
const block = (text: string): HTMLElement => screen.getByText(text);

describe('useReveal', () => {
  it('reads no layout while the page starts: blocks are sorted by the first report of an observer', () => {
    render(<Story />);
    expect(Element.prototype.getBoundingClientRect).not.toHaveBeenCalled();
    expect([...sorter().targets].map((el) => el.textContent)).toEqual(['Services', 'Cards', 'Process', 'Steps', 'Contact']);
    expect(revealer().options.rootMargin).toBe('0px 0px -8% 0px');
    expect(revealer().targets.size).toBe(0);
    expect(document.querySelectorAll('.reveal-pending')).toHaveLength(0);
  });

  it('leaves blocks on the screen (or above it) as they are and holds back the ones below it', () => {
    render(<Story />);
    sorter().report([
      { target: block('Services'), top: -300 }, // scrolled past
      { target: block('Cards'), top: 120 },
      { target: block('Process'), top: 790 }, // its top still on the screen, under the reveal line
      { target: block('Steps'), top: 800 },
      { target: block('Contact'), top: 1600 },
    ]);
    for (const text of ['Services', 'Cards', 'Process']) expect(block(text)).not.toHaveClass('reveal-pending');
    for (const text of ['Steps', 'Contact']) expect(block(text)).toHaveClass('reveal-pending');
    expect(sorter().targets.size).toBe(0);
    expect([...revealer().targets]).toEqual([block('Steps'), block('Contact')]);
    expect(Element.prototype.getBoundingClientRect).not.toHaveBeenCalled();
  });

  it('reveals a held-back block once it scrolls in, as before', () => {
    render(<Story />);
    sorter().report([
      { target: block('Steps'), top: 900 },
      { target: block('Contact'), top: 1600 },
    ]);
    revealer().report([
      { target: block('Steps'), top: 600, isIntersecting: true },
      { target: block('Contact'), top: 1300 },
    ]);
    const steps = block('Steps');
    expect(steps).toHaveClass('reveal-in');
    expect(steps).not.toHaveClass('reveal-pending');
    expect(steps.style.transitionDelay).toBe('0ms');
    expect(revealer().targets.has(steps)).toBe(false);
    expect(block('Contact')).toHaveClass('reveal-pending');

    fireEvent.transitionEnd(steps);
    expect(steps).not.toHaveClass('reveal-in');
    expect(steps.style.transitionDelay).toBe('');
  });

  it('leaves a block that is not shown at this width as it is: Chrome reports it at top 0 with an empty screen box', () => {
    render(<Story />);
    sorter().report([
      { target: block('Cards'), top: 0, viewport: 0 }, // display: none, like the About section on phones
      { target: block('Steps'), top: 900 },
    ]);
    expect(block('Cards')).not.toHaveClass('reveal-pending');
    expect(revealer().targets.has(block('Cards'))).toBe(false);
    expect(block('Steps')).toHaveClass('reveal-pending');
  });

  it('uses the window height where the observer gives no screen box', () => {
    render(<Story />);
    sorter().report([
      { target: block('Cards'), top: window.innerHeight - 1, viewport: null },
      { target: block('Steps'), top: window.innerHeight, viewport: null },
    ]);
    expect(block('Cards')).not.toHaveClass('reveal-pending');
    expect(block('Steps')).toHaveClass('reveal-pending');
  });

  it('shows everything held back when it goes, and observes nothing more', () => {
    const { unmount } = render(<Story />);
    sorter().report([{ target: block('Contact'), top: 1600 }]);
    expect(block('Contact')).toHaveClass('reveal-pending');
    const contact = block('Contact');
    unmount();
    expect(contact).not.toHaveClass('reveal-pending');
    expect(sorter().targets.size).toBe(0);
    expect(revealer().targets.size).toBe(0);
  });

  it('holds nothing back on wider screens or with reduced motion', () => {
    phoneWithMotion = false;
    render(<Story />);
    expect(FakeIntersectionObserver.all).toHaveLength(0);
    expect(document.querySelectorAll('.reveal-pending')).toHaveLength(0);
  });
});

import type { ComponentProps } from 'react';
import { act, render } from '@testing-library/react';
import Rail from './Rail';

/** ResizeObserver as the browser runs it: a report after its own layout, here whenever a test calls report() */
class FakeResizeObserver {
  static all: FakeResizeObserver[] = [];
  readonly targets = new Set<Element>();
  constructor(private readonly callback: ResizeObserverCallback) {
    FakeResizeObserver.all.push(this);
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
  report(): void {
    this.callback([], this as unknown as ResizeObserver);
  }
}

/** What the rail measures, and every time it read layout */
let box = { scrollWidth: 900, clientWidth: 300, scrollLeft: 0 };
let reads: string[] = [];

beforeEach(() => {
  jest.useFakeTimers();
  FakeResizeObserver.all = [];
  reads = [];
  box = { scrollWidth: 900, clientWidth: 300, scrollLeft: 0 };
  (globalThis as { ResizeObserver?: unknown }).ResizeObserver = FakeResizeObserver;
  for (const name of ['scrollWidth', 'clientWidth', 'scrollLeft'] as const) {
    jest.spyOn(Element.prototype, name, 'get').mockImplementation(function (this: Element) {
      if (this.classList.contains('rail')) reads.push(name);
      return box[name];
    });
  }
});

afterEach(() => {
  jest.restoreAllMocks();
  jest.useRealTimers();
  delete (globalThis as { ResizeObserver?: unknown }).ResizeObserver;
});

const cards = (
  <>
    <article>One</article>
    <article>Two</article>
    <article>Three</article>
  </>
);

function setUp(props: Partial<ComponentProps<typeof Rail>> = {}): { rail: HTMLElement; thumb: HTMLElement; unmount: () => void } {
  const { container, unmount } = render(
    <Rail label="What we build" {...props}>
      {cards}
    </Rail>
  );
  return {
    rail: container.querySelector<HTMLElement>('.rail')!,
    thumb: container.querySelector<HTMLElement>('.rail-progress > span')!,
    unmount,
  };
}

describe('Rail', () => {
  it('reads no layout while the page starts: the first measurement comes with the observer’s first report', () => {
    const { rail, thumb } = setUp();
    expect(reads).toEqual([]);
    expect(rail).not.toHaveAttribute('tabindex');
    expect(FakeResizeObserver.all).toHaveLength(1);
    expect([...FakeResizeObserver.all[0]!.targets]).toEqual([rail]);

    act(() => FakeResizeObserver.all[0]!.report());
    expect(reads.sort()).toEqual(['clientWidth', 'scrollLeft', 'scrollWidth']);
    expect(rail).toHaveAttribute('tabindex', '0');
    expect(rail).toHaveAttribute('role', 'region');
    expect(rail).toHaveAttribute('aria-label', 'What we build');
    expect(thumb.style.getPropertyValue('--seen')).toBe(String(300 / 900));
    expect(thumb.style.getPropertyValue('--at')).toBe('0');
  });

  it('waits a frame for later reports and for scrolling, as before', () => {
    const { rail, thumb } = setUp();
    const observer = FakeResizeObserver.all[0]!;
    act(() => observer.report());

    box = { scrollWidth: 900, clientWidth: 450, scrollLeft: 450 };
    act(() => observer.report());
    expect(thumb.style.getPropertyValue('--seen')).toBe(String(300 / 900));
    act(() => jest.advanceTimersByTime(20));
    expect(thumb.style.getPropertyValue('--seen')).toBe('0.5');
    expect(thumb.style.getPropertyValue('--at')).toBe('1');

    box = { scrollWidth: 900, clientWidth: 450, scrollLeft: 225 };
    act(() => {
      rail.dispatchEvent(new Event('scroll'));
      jest.advanceTimersByTime(20);
    });
    expect(thumb.style.getPropertyValue('--at')).toBe('0.5');
  });

  it('keeps a row that fits as a plain group, and the role and name it was given', () => {
    box = { scrollWidth: 300, clientWidth: 300, scrollLeft: 0 };
    const fits = setUp();
    act(() => FakeResizeObserver.all[0]!.report());
    expect(fits.rail).not.toHaveAttribute('tabindex');
    expect(fits.rail).not.toHaveAttribute('role');
    expect(fits.thumb.style.getPropertyValue('--seen')).toBe('1');
    fits.unmount();

    box = { scrollWidth: 900, clientWidth: 300, scrollLeft: 0 };
    const own = setUp({ role: 'group', 'aria-label': 'Services' });
    act(() => FakeResizeObserver.all[1]!.report());
    expect(own.rail).toHaveAttribute('tabindex', '0');
    expect(own.rail).toHaveAttribute('role', 'group');
    expect(own.rail).toHaveAttribute('aria-label', 'Services');
  });

  it('measures in the next frame where there is no ResizeObserver', () => {
    delete (globalThis as { ResizeObserver?: unknown }).ResizeObserver;
    const { rail } = setUp();
    expect(reads).toEqual([]);
    act(() => jest.advanceTimersByTime(20));
    expect(rail).toHaveAttribute('tabindex', '0');
  });

  it('stops observing and drops what it added when it goes', () => {
    const { rail, unmount } = setUp();
    const observer = FakeResizeObserver.all[0]!;
    act(() => observer.report());
    expect(rail).toHaveAttribute('role', 'region');
    unmount();
    expect(observer.targets.size).toBe(0);
    expect(rail).not.toHaveAttribute('tabindex');
    expect(rail).not.toHaveAttribute('role');
    expect(rail).not.toHaveAttribute('aria-label');
  });
});

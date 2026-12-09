import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import DemoClip from './DemoClip';

const VIDEO = '/video/mss-shipment-check-1080x1080.mp4';

describe('DemoClip', () => {
  const play = jest.fn().mockResolvedValue(undefined);
  const pause = jest.fn();
  const original = { matchMedia: window.matchMedia, observer: global.IntersectionObserver };
  // the observers watching the clip right now, and how many were ever made
  let watchers: IntersectionObserverCallback[];
  let made: number;
  let readyState: jest.SpyInstance;

  const prefersReducedMotion = (reduced: boolean): void => {
    window.matchMedia = jest.fn().mockImplementation((query: string) => ({
      matches: reduced,
      media: query,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    })) as unknown as typeof window.matchMedia;
  };
  // the share of the clip on screen, as the browser would report it
  const show = (ratio: number): void => {
    const entry = { isIntersecting: ratio > 0, intersectionRatio: ratio } as IntersectionObserverEntry;
    act(() => watchers.forEach((callback) => callback([entry], {} as IntersectionObserver)));
  };
  const idle = (): Promise<void> => act(() => new Promise<void>((resolve) => setTimeout(resolve, 20)));

  beforeEach(() => {
    watchers = [];
    made = 0;
    play.mockClear();
    pause.mockClear();
    window.HTMLMediaElement.prototype.play = play;
    window.HTMLMediaElement.prototype.pause = pause;
    global.IntersectionObserver = class {
      private readonly callback: IntersectionObserverCallback;
      constructor(callback: IntersectionObserverCallback) {
        this.callback = callback;
        made += 1;
      }
      observe(): void {
        watchers.push(this.callback);
      }
      unobserve(): void {}
      disconnect(): void {
        watchers = watchers.filter((item) => item !== this.callback);
      }
      takeRecords(): IntersectionObserverEntry[] {
        return [];
      }
    } as unknown as typeof IntersectionObserver;
    readyState = jest.spyOn(document, 'readyState', 'get').mockReturnValue('loading');
  });
  afterEach(() => {
    readyState.mockRestore();
    window.matchMedia = original.matchMedia;
    global.IntersectionObserver = original.observer;
  });

  it('is a muted, looping, inline video that fetches nothing but its poster with the page', () => {
    prefersReducedMotion(false);
    const { container } = render(<DemoClip />);
    const video = container.querySelector('video')!;
    expect(video.muted).toBe(true);
    expect(video.loop).toBe(true);
    expect(video.hasAttribute('playsinline')).toBe(true);
    expect(video.getAttribute('preload')).toBe('none');
    expect(video.hasAttribute('src')).toBe(false);
    expect(container.querySelectorAll('source')).toHaveLength(0);
    expect(video.getAttribute('poster')).toBe('/video/mss-shipment-check-poster.webp');
    expect(screen.getByText('Tikras paleidimas: trys dokumentai, viena neatitiktis')).toBeInTheDocument();
  });

  it('starts by itself only after the page has loaded and half of the clip is on screen', async () => {
    prefersReducedMotion(false);
    const { container } = render(<DemoClip />);
    const video = container.querySelector('video')!;
    await idle();
    expect(made).toBe(0); // the page has not loaded yet

    readyState.mockReturnValue('complete');
    act(() => {
      window.dispatchEvent(new Event('load'));
    });
    await waitFor(() => expect(watchers).toHaveLength(1));
    show(0.3);
    expect(play).not.toHaveBeenCalled();
    expect(video.hasAttribute('src')).toBe(false);

    show(0.6);
    expect(video.getAttribute('src')).toBe(VIDEO);
    expect(play).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Pristabdyti vaizdo įrašą' })).toBeInTheDocument();
    // then it loops on as before, watched no more
    expect(watchers).toHaveLength(0);

    Object.defineProperty(HTMLMediaElement.prototype, 'paused', { configurable: true, get: () => false });
    fireEvent.click(screen.getByRole('button', { name: 'Pristabdyti vaizdo įrašą' }));
    expect(pause).toHaveBeenCalledTimes(1);
  });

  it('starts at once on a page that has already loaded, once it is in view', async () => {
    prefersReducedMotion(false);
    readyState.mockReturnValue('complete');
    render(<DemoClip />);
    await waitFor(() => expect(watchers).toHaveLength(1));
    show(1);
    expect(play).toHaveBeenCalledTimes(1);
  });

  it('shows the poster with a play button and does not autoplay under reduced motion', async () => {
    prefersReducedMotion(true);
    readyState.mockReturnValue('complete');
    const { container } = render(<DemoClip />);
    const button = await screen.findByRole('button', { name: 'Paleisti vaizdo įrašą' });
    await idle();
    expect(made).toBe(0);
    expect(play).not.toHaveBeenCalled();
    expect(container.querySelector('video')!.hasAttribute('src')).toBe(false);

    Object.defineProperty(HTMLMediaElement.prototype, 'paused', { configurable: true, get: () => true });
    fireEvent.click(button);
    expect(container.querySelector('video')!.getAttribute('src')).toBe(VIDEO);
    expect(play).toHaveBeenCalledTimes(1);
  });
});

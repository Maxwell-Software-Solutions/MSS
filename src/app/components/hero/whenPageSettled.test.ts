import { whenPageSettled } from './whenPageSettled';

describe('whenPageSettled', () => {
  let readyState: jest.SpyInstance;
  let painted: boolean;
  let report: ((names: string[]) => void) | null;
  const original = { observer: global.PerformanceObserver, entries: performance.getEntriesByName };

  beforeEach(() => {
    jest.useFakeTimers();
    painted = false;
    report = null;
    readyState = jest.spyOn(document, 'readyState', 'get').mockReturnValue('loading');
    performance.getEntriesByName = ((name: string) =>
      name === 'first-contentful-paint' && painted ? [{ name }] : []) as unknown as typeof performance.getEntriesByName;
    // paint timing as Chrome reports it: the observer hears of the first contentful paint once it is on screen
    global.PerformanceObserver = class {
      static readonly supportedEntryTypes = ['paint'];
      private readonly callback: PerformanceObserverCallback;
      constructor(callback: PerformanceObserverCallback) {
        this.callback = callback;
      }
      observe(): void {
        report = (names) =>
          this.callback({ getEntriesByName: (name: string) => (names.includes(name) ? [{ name }] : []) } as unknown as PerformanceObserverEntryList, this as unknown as PerformanceObserver);
      }
      disconnect(): void {
        report = null;
      }
    } as unknown as typeof PerformanceObserver;
  });

  afterEach(() => {
    readyState.mockRestore();
    global.PerformanceObserver = original.observer;
    performance.getEntriesByName = original.entries;
    jest.useRealTimers();
  });

  it('waits for the load, then the first contentful paint, then idle time', () => {
    const task = jest.fn();
    whenPageSettled(task);
    jest.advanceTimersByTime(100);
    expect(task).not.toHaveBeenCalled();

    readyState.mockReturnValue('complete');
    window.dispatchEvent(new Event('load'));
    jest.advanceTimersByTime(100);
    expect(task).not.toHaveBeenCalled(); // loaded, nothing on screen yet

    report?.(['first-paint']);
    jest.advanceTimersByTime(100);
    expect(task).not.toHaveBeenCalled();

    report?.(['first-contentful-paint']);
    jest.advanceTimersByTime(100);
    expect(task).toHaveBeenCalledTimes(1);
    expect(report).toBeNull();
  });

  it('goes straight to idle time on a page that has loaded and painted already', () => {
    readyState.mockReturnValue('complete');
    painted = true;
    const task = jest.fn();
    whenPageSettled(task);
    jest.advanceTimersByTime(10);
    expect(task).toHaveBeenCalledTimes(1);
  });

  it('does not wait for ever when the paint is never reported', () => {
    readyState.mockReturnValue('complete');
    const task = jest.fn();
    whenPageSettled(task);
    jest.advanceTimersByTime(4900);
    expect(task).not.toHaveBeenCalled();
    jest.advanceTimersByTime(200);
    expect(task).toHaveBeenCalledTimes(1);
  });

  it('runs nothing once cancelled', () => {
    const task = jest.fn();
    const cancel = whenPageSettled(task);
    cancel();
    readyState.mockReturnValue('complete');
    window.dispatchEvent(new Event('load'));
    report?.(['first-contentful-paint']);
    jest.advanceTimersByTime(6000);
    expect(task).not.toHaveBeenCalled();
  });
});

/**
 * Runs a task once the page has loaded, its first picture is on screen and the browser is idle, so work that is not
 * needed for that first picture (the hero's live lines, a video) never competes with it, not even for the GPU.
 * Returns a function that cancels the task if it has not run yet.
 */
export function whenPageSettled(task: () => void, timeout = 2000): () => void {
  let cancelled = false;
  let stop = (): void => undefined;

  const idle = (): void => {
    stop();
    if (cancelled) return;
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(() => task(), { timeout });
      stop = () => window.cancelIdleCallback(id);
    } else {
      const id = window.setTimeout(task, 1);
      stop = () => window.clearTimeout(id);
    }
  };

  // The first contentful paint is reported once it has been presented. Where paint timing is missing, idle time after
  // the load is the next best sign; and should the report never come (a tab opened in the background), 5 s will do.
  const painted = (): void => {
    if (cancelled) return;
    const paintTiming = typeof PerformanceObserver === 'function' && (PerformanceObserver.supportedEntryTypes ?? []).includes('paint');
    if (!paintTiming || performance.getEntriesByName('first-contentful-paint').length > 0) {
      idle();
      return;
    }
    const observer = new PerformanceObserver((list) => {
      if (list.getEntriesByName('first-contentful-paint').length > 0) idle();
    });
    const fallback = window.setTimeout(idle, 5000);
    stop = () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
    observer.observe({ type: 'paint', buffered: true });
  };

  if (document.readyState === 'complete') painted();
  else {
    window.addEventListener('load', painted, { once: true });
    stop = () => window.removeEventListener('load', painted);
  }

  return () => {
    cancelled = true;
    stop();
  };
}

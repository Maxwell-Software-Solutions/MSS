/**
 * The page's side of the hero ribbon. It measures the hero, follows the pointer, the theme and the tab, and passes all
 * of it to the drawing (ribbonEngine.ts). The drawing runs in a worker on an OffscreenCanvas wherever a worker can draw
 * WebGL2, so the context, the shader compile and every frame stay off the page's main thread; elsewhere it runs on the
 * page as before. Either way the ribbon looks and behaves the same.
 */
import { RIBBON_CONTEXT, createRibbonEngine } from './ribbonEngine';
import type { FromRibbonWorker, RibbonBox, RibbonEngine, RibbonHost, RibbonMeasure, RibbonState, ToRibbonWorker } from './ribbonEngine';

export interface RibbonHandle {
  setVisible(visible: boolean): void;
  /** The visitor's pause control. */
  setPaused(paused: boolean): void;
  /** Reduced motion: no draw-on and no cursor lean. The drift and the light are the same for everyone. */
  setReduced(reduced: boolean): void;
  stop(): void;
}

interface RibbonOptions {
  reduced: boolean;
  /** Called once the first frame is on screen, when the poster can give way. */
  onReady: () => void;
  /** Called if the GPU context goes away or the GPU is too slow, so the poster can come back. */
  onLost: () => void;
}

/** What the page passes on: the engine itself, or the worker that runs it. */
type Drawing = Omit<RibbonEngine, 'lose'>;

/** An "r g b" custom property (0 to 255 each) as a shader colour, or the fallback if it is missing. */
function rgbOf(value: string, fallback: [number, number, number]): [number, number, number] {
  const parts = value.trim().split(/\s+/).map(Number);
  const [r = 0, g = 0, b = 0] = parts.length === 3 && parts.every((n) => Number.isFinite(n)) ? parts : fallback;
  return [r / 255, g / 255, b / 255];
}

const boxOf = (element: Element): RibbonBox => {
  const { left, top, right, bottom, width, height } = element.getBoundingClientRect();
  return { left, top, right, bottom, width, height };
};

export function startRibbon(
  canvas: HTMLCanvasElement,
  stage: HTMLElement,
  copy: HTMLElement,
  poster: Element,
  options: RibbonOptions
): RibbonHandle | null {
  if (typeof WebGL2RenderingContext === 'undefined') return null;

  const state: RibbonState = { reduced: options.reduced, paused: false, visible: true, hidden: document.hidden };
  let measured: RibbonMeasure | null = null;
  let drawing: Drawing | null = null;
  let worker: Worker | null = null;
  let stopped = false;

  function attach(next: Drawing): void {
    drawing = next;
    if (measured) next.measure(measured);
  }

  // on the page: where no worker can draw WebGL2
  function drawHere(): void {
    if (stopped) return;
    const host: RibbonHost = {
      frame: (callback) => requestAnimationFrame(callback),
      cancelFrame: (id) => cancelAnimationFrame(id),
      now: () => performance.now(),
      ready: options.onReady,
      lost: options.onLost,
    };
    let engine: RibbonEngine | null = null;
    try {
      const gl = canvas.getContext('webgl2', RIBBON_CONTEXT);
      if (gl && typeof gl.createShader === 'function') engine = createRibbonEngine(gl, host, { ...state });
    } catch {
      engine = null;
    }
    if (!engine) {
      options.onLost();
      return;
    }
    const here = engine;
    const onContextLost = (e: Event): void => {
      e.preventDefault();
      here.lose();
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    attach({
      measure: (data) => here.measure(data),
      pointer: (x, y) => here.pointer(x, y),
      leave: () => here.leave(),
      setVisible: (value) => here.setVisible(value),
      setHidden: (value) => here.setHidden(value),
      setPaused: (value) => here.setPaused(value),
      setReduced: (value) => here.setReduced(value),
      stop: () => {
        canvas.removeEventListener('webglcontextlost', onContextLost);
        here.stop();
      },
    });
  }

  // in a worker: asked first whether it can draw WebGL2 at all, since a canvas handed over cannot be taken back
  function drawInWorker(): boolean {
    if (typeof Worker !== 'function' || typeof canvas.transferControlToOffscreen !== 'function') return false;
    let thread: Worker;
    try {
      thread = new Worker(new URL('./ribbon.worker.ts', import.meta.url));
    } catch {
      return false;
    }
    worker = thread;
    let handedOver = false;
    const post = (message: ToRibbonWorker, transfer: Transferable[] = []): void => thread.postMessage(message, transfer);
    const giveUp = (): void => {
      thread.terminate();
      worker = null;
      if (handedOver) options.onLost();
      else drawHere();
    };
    thread.onerror = (event) => {
      event.preventDefault();
      giveUp();
    };
    thread.onmessage = ({ data: message }: MessageEvent<FromRibbonWorker>) => {
      if (stopped) return;
      if (message.type === 'ready') options.onReady();
      else if (message.type === 'lost') options.onLost();
      else if (!message.ok) giveUp();
      else {
        let offscreen: OffscreenCanvas;
        try {
          offscreen = canvas.transferControlToOffscreen();
        } catch {
          giveUp();
          return;
        }
        handedOver = true;
        post({ type: 'init', canvas: offscreen, state: { ...state } }, [offscreen]);
        attach({
          measure: (data) => post({ type: 'measure', data }),
          pointer: (x, y) => post({ type: 'pointer', x, y }),
          leave: () => post({ type: 'leave' }),
          setVisible: (value) => post({ type: 'visible', value }),
          setHidden: (value) => post({ type: 'hidden', value }),
          setPaused: (value) => post({ type: 'paused', value }),
          setReduced: (value) => post({ type: 'reduced', value }),
          stop: () => thread.terminate(),
        });
      }
    };
    post({ type: 'probe' });
    return true;
  }

  // Sizes are read when the browser reports a resize (it reports the first size too). That comes after its own layout,
  // so reading them never forces one.
  function measure(): void {
    const style = getComputedStyle(stage);
    measured = {
      width: stage.clientWidth,
      height: stage.clientHeight,
      stage: boxOf(stage),
      copy: boxOf(copy),
      poster: boxOf(poster),
      pixelRatio: window.devicePixelRatio || 1,
      cover: style.getPropertyValue('--ribbon-cover').trim() !== 'none',
      // the theme's line and light colours, the same ones the poster draws with
      line: rgbOf(style.getPropertyValue('--ribbon-line'), [235, 235, 235]),
      gold: rgbOf(style.getPropertyValue('--ribbon-gold'), [201, 162, 39]),
    };
    drawing?.measure(measured);
  }

  const resizes = new ResizeObserver(measure);
  resizes.observe(stage);
  resizes.observe(copy);

  // a switch of the site theme changes the lines' colours: read them again on the next frame
  let themeFrame = 0;
  const themes = new MutationObserver(() => {
    cancelAnimationFrame(themeFrame);
    themeFrame = requestAnimationFrame(measure);
  });
  themes.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  const onMove = (e: PointerEvent): void => {
    if (e.pointerType === 'touch') return;
    const box = stage.getBoundingClientRect();
    drawing?.pointer(e.clientX - box.left, e.clientY - box.top);
  };
  const onLeave = (): void => drawing?.leave();
  const onVisibility = (): void => {
    state.hidden = document.hidden;
    drawing?.setHidden(state.hidden);
  };
  stage.addEventListener('pointermove', onMove, { passive: true });
  stage.addEventListener('pointerleave', onLeave, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);

  if (!drawInWorker()) drawHere();

  return {
    setVisible(visible) {
      state.visible = visible;
      drawing?.setVisible(visible);
    },
    setPaused(paused) {
      state.paused = paused;
      drawing?.setPaused(paused);
    },
    setReduced(reduced) {
      state.reduced = reduced;
      drawing?.setReduced(reduced);
    },
    stop() {
      stopped = true;
      cancelAnimationFrame(themeFrame);
      resizes.disconnect();
      themes.disconnect();
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      drawing?.stop();
      drawing = null;
      worker?.terminate();
      worker = null;
    },
  };
}

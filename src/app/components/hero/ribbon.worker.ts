/**
 * The hero ribbon drawn off the page's main thread: the page hands over its canvas (transferControlToOffscreen) and
 * passes in what it measures; this worker creates the WebGL2 context, compiles the shaders and draws every frame, so
 * none of that work can hold up the page. ribbonRenderer.ts asks first whether a worker here can draw WebGL2 at all.
 */
import { RIBBON_CONTEXT, createRibbonEngine } from './ribbonEngine';
import type { FromRibbonWorker, RibbonEngine, RibbonHost, ToRibbonWorker } from './ribbonEngine';

/** The parts of the worker's global scope used here (the DOM typings describe a window). */
interface WorkerScope {
  postMessage(message: FromRibbonWorker): void;
  addEventListener(type: 'message', listener: (event: MessageEvent<ToRibbonWorker>) => void): void;
  close(): void;
  requestAnimationFrame?: (callback: FrameRequestCallback) => number;
  cancelAnimationFrame?: (id: number) => void;
}

const scope = self as unknown as WorkerScope;
let engine: RibbonEngine | null = null;

// workers that cannot draw to the screen's rhythm get a steady 60 frames a second instead
const host: RibbonHost = {
  frame: (callback) =>
    scope.requestAnimationFrame
      ? scope.requestAnimationFrame(callback)
      : (setTimeout(() => callback(performance.now()), 16) as unknown as number),
  cancelFrame: (id) => (scope.cancelAnimationFrame ? scope.cancelAnimationFrame(id) : clearTimeout(id)),
  now: () => performance.now(),
  ready: () => scope.postMessage({ type: 'ready' }),
  lost: () => scope.postMessage({ type: 'lost' }),
};

/** Whether this worker can draw the ribbon: OffscreenCanvas with a WebGL2 context on a GPU that is not too slow. */
function canDraw(): boolean {
  try {
    const gl = new OffscreenCanvas(1, 1).getContext('webgl2', RIBBON_CONTEXT);
    // The 1 x 1 test context is left to garbage collection: losing it on purpose makes Firefox warn on every load
    return !!gl && typeof gl.createShader === 'function';
  } catch {
    return false;
  }
}

scope.addEventListener('message', ({ data: message }) => {
  switch (message.type) {
    case 'probe':
      scope.postMessage({ type: 'probe', ok: typeof OffscreenCanvas === 'function' && canDraw() });
      break;
    case 'init': {
      const { canvas, state } = message;
      const gl = canvas.getContext('webgl2', RIBBON_CONTEXT);
      engine = gl && typeof gl.createShader === 'function' ? createRibbonEngine(gl, host, state) : null;
      if (!engine) {
        host.lost();
        break;
      }
      const drawing = engine;
      canvas.addEventListener('webglcontextlost', (event) => {
        event.preventDefault();
        drawing.lose();
      });
      break;
    }
    case 'measure':
      engine?.measure(message.data);
      break;
    case 'pointer':
      engine?.pointer(message.x, message.y);
      break;
    case 'leave':
      engine?.leave();
      break;
    case 'visible':
      engine?.setVisible(message.value);
      break;
    case 'hidden':
      engine?.setHidden(message.value);
      break;
    case 'paused':
      engine?.setPaused(message.value);
      break;
    case 'reduced':
      engine?.setReduced(message.value);
      break;
  }
});

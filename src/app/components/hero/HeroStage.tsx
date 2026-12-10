'use client';

import { memo, useEffect, useRef, useState, type ReactElement } from 'react';
import Link from 'next/link';
import CalendlyCTA from '../CalendlyCTA';
import { useLanguage } from '@/lib/LanguageContext';
import { localizedHref } from '@/lib/localize';
import { POSTER_VIEWBOX, ribbonPosterLines } from './ribbon';
import type { RibbonHandle } from './ribbonRenderer';
import { whenPageSettled } from './whenPageSettled';
import './hero.css';

const posterLines = ribbonPosterLines();

// A pause lasts: the hero stays still on later pages and visits until the visitor presses play
const PAUSE_KEY = 'site.heroPaused';

function storedPause(): boolean {
  try {
    return window.localStorage.getItem(PAUSE_KEY) === 'true';
  } catch {
    return false;
  }
}

function storePause(paused: boolean): void {
  try {
    if (paused) window.localStorage.setItem(PAUSE_KEY, 'true');
    else window.localStorage.removeItem(PAUSE_KEY);
  } catch {
    // storage blocked: the pause holds for this page only
  }
}

/** The finished picture as plain markup: there at first paint, and all that is needed without WebGL. */
const RibbonPoster = memo(function RibbonPoster(): ReactElement {
  return (
    <svg
      className="hero-poster"
      viewBox={POSTER_VIEWBOX}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      data-testid="hero-poster"
    >
      {posterLines.map((line) => (
        <path key={line.d} d={line.d} strokeOpacity={line.opacity} />
      ))}
    </svg>
  );
});

export default function HeroStage(): ReactElement {
  const { t, language } = useLanguage();
  const stageRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const ribbonRef = useRef<RibbonHandle | null>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const pauseLabel = t(paused ? 'hero.motion.play' : 'hero.motion.pause');

  const togglePause = (): void => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    storePause(next);
    ribbonRef.current?.setPaused(next);
  };

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const copy = copyRef.current;
    const poster = stage?.querySelector('.hero-poster');
    if (!stage || !canvas || !copy || !poster) return undefined;

    const root = document.documentElement;
    let inView = true;
    let cancelled = false;

    if (storedPause()) {
      pausedRef.current = true;
      setPaused(true);
    }

    const showPoster = (): void => {
      stage.dataset.ribbon = 'static';
    };

    // one observer: the header follows the hero, and the animation pauses once it is gone
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry?.isIntersecting ?? true;
        root.toggleAttribute('data-hero-passed', !inView);
        ribbonRef.current?.setVisible(inView);
      },
      { rootMargin: '-64px 0px 0px 0px' }
    );
    observer.observe(stage);

    // Everyone sees the same drifting lines; reduced motion only skips the draw-on and the cursor lean
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (): void => ribbonRef.current?.setReduced(motion.matches);
    motion.addEventListener?.('change', onMotionChange);

    const boot = (): void => {
      import('./ribbonRenderer')
        .then(({ startRibbon }) => {
          if (cancelled) return;
          const ribbon = startRibbon(canvas, stage, copy, poster, {
            reduced: motion.matches,
            onReady: () => {
              stage.dataset.ribbon = 'live';
            },
            onLost: showPoster,
          });
          ribbonRef.current = ribbon;
          if (!ribbon) {
            showPoster();
            return;
          }
          ribbon.setVisible(inView);
          ribbon.setPaused(pausedRef.current);
        })
        .catch(showPoster);
    };

    // once the page has loaded, its first picture is on screen and the browser is idle: the poster already shows the same
    // picture, so nothing waits on the live lines, and they never compete with that first picture
    const cancelBoot = whenPageSettled(boot);

    return () => {
      cancelled = true;
      cancelBoot();
      motion.removeEventListener?.('change', onMotionChange);
      observer.disconnect();
      root.removeAttribute('data-hero-passed');
      ribbonRef.current?.stop();
      ribbonRef.current = null;
    };
  }, []);

  return (
    <section ref={stageRef} className="hero-stage" data-testid="hero-stage" data-paused={paused ? '' : undefined}>
      <noscript>
        <style>{'.hero-poster{opacity:1}.hero-glow,.hero-pause{display:none}'}</style>
      </noscript>
      <canvas ref={canvasRef} className="hero-ribbon" aria-hidden="true" data-testid="hero-ribbon" />
      <div className="hero-content mx-auto max-w-6xl px-6 sm:px-10">
        <div ref={copyRef} className="hero-copy">
          <h1 className="hero-title">{t('hero.title')}</h1>
          <p className="hero-lede">
            <span className="hero-lede-full">{t('hero.subtitle')}</span>
            <span className="hero-lede-short">{t('hero.subtitle.short')}</span>
          </p>
          <div className="hero-actions flex flex-col gap-3 sm:flex-row">
            <Link href={localizedHref('/contact', language)} className="btn btn-accent btn-lg">
              {t('hero.cta.primary')}
            </Link>
            <Link href={localizedHref('/services', language)} className="btn hero-btn-quiet btn-lg">
              {t('hero.cta.secondary')}
            </Link>
          </div>
          <p className="hero-values text-sm text-muted">{t('hero.values')}</p>
          <CalendlyCTA />
        </div>
      </div>
      <div className="hero-band">
        <RibbonPoster />
      </div>
      <div className="hero-glow" aria-hidden="true" />
      <button type="button" className="hero-pause" onClick={togglePause} aria-label={pauseLabel} title={pauseLabel}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={paused ? 'M5 3.5v9l7-4.5z' : 'M5.5 3.5v9M10.5 3.5v9'} />
        </svg>
      </button>
    </section>
  );
}

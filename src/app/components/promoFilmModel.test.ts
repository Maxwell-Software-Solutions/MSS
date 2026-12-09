import { readdirSync } from 'fs';
import { join } from 'path';
import { HOLD_BEFORE_END, LT_VOICED, clamp01, ctaPoint, endScale, filmSources, frameAt, growth, holdPoint, pinProgress, posterOf, settleAt, voiceOf } from './promoFilmModel';
import type { Layout } from './promoFilmModel';

const srcs = (list: Array<{ src: string }>): string[] => list.map((item) => item.src);

describe('film files', () => {
  it('plays the English files in English, the WebM first only where it is allowed', () => {
    expect(srcs(filmSources('wide', 'en', true))).toEqual(['/video/maxwell-film-16x9.webm', '/video/maxwell-film-16x9.mp4']);
    expect(srcs(filmSources('tall', 'en', false))).toEqual(['/video/maxwell-film-4x5.mp4']);
  });

  it('asks for no Lithuanian-voiced file while none is uploaded: Lithuanian gets the English files', () => {
    expect(LT_VOICED.size).toBe(0);
    expect(srcs(filmSources('wide', 'lt', true))).toEqual(['/video/maxwell-film-16x9.webm', '/video/maxwell-film-16x9.mp4']);
    expect(srcs(filmSources('tall', 'lt', false))).toEqual(['/video/maxwell-film-4x5.mp4']);
  });

  it('lists only files that are in public/video', () => {
    const files = new Set(readdirSync(join(process.cwd(), 'public', 'video')));
    for (const cut of ['wide', 'tall'] as const) {
      for (const language of ['en', 'lt']) {
        for (const webm of [true, false]) {
          for (const { src } of filmSources(cut, language, webm)) expect(files).toContain(src.replace('/video/', ''));
        }
      }
      expect(files).toContain(posterOf(cut).replace('/video/', ''));
    }
  });

  it('looks for the Lithuanian-voiced cut first once it is uploaded, and keeps the English files as the fallback', () => {
    const voiced = new Set(['wide', 'tall'] as const);
    expect(srcs(filmSources('wide', 'lt', true, voiced))).toEqual([
      '/video/maxwell-film-16x9.lt.webm',
      '/video/maxwell-film-16x9.lt.mp4',
      '/video/maxwell-film-16x9.webm',
      '/video/maxwell-film-16x9.mp4',
    ]);
    expect(srcs(filmSources('tall', 'lt', false, voiced))).toEqual(['/video/maxwell-film-4x5.lt.mp4', '/video/maxwell-film-4x5.mp4']);
    expect(srcs(filmSources('wide', 'en', false, voiced))).toEqual(['/video/maxwell-film-16x9.mp4']);
  });

  it('tells which voice a file carries, and names the poster of each cut', () => {
    expect(voiceOf('/video/maxwell-film-16x9.lt.mp4')).toBe('lt');
    expect(voiceOf('http://localhost/video/maxwell-film-4x5.lt.webm?v=2')).toBe('lt');
    expect(voiceOf('/video/maxwell-film-16x9.mp4')).toBe('en');
    expect(posterOf('wide')).toBe('/video/maxwell-film-16x9.webp');
    expect(posterOf('tall')).toBe('/video/maxwell-film-4x5.webp');
  });
});

describe('the pin', () => {
  it('measures progress from where the runway meets the pin line', () => {
    expect(pinProgress(300, 64, 1000)).toBe(0); // still below the pin line
    expect(pinProgress(64, 64, 1000)).toBe(0); // just pinned
    expect(pinProgress(-436, 64, 1000)).toBe(0.5);
    expect(pinProgress(-2000, 64, 1000)).toBe(1); // let go
    expect(pinProgress(0, 64, 0)).toBe(0);
  });

  it('holds still, swells smoothly, then holds the full-screen film', () => {
    expect(growth(0, 0.05, 0.72)).toBe(0);
    expect(growth(0.05, 0.05, 0.72)).toBe(0);
    expect(growth(0.385, 0.05, 0.72)).toBeCloseTo(0.5, 5);
    expect(growth(0.72, 0.05, 0.72)).toBe(1);
    expect(growth(1, 0.05, 0.72)).toBe(1);
    expect(growth(0.2, 0.05, 0.72)).toBeLessThan(growth(0.4, 0.05, 0.72));
    expect(clamp01(-3)).toBe(0);
    expect(clamp01(7)).toBe(1);
  });
});

describe('the growing card', () => {
  // a desktop: 1440 x 836 of screen, a 1120 x 630 card under its heading
  const desktop: Layout = { viewW: 1440, viewH: 836, cardX: 160, cardY: 103, cardW: 1120, cardH: 630 };
  // an upright phone with the 4:5 cut: the screen is much taller than the picture
  const phone: Layout = { viewW: 393, viewH: 595, cardX: 30.5, cardY: 100, cardW: 332, cardH: 415 };

  it('fills a screen of nearly the right shape and crops a little', () => {
    expect(endScale(desktop, 1.1)).toBeCloseTo(836 / 630, 5);
  });

  it('stops short of cropping words off a screen of the wrong shape', () => {
    const fit = Math.min(393 / 332, 595 / 415);
    expect(endScale(phone, 1.1)).toBeCloseTo(fit * 1.1, 5);
    expect(endScale(phone, 1)).toBeCloseTo(fit, 5);
    expect(endScale({ ...phone, cardW: 500, cardH: 700 }, 1.1)).toBe(1); // a card that is already too big never shrinks
  });

  it('starts where the card is and ends centred on the screen', () => {
    const start = frameAt(desktop, endScale(desktop, 1.1), 0);
    expect(start).toEqual({ k: 1, tx: 0, ty: 0 });
    const lowCard: Layout = { ...desktop, cardY: 160, cardH: 580 };
    const end = frameAt(lowCard, 1.4, 1);
    expect(end.k).toBeCloseTo(1.4, 5);
    expect(end.ty).toBeCloseTo(836 / 2 - (160 + 290), 5);
  });
});

describe('settling once scrolling has stopped', () => {
  it('moves a page that rests close to the card or to the full film, and nothing else', () => {
    expect(settleAt(-0.05, 0.72, 0.08)).toBe(0); // on its way to the pin line
    expect(settleAt(0.03, 0.72, 0.08)).toBe(0); // just pinned
    expect(settleAt(0.68, 0.72, 0.08)).toBe(0.72); // all but grown
    expect(settleAt(0.3, 0.72, 0.08)).toBeNull(); // mid-growth stays where the hand left it
    expect(settleAt(-0.5, 0.72, 0.08)).toBeNull(); // still far above
    expect(settleAt(0.9, 0.72, 0.08)).toBeNull(); // holding the full film, or let go of it
  });
});

describe('where the film stops', () => {
  it('holds the end card just before the film fades to black', () => {
    expect(holdPoint(58.1)).toBeCloseTo(58.1 - HOLD_BEFORE_END, 5);
    expect(holdPoint(0.5)).toBe(0);
  });

  it('never stops a film whose length is not known yet', () => {
    expect(holdPoint(NaN)).toBe(Infinity);
    expect(holdPoint(Infinity)).toBe(Infinity);
  });
});

describe('where the live Book a call goes in', () => {
  it('is at the first frame of the drawn button, about 55.5 s into the 59.13 s film, well before the hold', () => {
    expect(ctaPoint(59.1333)).toBeCloseTo(55.53, 1);
    expect(ctaPoint(59.1333)).toBeLessThanOrEqual(55.6); // the drawn button starts to show at 55.6 s in both cuts
    expect(ctaPoint(59.1333)).toBeLessThan(holdPoint(59.1333) - 2);
  });

  it('is never later than the hold, and never before the start', () => {
    expect(ctaPoint(58.1)).toBeLessThanOrEqual(holdPoint(58.1));
    expect(ctaPoint(1)).toBe(0);
  });

  it('never goes in while the length of the film is not known yet', () => {
    expect(ctaPoint(NaN)).toBe(Infinity);
    expect(ctaPoint(Infinity)).toBe(Infinity);
  });
});

'use client';
import { useState, useCallback, useEffect, useRef, type ReactElement } from 'react';
import { flushSync } from 'react-dom';
import { useSelectedLayoutSegments } from 'next/navigation';
import MobileMenu from './navigation/MobileMenu';
import { whenPageSettled } from './hero/whenPageSettled';
import LocalLink from './LocalLink';
import { useLanguageToggle } from '@/lib/useLanguageToggle';
import { useHydratedTranslation } from '@/lib/useHydratedTranslation';
import ThemeToggle from './ThemeToggle';
import BrandLogo from './BrandLogo';
import ScheduleCallButton from './ScheduleCallButton';
import { BOOKING_URL } from '@/lib/booking';

/** Header labels that have no translation key, in the page language */
const LABELS = {
  en: { header: 'Site header', home: 'Homepage', primary: 'Primary navigation' },
  lt: { header: 'Svetainės antraštė', home: 'Pagrindinis puslapis', primary: 'Pagrindinė navigacija' },
} as const;

// A link inside .nav-links takes the nav link padding and type; these utilities keep the switch looking as the button
// does on English-only pages
const LANG_TOGGLE_CLASS = 'lang-toggle px-2.5 py-0 text-[0.8125rem] font-semibold transition-colors duration-[180ms] ease-[ease]';

// Concise header + mobile menu toggle (<=60 lines)
export default function HeaderNav(): ReactElement {
  const [open, setOpen] = useState(false);
  // The phone menu panel is not part of the first render (the header's own links are the same ones). It is put in
  // place, closed, once the page has settled, or sooner when a pointer goes down on the menu button or it takes focus.
  const [menuReady, setMenuReady] = useState(false);
  const prepareMenu = useCallback(() => setMenuReady(true), []);
  useEffect(() => whenPageSettled(prepareMenu), [prepareMenu]);
  // The panel slides in from where the browser last drew it, closed. A click that comes before that first drawing
  // (one that puts the panel in place itself, from a script or some assistive technology, or a quick tap right after
  // the pointer went down) opens it two frames after it went in. On a slow phone the frame that first lays out the
  // panel is long, and a slide started in it would be over before the next frame, so the panel would just appear.
  const drawn = useRef(false);
  const openWhenDrawn = useRef(false);
  useEffect(() => {
    if (!menuReady) return undefined;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        drawn.current = true;
        if (!openWhenDrawn.current) return;
        openWhenDrawn.current = false;
        flushSync(() => setOpen(true));
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [menuReady]);
  const toggle = useCallback(() => {
    if (drawn.current) {
      setOpen((o) => !o);
      return;
    }
    // A second click before then takes the first one back
    prepareMenu();
    openWhenDrawn.current = !openWhenDrawn.current;
  }, [prepareMenu]);
  const close = useCallback(() => setOpen(false), []);
  // The path below the hidden language segment, the same in the prebuilt page and in the browser
  const pathname = `/${useSelectedLayoutSegments().join('/')}`;
  const { language, next, href: switchHref, label: switchLabel, toggleLanguage } = useLanguageToggle();
  const ht = useHydratedTranslation();
  const labels = LABELS[language];

  useEffect(() => {
    function onResize(): void {
      if (window.innerWidth >= 1024) setOpen(false);
    }
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Clear any lingering navigation-in-flight flag once the route has changed.
  useEffect(() => {
    try {
      document.body.removeAttribute('data-nav-in-flight');
    } catch {}
  }, [pathname]);
  // exact match marks the page; a parent section is marked as the current section
  const current = (href: string): 'page' | 'true' | undefined =>
    pathname === href ? 'page' : pathname?.startsWith(`${href}/`) ? 'true' : undefined;

  return (
    <nav className="max-w-6xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between relative" aria-label={labels.header}>
      {/* Mark navigation as "in-flight" on pointer down/touch so heavy background work can pause */}
      <LocalLink
        href="/"
        className="flex min-h-11 items-center"
        aria-label={labels.home}
        onMouseDown={() => {
          try {
            document.body.setAttribute('data-nav-in-flight', '1');
            // clear attribute shortly after navigation begins in case navigation fails
            window.setTimeout(() => document.body.removeAttribute('data-nav-in-flight'), 900);
          } catch {}
        }}
        onTouchStart={() => {
          try {
            document.body.setAttribute('data-nav-in-flight', '1');
            window.setTimeout(() => document.body.removeAttribute('data-nav-in-flight'), 900);
          } catch {}
        }}
      >
        <BrandLogo className="site-logo" />
      </LocalLink>
      <div className="nav-links" aria-label={labels.primary}>
        <LocalLink href="/services" aria-current={current('/services')} suppressHydrationWarning>
          {ht('nav.services', 'Services')}
        </LocalLink>
        <LocalLink href="/case-studies" aria-current={current('/case-studies')} suppressHydrationWarning>
          {ht('nav.caseStudies', 'Case studies')}
        </LocalLink>
        <LocalLink href="/about" aria-current={current('/about')} suppressHydrationWarning>
          {ht('nav.about', 'About')}
        </LocalLink>
        <LocalLink href="/blog" aria-current={current('/blog')} suppressHydrationWarning>
          {ht('nav.blog', 'Blog')}
        </LocalLink>
        <span className="mx-2 h-5 w-px bg-border" aria-hidden="true" />
        <ThemeToggle />
        {/* The same page in the other language is a real link that crawlers follow; English-only pages switch in place */}
        {switchHref ? (
          <a
            href={switchHref}
            hrefLang={next}
            lang={next}
            className={LANG_TOGGLE_CLASS}
            aria-label={switchLabel}
            onClick={toggleLanguage}
            suppressHydrationWarning
          >
            {next.toUpperCase()}
          </a>
        ) : (
          <button
            type="button"
            onClick={toggleLanguage}
            lang={next}
            className={LANG_TOGGLE_CLASS}
            aria-label={switchLabel}
            suppressHydrationWarning
          >
            {next.toUpperCase()}
          </button>
        )}
        <ScheduleCallButton className="nav-cta" />
      </div>
      {/* Phones and tablets: booking stays one tap away on every page, beside the menu button */}
      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="header-book"
        aria-label={ht('cta.bookCall.aria', 'Schedule a Call (opens in new tab)')}
        suppressHydrationWarning
      >
        {ht('cta.bookCall', 'Book a call')}
      </a>
      {/* It names the panel it controls only once that panel is in the page */}
      <button
        type="button"
        className="menu-toggle"
        aria-label={open ? ht('nav.menuClose', 'Close menu') : ht('nav.menuOpen', 'Open menu')}
        aria-expanded={open}
        aria-controls={menuReady ? 'mobile-nav-panel' : undefined}
        onPointerDown={prepareMenu}
        onFocus={prepareMenu}
        onClick={toggle}
        data-test="menu-toggle"
      >
        <span className="sr-only">{open ? ht('nav.menuClose', 'Close menu') : ht('nav.menuOpen', 'Open menu')}</span>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {open ? (
            <path d="M18 6L6 18M6 6l12 12" />
          ) : (
            <>
              <path d="M3 6h18" />
              <path d="M3 12h18" />
              <path d="M3 18h18" />
            </>
          )}
        </svg>
      </button>
      {menuReady && <MobileMenu open={open} onClose={close} />}
    </nav>
  );
}

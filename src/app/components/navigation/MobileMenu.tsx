'use client';
import { useRef, useEffect, useLayoutEffect, useCallback, type ReactElement } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { useLanguageToggle } from '@/lib/useLanguageToggle';
import { useHydratedTranslation } from '@/lib/useHydratedTranslation';
import LocalLink from '@/app/components/LocalLink';
import ThemeToggle from '@/app/components/ThemeToggle';
import ScheduleCallButton from '@/app/components/ScheduleCallButton';
import BrandLogo from '@/app/components/BrandLogo';

export interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

/** The other language, named in that language */
const LANGUAGE_NAME = { lt: 'Lietuvių kalba', en: 'English' } as const;
const FLAG = { lt: '🇱🇹', en: '🇬🇧' } as const;

/** The first-load loader's animation on a logo stroke, if it has one (globals.css, html[data-loading]) */
function loaderAnimation(stroke: Element | undefined): Animation | undefined {
  return stroke?.getAnimations().find((animation) => /^loader-/.test((animation as Partial<CSSAnimation>).animationName ?? ''));
}

/**
 * While the first-load loader runs, the logo in this panel takes its animation only when the panel is put in place,
 * later than the header logo. Each stroke gets the timing of the header stroke in the same place, so both logos pulse
 * in step and stop together, as when the panel was in the page from the start. A stroke whose header twin has already
 * stopped stops too.
 */
function followHeaderLoader(panel: HTMLElement): void {
  if (!document.documentElement.hasAttribute('data-loading') || typeof panel.getAnimations !== 'function') return;
  const headerStrokes = document.querySelectorAll('.site-header .site-logo .logo-stroke');
  panel.querySelectorAll('.logo-stroke').forEach((stroke, index) => {
    const own = loaderAnimation(stroke);
    if (!own?.effect) return;
    const lead = loaderAnimation(headerStrokes[index]);
    if (!lead?.effect) {
      own.cancel();
      return;
    }
    own.effect.updateTiming({ iterations: lead.effect.getTiming().iterations ?? Infinity });
    // A header stroke with no start time yet starts in this same frame, as this one does
    if (lead.startTime !== null) own.startTime = lead.startTime;
  });
}

export function MobileMenu({ open, onClose }: MobileMenuProps): ReactElement {
  const { t } = useLanguage();
  const ht = useHydratedTranslation();
  const { next, href: switchHref, label: switchLabel, toggleLanguage } = useLanguageToggle();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const prevFocus = useRef<HTMLElement | null>(null);

  // The header puts this panel in place, closed, only shortly before it may first open (HeaderNav). Having the browser
  // style the closed panel at once gives the slide-in its starting point even when the opening click comes before the
  // next frame. Its logo joins a running loader before anything is painted.
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    getComputedStyle(panel).getPropertyValue('visibility');
    followHeaderLoader(panel);
  }, []);

  // Side effects when opening / closing
  useEffect(() => {
    if (!open) return;
    prevFocus.current = document.activeElement as HTMLElement | null;

    // Prevent scrolling using event listeners instead of CSS to avoid layout changes
    const preventScroll = (e: Event): boolean => {
      e.preventDefault();
      e.stopPropagation();
      return false;
    };

    const preventTouchMove = (e: TouchEvent): void => {
      e.preventDefault();
    };

    const preventKeyScroll = (e: KeyboardEvent): void => {
      const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];
      if (scrollKeys.includes(e.key)) {
        e.preventDefault();
      }
    };

    // Add event listeners to prevent scrolling without changing CSS
    document.addEventListener('wheel', preventScroll, { passive: false });
    document.addEventListener('touchmove', preventTouchMove, { passive: false });
    document.addEventListener('keydown', preventKeyScroll);

    const main = document.querySelector('main');
    const footer = document.querySelector('footer');
    main?.setAttribute('inert', '');
    footer?.setAttribute('inert', '');
    const t = setTimeout(() => firstLinkRef.current?.focus(), 30);

    return () => {
      clearTimeout(t);

      // Remove event listeners
      document.removeEventListener('wheel', preventScroll);
      document.removeEventListener('touchmove', preventTouchMove);
      document.removeEventListener('keydown', preventKeyScroll);

      main?.removeAttribute('inert');
      footer?.removeAttribute('inert');
      // Ensure focus restoration happens after a brief delay.
      // Safari does not focus a clicked button, so fall back to the menu toggle.
      setTimeout(() => {
        const prev = prevFocus.current;
        const target = prev && prev !== document.body ? prev : document.querySelector<HTMLElement>('[aria-controls="mobile-nav-panel"]');
        target?.focus?.();
      }, 10);
    };
  }, [open]);

  // Focus trap only for anchors (ignore close button per test expectations)
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent): void {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;
      const links = Array.from(panel.querySelectorAll<HTMLAnchorElement>('a[href]'));
      if (links.length === 0) return;
      const first = links[0];
      const last = links[links.length - 1];
      if (!first || !last) return;
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleLink = useCallback(() => onClose(), [onClose]);

  const handleOverlayClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      // Only close if clicking directly on the overlay (not on the menu panel)
      if (e.target === e.currentTarget) {
        e.preventDefault();
        onClose();
      }
    },
    [onClose]
  );

  return (
    <>
      <div
        className={open ? 'nav-overlay open' : 'nav-overlay'}
        aria-hidden="true"
        onClick={handleOverlayClick}
        data-test="nav-overlay"
      />
      <div
        id="mobile-nav-panel"
        ref={panelRef}
        className={open ? 'mobile-nav open' : 'mobile-nav'}
        data-test="mobile-panel"
        role={open ? 'dialog' : undefined}
        aria-modal={open ? 'true' : undefined}
        aria-hidden={open ? 'false' : 'true'}
        tabIndex={-1}
      >
        <div className="flex justify-between items-center mb-2">
          <BrandLogo className="h-8 w-auto text-foreground" label="Maxwell Software Solutions" />
          <button
            type="button"
            className="menu-close"
            aria-label={ht('nav.menuClose', 'Close menu')}
            onClick={onClose}
            data-test="menu-close"
            suppressHydrationWarning
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <ul className="flex flex-col">
          <li>
            <LocalLink ref={firstLinkRef} href="/services" onClick={handleLink} suppressHydrationWarning>
              {ht('nav.services', 'Services')}
            </LocalLink>
          </li>
          <li>
            <LocalLink href="/case-studies" onClick={handleLink} suppressHydrationWarning>
              {ht('nav.caseStudies', 'Case studies')}
            </LocalLink>
          </li>
          <li>
            <LocalLink href="/about" onClick={handleLink} suppressHydrationWarning>
              {ht('nav.about', 'About')}
            </LocalLink>
          </li>
          <li>
            <LocalLink href="/blog" onClick={handleLink} suppressHydrationWarning>
              {ht('nav.blog', 'Blog')}
            </LocalLink>
          </li>
        </ul>

        <ScheduleCallButton className="mt-5 w-full" onClick={handleLink} />

        <div className="mobile-nav-bottom-section">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">{t('nav.theme')}</span>
              <ThemeToggle />
            </div>

            {/* The same page in the other language is a real link; English-only pages switch in place */}
            {switchHref ? (
              <a
                href={switchHref}
                hrefLang={next}
                lang={next}
                className="mobile-nav-lang-btn block"
                aria-label={switchLabel}
                onClick={toggleLanguage}
                suppressHydrationWarning
              >
                <span aria-hidden="true">{FLAG[next]}</span> {LANGUAGE_NAME[next]}
              </a>
            ) : (
              <button
                type="button"
                onClick={toggleLanguage}
                lang={next}
                className="mobile-nav-lang-btn"
                aria-label={switchLabel}
                suppressHydrationWarning
              >
                <span aria-hidden="true">{FLAG[next]}</span> {LANGUAGE_NAME[next]}
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default MobileMenu;

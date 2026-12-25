'use client';

import type { ReactElement } from 'react';
import { useTheme } from '@/hooks/useTheme';
import { useLanguage } from '@/lib/LanguageContext';

/** Labels in the page language, so the Lithuanian pages carry no English text. */
const LABELS = {
  en: { loading: 'Toggle theme', loadingText: 'Loading theme...', toLight: 'Switch to light theme', toDark: 'Switch to dark theme' },
  lt: {
    loading: 'Keisti temą',
    loadingText: 'Įkeliama tema...',
    toLight: 'Perjungti į šviesią temą',
    toDark: 'Perjungti į tamsią temą',
  },
} as const;

/**
 * Theme toggle button component
 * Accessible, keyboard-navigable, with proper ARIA attributes
 * Supports both light and dark themes with smooth transitions
 */
export default function ThemeToggle(): ReactElement {
  const { theme, toggleTheme, mounted } = useTheme();
  const labels = LABELS[useLanguage().language === 'lt' ? 'lt' : 'en'];

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return (
      <button
        type="button"
        className="theme-toggle"
        aria-label={labels.loading}
        disabled
        style={{ opacity: 0, pointerEvents: 'none' }}
      >
        <span className="sr-only">{labels.loadingText}</span>
      </button>
    );
  }

  const isDark = theme === 'dark';
  const label = isDark ? labels.toLight : labels.toDark;

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={label}
      title={label}
    >
      <span className="sr-only">{label}</span>

      {/* Sun icon for dark mode (clicking shows light) */}
      <svg
        className={`theme-icon ${isDark ? 'is-on' : 'is-off'}`}
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
      </svg>

      {/* Moon icon for light mode (clicking shows dark) */}
      <svg
        className={`theme-icon ${!isDark ? 'is-on' : 'is-off'}`}
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    </button>
  );
}

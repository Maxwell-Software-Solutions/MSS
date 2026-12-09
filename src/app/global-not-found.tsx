import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import Link from 'next/link';
import { IBM_Plex_Sans } from 'next/font/google';
import BrandLogo from './components/BrandLogo';
import { COMPANY } from '@/lib/legal/company';
import { loadServerTranslations } from '@/lib/server-translations';
import './globals.css';
import './styles/tokens.css';

// Same font set-up as the site layout (src/app/[lang]/layout.tsx), so the 404 page looks like the rest of the site
const plexSans = IBM_Plex_Sans({
  variable: '--font-plex-sans',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
});

// No robots entry: Next writes <meta name="robots" content="noindex"/> on every 404 response itself, and a second
// robots meta would only repeat it (links are followed by default)
export const metadata: Metadata = {
  title: 'Page not found | Maxwell Software Solutions',
};

/**
 * Any address without a page (needs experimental.globalNotFound in next.config.ts). A whole document in the server
 * HTML, with no JavaScript needed: what went wrong, a line in Lithuanian, the main pages, and the provider details
 * the footer shows on every page. Links are not prefetched from an error page (a prefetch of /?lang=lt would set the
 * language cookie).
 */
export default async function GlobalNotFound(): Promise<ReactElement> {
  const t = await loadServerTranslations('en');
  const legalLinks = [
    { href: '/privacy', label: t['footer.privacy'] ?? 'Privacy' },
    { href: '/terms', label: t['footer.terms'] ?? 'Terms' },
    { href: '/security', label: t['footer.security'] ?? 'Security' },
  ];

  return (
    <html lang="en" className={plexSans.variable}>
      <body className="antialiased">
        <header className="site-header" role="banner">
          <div className="mx-auto flex h-16 max-w-6xl items-center px-6 sm:px-10">
            <Link href="/" prefetch={false} className="flex min-h-11 items-center" aria-label="Homepage">
              <BrandLogo className="site-logo" />
            </Link>
          </div>
        </header>
        <main id="main-content">
          <div className="article">
            <header className="article-head">
              <p className="eyebrow mb-4">404</p>
              <h1>Page not found</h1>
              <p className="lead mt-4">There is no page at this address.</p>
              <p className="mt-4 text-secondary" lang="lt">
                Puslapis nerastas.{' '}
                <Link href="/?lang=lt" prefetch={false} hrefLang="lt" className="link">
                  Grįžti į pagrindinį puslapį
                </Link>
              </p>
            </header>
            <div className="page-actions">
              <Link href="/" prefetch={false} className="btn btn-accent">
                Home page
              </Link>
              <Link href="/services" prefetch={false} className="btn">
                Services
              </Link>
              <Link href="/contact" prefetch={false} className="btn">
                Contact
              </Link>
            </div>
          </div>
        </main>
        <footer className="border-t border-border bg-wash text-sm text-secondary" role="contentinfo">
          <div className="mx-auto max-w-6xl px-6 py-8 sm:px-10">
            <address className="not-italic" aria-label={t['footer.legal.heading'] ?? 'Provider details'}>
              <p className="font-medium text-foreground">{COMPANY.registerName}</p>
              <p className="mt-2">
                {t['footer.legal.code'] ?? 'Company code'}: {COMPANY.code}, {t['footer.legal.register'] ?? 'Register of Legal Entities'}.{' '}
                {t['footer.legal.office'] ?? 'Registered office'}: {COMPANY.street}, {COMPANY.city},{' '}
                {t['footer.legal.country'] ?? 'Lithuania'}.
              </p>
            </address>
            <p className="mt-4 flex flex-wrap gap-x-5">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={false}
                  className="inline-flex min-h-11 min-w-11 items-center hover:text-foreground lg:min-h-0 lg:min-w-0"
                >
                  {link.label}
                </Link>
              ))}
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

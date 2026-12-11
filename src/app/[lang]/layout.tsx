import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import { notFound } from 'next/navigation';
import HeaderNav from '@/app/components/HeaderNav';
import { IBM_Plex_Sans } from 'next/font/google';
import localFont from 'next/font/local';
import '../globals.css';
import '../styles/tokens.css';
import AppFooter from '@/app/components/AppFooter';
import { LanguageProvider } from '@/lib/LanguageContext';
import StructuredData from '@/app/components/StructuredData';
import { generateOrganizationSchema, generateWebSiteSchema, generateLocalBusinessSchema } from '@/lib/seo/structured-data';
import { loadServerTranslations, getCriticalTranslations } from '@/lib/server-translations';
import { SITE_CONFIG, PAGES } from '@/lib/seo/data';
import { CANONICAL_BASE_URL } from '@/lib/seo/url';
import { THEME_SCRIPT } from '@/lib/theme-script';

const siteUrl = CANONICAL_BASE_URL;

// First load only: if the page is still loading 0.4 s in, html[data-loading] shows the header's loader. At the load
// event (10 s at most) each loader animation plays out the cycle it is in, so a shown loader always completes at least
// one full cycle and never stops mid-stroke; then the attribute goes. A fast page never sets it; nothing waits for it.
const FIRST_LOAD_SCRIPT =
  "(function(){var d=document.documentElement,e,s=setTimeout(function(){d.setAttribute('data-loading','')},400);" +
  "function done(){clearTimeout(s);if(e||!d.hasAttribute('data-loading'))return;e=1;" +
  "var a=document.getAnimations?document.getAnimations().filter(function(x){return/^loader-/.test(x.animationName)}):[];" +
  "a.forEach(function(x){x.effect.updateTiming({iterations:(x.effect.getComputedTiming().currentIteration||0)+1})});" +
  "function f(){d.removeAttribute('data-loading')}Promise.all(a.map(function(x){return x.finished})).then(f,f)}" +
  "addEventListener('load',done);setTimeout(done,10000)})()";

// One variable family for the whole site, IBM Plex Sans. Google's faces (every subset) and the size-matched fallback
// still come from here, but nothing of it is preloaded: the two faces below join the same family after it, so they win
// for their letters and Google's latin and latin-ext files are not fetched on our pages. Lithuanian text no longer pulls
// the 25.9 KB latin-ext file for a few letters, so every page loads 45 KB of font instead of 66 KB, with the same glyphs.
// Order matters (the face declared last is tried first), so keep these three calls in this order.
const plexSans = IBM_Plex_Sans({
  variable: '--font-plex-sans',
  display: 'swap',
  preload: false,
  adjustFontFallback: true,
});

// The Lithuanian letters ą č ę ė į š ų ū ž and their capitals: the same glyphs as Google's latin-ext file, cut to these
// 18 letters (5 KB). Any other letter of that range, such as one typed into a form, still comes from Google's face.
// Cut from the latin-ext woff2 with fontTools: pyftsubset --unicodes=<the range below> --layout-features='*'
// --flavor=woff2, renamed "MSS Lithuanian Letters" inside (SIL OFL 1.1: a modified font must not carry the name "Plex").
const plexSansLithuanian = localFont({
  src: '../fonts/plex-sans-lithuanian-letters.woff2',
  variable: '--font-plex-sans-lt',
  display: 'swap',
  weight: '100 700',
  style: 'normal',
  preload: true,
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-family', value: 'IBM Plex Sans' },
    { prop: 'font-stretch', value: '100%' },
    {
      prop: 'unicode-range',
      value: 'U+0104-0105, U+010C-010D, U+0116-0119, U+012E-012F, U+0160-0161, U+016A-016B, U+0172-0173, U+017D-017E',
    },
  ],
});

// Google's latin file, unchanged (the same bytes next/font downloads), with Google's latin range plus ū and Ū. It has no
// ū glyph: Chrome draws ū from it as u and a combining macron, kerned with its neighbours, exactly as it always has,
// while Firefox takes the ū glyph of the face above, as it took latin-ext's before.
const plexSansLatin = localFont({
  src: '../fonts/plex-sans-latin.woff2',
  variable: '--font-plex-sans-latin',
  display: 'swap',
  weight: '100 700',
  style: 'normal',
  preload: true,
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-family', value: 'IBM Plex Sans' },
    { prop: 'font-stretch', value: '100%' },
    {
      prop: 'unicode-range',
      // one literal, as next/font requires
      value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD, U+016A-016B',
    },
  ],
});

/**
 * Enhanced root metadata using central data registry
 * Data source: SITE_CONFIG and PAGES.home from @/lib/seo/data
 */
export const metadata: Metadata = {
  // Title with template for child pages
  title: {
    default: PAGES.home!.title,
    template: '%s | Maxwell',
  },

  // Description from central registry
  description: PAGES.home!.description,

  // Keywords array
  keywords: PAGES.home!.keywords,

  // Author information
  authors: [
    {
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  ],

  // Creator/Publisher for rich snippets
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,

  // Metadata base URL for all relative paths
  metadataBase: new URL(siteUrl),

  // Open Graph defaults for pages that set none of their own. No title, description or url here: those would give
  // every such page the home page's, and sharing sites fall back to the page's own title and description instead.
  // No alternateLocale either: only pages with a Lithuanian version name it, through generateMetadata in seo/utils.
  openGraph: {
    type: 'website',
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,

    // OG Image (generated dynamically)
    images: [
      {
        url: '/opengraph-image', // Next.js auto-discovers opengraph-image.tsx
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name}: ${SITE_CONFIG.title}`,
        type: 'image/png',
      },
    ],
  },

  // Twitter Card defaults, for the same reason without a title or description
  twitter: {
    card: 'summary_large_image',
    site: SITE_CONFIG.social.twitter,
    images: ['/opengraph-image'],
  },

  // Enhanced robots configuration
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1, // No limit
      'max-image-preview': 'large', // Large image previews
      'max-snippet': -1, // No snippet length limit
    },
  },

  // Verification tokens (add from Google Search Console)
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    // yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
    // bing: process.env.NEXT_PUBLIC_BING_VERIFICATION,
  },

  // No manifest entry: src/app/manifest.ts serves /manifest.webmanifest and Next links it on every page. The icons come
  // from favicon.ico, icon.svg, icon1-4.png and apple-icon.png in src/app.

  // Additional metadata for categorization
  category: 'technology',

  // App-specific metadata
  applicationName: SITE_CONFIG.name,

  // Format detection (disable auto phone number detection)
  formatDetection: {
    telephone: false, // Prevents accidental phone number linking
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5, // Allow zoom for accessibility
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbfbfa' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
};

// Every page is built ahead of time in both languages. The middleware picks one per request (/lt/ addresses are always
// Lithuanian, the rest follow the language cookie), so pages come from the CDN instead of a server render each time.
export function generateStaticParams(): Array<{ lang: 'en' | 'lt' }> {
  return [{ lang: 'en' }, { lang: 'lt' }];
}
export const dynamicParams = false;

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>): Promise<ReactElement> {
  const { lang } = await params;
  if (lang !== 'en' && lang !== 'lt') notFound();
  const initialLang = lang;

  // Load critical translations for server-side injection to reduce flashes
  const fullTranslations = await loadServerTranslations(initialLang);
  const criticalTranslations = getCriticalTranslations(fullTranslations);

  // Generate enhanced structured data schemas
  const organizationSchemaNew = generateOrganizationSchema();
  const websiteSchema = generateWebSiteSchema();
  const localBusinessSchema = generateLocalBusinessSchema();

  return (
    <html lang={initialLang} className={`${plexSans.variable} ${plexSansLithuanian.variable} ${plexSansLatin.variable}`} suppressHydrationWarning>
      <head>
        {/* Still one inline script: the theme (lib/theme-script.ts) before the first paint, then the first-load loader */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT + FIRST_LOAD_SCRIPT }} />
      </head>
      <body className="antialiased">
        <LanguageProvider initialLanguage={initialLang} criticalTranslations={criticalTranslations}>
          {/* Enhanced Structured Data: Organization + WebSite + LocalBusiness (Vilnius) */}
          <StructuredData schema={[organizationSchemaNew, websiteSchema, localBusinessSchema]} />
          <a href="#main-content" className="skip-link">
            {fullTranslations['a11y.skipToContent'] ?? 'Skip to main content'}
          </a>

          <header className="site-header fixed top-0 left-0 right-0 z-50" role="banner">
            <HeaderNav />
            <div className="site-loader" aria-hidden="true" />
          </header>
          <div style={{ height: 'var(--header-height)' }} aria-hidden="true" />
          <main id="main-content" role="main" tabIndex={-1}>
            {children}
          </main>
          <AppFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}

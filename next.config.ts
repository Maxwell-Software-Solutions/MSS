import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  /**
   * Canonical URL enforcement via 301 redirects
   * Prevents duplicate content from www/non-www, trailing slashes, etc.
   */
  async redirects() {
    return [
      // 1. Enforce canonical hostname (route legacy or non-www domains → www.maxwellsoftwaresolutions.com)
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'maxwellsoftwaresolutions.com',
          },
        ],
        destination: 'https://www.maxwellsoftwaresolutions.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'maxwell-software.com',
          },
        ],
        destination: 'https://www.maxwellsoftwaresolutions.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.maxwell-software.com',
          },
        ],
        destination: 'https://www.maxwellsoftwaresolutions.com/:path*',
        permanent: true,
      },
      // The Vercel project address serves the same pages; send it to the real domain so it is never indexed
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'mss-gamma.vercel.app',
          },
        ],
        destination: 'https://www.maxwellsoftwaresolutions.com/:path*',
        permanent: true,
      },

      // 2. Trailing slash normalization (remove trailing slashes)
      {
        source: '/:path+/',
        destination: '/:path+',
        permanent: true,
      },

      // 3. Legacy URL redirects
      {
        source: '/consulting-process',
        destination: '/services',
        permanent: true,
      },
      // The web app manifest comes from src/app/manifest.ts now; the old file address keeps working
      { source: '/manifest.json', destination: '/manifest.webmanifest', statusCode: 301 },
      // Bare language prefixes search engines still know: the home page, in English or by the ?lang= convention in Lithuanian
      { source: '/en', destination: '/', permanent: true },
      { source: '/lt', destination: '/?lang=lt', permanent: true },
      // The old case studies were removed; the index and every detail page now land on the real AI work page
      {
        source: '/project-showcase/:path*',
        destination: '/case-studies',
        permanent: true,
      },

      // Retired pages: /pricing and /free-audit, with any subpath or /en, /lt prefix, go to the contact page.
      // Temporary, so the pages can come back. ":path*" also matches the bare path.
      ...['pricing', 'free-audit'].flatMap((page) => [
        { source: `/${page}/:path*`, destination: '/contact', permanent: false },
        { source: `/:lang(en|lt)/${page}/:path*`, destination: '/contact', permanent: false },
      ]),

      // 4. Short booking link for emails; temporary so the calendar page can change later
      {
        source: '/book',
        destination:
          'https://calendar.google.com/calendar/appointments/schedules/AcZssZ3gh9_O7RuIGp-YoR2kYko8NBkJwtwOpuagiOnzRslqNHnheXWbedMLPLhajGv7DZl9Ks1IQTb9',
        permanent: false,
      },
    ];
  },
  experimental: {
    // Unknown addresses render src/app/global-not-found.tsx: a complete 404 page in the server HTML
    globalNotFound: true,
    // CSS inlined into the HTML instead of render-blocking <link> files; off unless MSS_INLINE_CSS=1 until the
    // A/B measurement decides
    inlineCss: process.env.MSS_INLINE_CSS === '1',
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  // Server external packages
  serverExternalPackages: [],
  // Enable static generation for better performance
  // output: 'standalone', // Disabled due to Windows symlink issues
  // Image optimization
  images: {
    // Next serves the first format the browser accepts, so AVIF goes first
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // Compression
  compress: true,
  // No X-Powered-By: Next.js header on dynamic responses
  poweredByHeader: false,
  // Production builds keep Next's own chunking and minifiers; only console noise is stripped from them
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' && { exclude: ['error'] },
  },
  webpack: (config, { dev }) => {
    // Development optimizations
    if (dev) {
      // Faster builds in development
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
      };
    }

    // Module resolution optimizations
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(__dirname, 'src'),
    };

    return config;
  },
  // Headers for performance and security
  async headers() {
    const isDev = process.env.NODE_ENV !== 'production';

    // Dev-only permissive headers for VS Code Simple Browser
    if (isDev) {
      const csp = [
        "default-src 'self' http: https: data: blob:",
        "script-src 'self' 'unsafe-eval' 'unsafe-inline' http: https: blob:",
        "style-src 'self' 'unsafe-inline' http: https:",
        "img-src 'self' data: blob: http: https:",
        "connect-src 'self' ws: wss: http: https:",
        // NO frame-ancestors in dev - allows embedding in Simple Browser
      ].join('; ');

      return [
        {
          source: '/:path*',
          headers: [
            { key: 'Content-Security-Policy', value: csp },
            { key: 'X-Frame-Options', value: 'ALLOWALL' },
          ],
        },
      ];
    }

    // Production Content Security Policy. Static (no nonce), so every page stays prebuilt and served from the CDN.
    // Every source below was measured on the live site on 9 Dec 2026 (marketing/seo-2026-12/baseline/security.md).
    const csp = [
      "default-src 'self'",
      // Next.js streams page data in inline <script> tags and the layout has one inline loader script, so inline scripts
      // stay allowed; scripts from any other site are blocked. Production code never needs 'unsafe-eval'. Same-origin
      // workers (the hero ribbon) fall back to this directive.
      "script-src 'self' 'unsafe-inline'",
      // React style attributes
      "style-src 'self' 'unsafe-inline'",
      // data: for the SVG arrow masks written into the CSS
      "img-src 'self' data:",
      // next/font serves IBM Plex Sans from /_next/static/media
      "font-src 'self'",
      // the home film, the demo clip and their captions, all under /video
      "media-src 'self'",
      // page data and /api/scan here; PageSpeed Insights for the website scanner; the contact form posts to Google Apps
      // Script, which answers with a redirect to script.googleusercontent.com
      "connect-src 'self' https://www.googleapis.com https://script.google.com https://script.googleusercontent.com",
      "frame-src 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
      'upgrade-insecure-requests',
    ].join('; ');

    // Production headers
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // The old browser XSS filter is gone and could be abused where it remained: 0 turns it off explicitly
          { key: 'X-XSS-Protection', value: '0' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'geolocation=(), microphone=(), camera=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
          // No pop-up or other window relies on window.opener, so the site gets its own browsing context group
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          // No site-wide Cache-Control: prebuilt pages keep Vercel's own, which serves them from the CDN and drops them
          // on each deploy. An hour in the browser would keep old pages that point at scripts a new deploy removed.
        ],
      },
      {
        // Film and demo clip files keep their names between deploys: a day in the browser, then revalidated in the
        // background, instead of a full re-download on every visit
        source: '/video/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800',
          },
        ],
      },
      {
        source: '/_next/static/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;

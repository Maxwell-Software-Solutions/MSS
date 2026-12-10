/** @jest-environment node */
import nextConfig from '../../next.config';

type HeaderRule = { source: string; headers: { key: string; value: string }[] };

async function productionHeaders(): Promise<HeaderRule[]> {
  jest.replaceProperty(process, 'env', { ...process.env, NODE_ENV: 'production' });
  try {
    return ((await nextConfig.headers?.()) ?? []) as HeaderRule[];
  } finally {
    jest.restoreAllMocks();
  }
}

function headerValue(rules: HeaderRule[], source: string, key: string): string | undefined {
  return rules.find((rule) => rule.source === source)?.headers.find((header) => header.key === key)?.value;
}

/** Directive name to its sources, from a CSP header value */
function directives(csp: string): Map<string, string[]> {
  return new Map(
    csp
      .split(';')
      .map((part) => part.trim().split(/\s+/))
      .filter((tokens): tokens is [string, ...string[]] => tokens[0] !== undefined && tokens[0] !== '')
      .map(([name, ...sources]) => [name, sources])
  );
}

describe('production security headers', () => {
  it('send a CSP that restricts scripts, plugins, base and framing', async () => {
    const csp = headerValue(await productionHeaders(), '/(.*)', 'Content-Security-Policy');
    expect(csp).toBeDefined();
    const policy = directives(csp ?? '');

    expect(policy.get('default-src')).toEqual(["'self'"]);
    expect(policy.get('script-src')).toEqual(["'self'", "'unsafe-inline'"]);
    expect(policy.get('object-src')).toEqual(["'none'"]);
    expect(policy.get('base-uri')).toEqual(["'self'"]);
    expect(policy.get('form-action')).toEqual(["'self'"]);
    expect(policy.get('frame-src')).toEqual(["'none'"]);
    // production allows framing by the site itself only (the VS Code preview source is a dev convenience)
    expect(policy.get('frame-ancestors')).toEqual(["'self'"]);
    expect(policy.has('upgrade-insecure-requests')).toBe(true);
    // the website scanner (PageSpeed Insights) and the contact form (Apps Script and its redirect target)
    expect(policy.get('connect-src')).toEqual([
      "'self'",
      'https://www.googleapis.com',
      'https://script.google.com',
      'https://script.googleusercontent.com',
    ]);
    // same-origin workers (hero ribbon) stay allowed: no worker-src narrower than or beyond 'self'
    expect(policy.get('worker-src') ?? ["'self'"]).toEqual(["'self'"]);
    expect(csp).not.toMatch(/unsafe-eval|vscode-webview|blob:/);
  });

  it('turn the old XSS filter off and send the other security headers', async () => {
    const rules = await productionHeaders();
    expect(headerValue(rules, '/(.*)', 'X-XSS-Protection')).toBe('0');
    // left out on purpose: Lighthouse fails most runs with NO_NAVSTART when the page sends COOP (see next.config.ts)
    expect(headerValue(rules, '/(.*)', 'Cross-Origin-Opener-Policy')).toBeUndefined();
    expect(headerValue(rules, '/(.*)', 'X-Content-Type-Options')).toBe('nosniff');
    expect(headerValue(rules, '/(.*)', 'Referrer-Policy')).toBe('strict-origin-when-cross-origin');
    expect(headerValue(rules, '/(.*)', 'Permissions-Policy')).toBe('geolocation=(), microphone=(), camera=()');
    expect(headerValue(rules, '/(.*)', 'Strict-Transport-Security')).toBe('max-age=31536000; includeSubDomains; preload');
  });

  it('let browsers keep the film files for a day', async () => {
    expect(headerValue(await productionHeaders(), '/video/(.*)', 'Cache-Control')).toBe(
      'public, max-age=86400, stale-while-revalidate=604800'
    );
  });

  it('hide the framework header and serve AVIF first', () => {
    expect(nextConfig.poweredByHeader).toBe(false);
    expect(nextConfig.images?.formats?.[0]).toBe('image/avif');
    expect(nextConfig.experimental?.globalNotFound).toBe(true);
  });
});

describe('host and manifest redirects', () => {
  it('send the Vercel project address to the real domain permanently', async () => {
    const redirects = (await nextConfig.redirects?.()) ?? [];
    expect(redirects).toContainEqual({
      source: '/:path*',
      has: [{ type: 'host', value: 'mss-gamma.vercel.app' }],
      destination: 'https://www.maxwellsoftwaresolutions.com/:path*',
      permanent: true,
    });
  });

  it('move the old manifest address to the generated manifest with a 301', async () => {
    const redirects = (await nextConfig.redirects?.()) ?? [];
    expect(redirects).toContainEqual({ source: '/manifest.json', destination: '/manifest.webmanifest', statusCode: 301 });
  });
});

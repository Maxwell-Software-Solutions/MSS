'use client';

import type { ReactElement } from 'react';
import { useState, useCallback } from 'react';
import { useHydratedTranslation } from '@/lib/useHydratedTranslation';
import { BOOKING_URL } from '@/lib/booking';
import { LineIcon } from '@/app/components/ui/LineIcon';
import { InlineLinks } from '@/app/components/ui/InlineLinks';

// ============================================================================
// Types
// ============================================================================

interface SecurityHeaders {
  'content-security-policy': boolean;
  'x-frame-options': boolean;
  'x-content-type-options': boolean;
  'strict-transport-security': boolean;
  'referrer-policy': boolean;
  'permissions-policy': boolean;
}

interface TechDetection {
  name: string;
  confidence: 'high' | 'medium';
}

interface ServerScanResult {
  ssl: boolean;
  headers: SecurityHeaders;
  tech: TechDetection[];
  metaGenerator: string | null;
  statusCode: number;
}

interface LighthouseCategory {
  score: number | null;
}

interface LighthouseAudit {
  numericValue?: number;
  score?: number | null;
}

interface PageSpeedResult {
  lighthouseResult?: {
    categories?: {
      performance?: LighthouseCategory;
      accessibility?: LighthouseCategory;
      seo?: LighthouseCategory;
    };
    audits?: {
      'largest-contentful-paint'?: LighthouseAudit;
      'total-blocking-time'?: LighthouseAudit;
      'cumulative-layout-shift'?: LighthouseAudit;
      'first-contentful-paint'?: LighthouseAudit;
      'speed-index'?: LighthouseAudit;
    };
  };
}

/** A score of null means PageSpeed Insights gave no result (quota, error, timeout): shown as unavailable, never as 0 */
interface ScanResults {
  url: string;
  overallScore: number;
  /** true when at least one PageSpeed score is missing, so the overall score uses only the checks that ran */
  partial: boolean;
  performance: {
    score: number | null;
    lcp: number | null;
    tbt: number | null;
    cls: number | null;
    fcp: number | null;
  };
  accessibility: { score: number | null };
  seo: { score: number | null };
  security: {
    ssl: boolean;
    headers: SecurityHeaders;
    score: number;
  };
  tech: TechDetection[];
  metaGenerator: string | null;
}

type ScanPhase = 'idle' | 'security' | 'performance' | 'done';

/** A scan failure whose message the API wrote for visitors; anything else shows the generic text */
class ScanError extends Error {}

/** Weights of the overall score; a category without a score is left out and the others share its weight */
const SCORE_WEIGHTS = { performance: 0.3, seo: 0.25, accessibility: 0.25, security: 0.2 } as const;

type WeightedScores = Record<keyof typeof SCORE_WEIGHTS, number | null>;

// ============================================================================
// Helpers
// ============================================================================

function normalizeUrl(input: string): string {
  let url = input.trim();
  if (!/^https?:\/\//i.test(url)) {
    url = 'https://' + url;
  }
  return url;
}

function scoreColor(score: number): string {
  if (score >= 90) return 'text-success';
  if (score >= 50) return 'text-warning';
  return 'text-error';
}

function scoreBg(score: number): string {
  if (score >= 90) return 'bg-success/5 border-success/30';
  if (score >= 50) return 'bg-warning/5 border-warning/30';
  return 'bg-error/5 border-error/30';
}

function scoreLabel(score: number, ht: (k: string, f: string) => string): string {
  if (score >= 90) return ht('scanner.score.good', 'Good');
  if (score >= 50) return ht('scanner.score.needsWork', 'Needs Work');
  return ht('scanner.score.poor', 'Poor');
}

function calcSecurityScore(ssl: boolean, headers: SecurityHeaders): number {
  const headerCount = Object.values(headers).filter(Boolean).length;
  const sslPoints = ssl ? 40 : 0;
  const headerPoints = (headerCount / 6) * 60;
  return Math.round(sslPoints + headerPoints);
}

function formatMs(ms: number | null, none: string): string {
  if (ms === null) return none;
  if (ms < 1000) return `${Math.round(ms)} ms`;
  return `${(ms / 1000).toFixed(1)} s`;
}

function formatCls(cls: number | null, none: string): string {
  if (cls === null) return none;
  return cls.toFixed(3);
}

/** A Lighthouse category score (0 to 1) as 0 to 100, or null when the category has no score */
function categoryScore(category: LighthouseCategory | undefined): number | null {
  const score = category?.score;
  return typeof score === 'number' && Number.isFinite(score) ? Math.round(score * 100) : null;
}

/** Weighted mean of the scores that exist; security always exists, so there is always a result */
function overallScore(scores: WeightedScores): number {
  let total = 0;
  let weight = 0;
  for (const key of Object.keys(SCORE_WEIGHTS) as (keyof typeof SCORE_WEIGHTS)[]) {
    const score = scores[key];
    if (score === null) continue;
    total += score * SCORE_WEIGHTS[key];
    weight += SCORE_WEIGHTS[key];
  }
  return weight > 0 ? Math.round(total / weight) : 0;
}

function isServerScanResult(data: unknown): data is ServerScanResult {
  const value = data as Partial<ServerScanResult> | null;
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof value.ssl === 'boolean' &&
    typeof value.headers === 'object' &&
    value.headers !== null &&
    Array.isArray(value.tech)
  );
}

// ============================================================================
// Sub-components
// ============================================================================

function ScoreRing({ score, size = 120 }: { score: number; size?: number }): ReactElement {
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 90 ? 'var(--color-success)' : score >= 50 ? 'var(--color-warning)' : 'var(--color-error)';

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="currentColor" strokeWidth="6" className="text-muted" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s ease-out' }}
        />
      </svg>
      <span className="absolute text-2xl font-semibold" style={{ color }}>{score}</span>
    </div>
  );
}

function MetricCard({ label, value, status }: { label: string; value: string; status: 'good' | 'warn' | 'poor' }): ReactElement {
  const colors = {
    good: 'text-success',
    warn: 'text-warning',
    poor: 'text-error',
  };
  return (
    <div className="note">
      <p className="text-sm text-muted mb-1">{label}</p>
      <p className={`text-lg font-semibold ${colors[status]}`}>{value}</p>
    </div>
  );
}

function HeaderRow({ name, present, ht }: { name: string; present: boolean; ht: (k: string, f: string) => string }): ReactElement {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
      <code className="text-sm text-secondary">{name}</code>
      {present ? (
        <span className="text-success text-sm font-medium flex items-center gap-1">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
          {ht('scanner.present', 'Present')}
        </span>
      ) : (
        <span className="text-error text-sm font-medium flex items-center gap-1">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
          {ht('scanner.missing', 'Missing')}
        </span>
      )}
    </div>
  );
}

function SectionCard({
  title,
  description,
  score,
  unavailable,
  children,
}: {
  title: string;
  description: string;
  /** null: no result from PageSpeed Insights, shown as the unavailable label */
  score?: number | null;
  unavailable?: string;
  children: React.ReactNode;
}): ReactElement {
  return (
    <div className="card p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg">{title}</h3>
          <p className="text-sm text-muted mt-1">{description}</p>
        </div>
        {typeof score === 'number' && (
          <span className={`text-2xl font-semibold ${scoreColor(score)}`}>{score}</span>
        )}
        {score === null && unavailable && <span className="text-sm font-medium text-muted">{unavailable}</span>}
      </div>
      {children}
    </div>
  );
}

function ProgressBar({ phase, ht }: { phase: ScanPhase; ht: (k: string, f: string) => string }): ReactElement {
  const steps = [
    { key: 'security', label: ht('scanner.step.security', 'Security & Headers') },
    { key: 'performance', label: ht('scanner.step.performance', 'Performance & SEO') },
  ];
  const currentIndex = phase === 'security' ? 0 : phase === 'performance' ? 1 : 2;

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-4">
        {steps.map((step, i) => (
          <div key={step.key} className="flex items-center gap-2 flex-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
              i < currentIndex ? 'bg-success/20 text-success' :
              i === currentIndex ? 'bg-accent/20 text-foreground animate-pulse' :
              'bg-foreground/10 text-muted'
            }`}>
              {i < currentIndex ? (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              ) : (
                i + 1
              )}
            </div>
            <span className={`text-sm ${i <= currentIndex ? 'text-secondary' : 'text-muted'}`}>{step.label}</span>
            {i < steps.length - 1 && <div className="flex-1 h-px bg-border ml-2" />}
          </div>
        ))}
      </div>
      <div className="h-1 bg-foreground/10 rounded-full overflow-hidden">
        <div className="h-full bg-accent-fill rounded-full transition-all duration-700 ease-out" style={{ width: `${(currentIndex / steps.length) * 100}%` }} />
      </div>
    </div>
  );
}

// ============================================================================
// Main Component
// ============================================================================

export default function WebsiteScannerPage(): ReactElement {
  const ht = useHydratedTranslation();
  const [url, setUrl] = useState('');
  const [phase, setPhase] = useState<ScanPhase>('idle');
  const [results, setResults] = useState<ScanResults | null>(null);
  // null: no error; '': the generic message; otherwise the scan API's own message for visitors
  const [error, setError] = useState<string | null>(null);

  const runScan = useCallback(async () => {
    const normalizedUrl = normalizeUrl(url);
    setError(null);
    setResults(null);
    setPhase('security');

    try {
      // Phase 1: Security scan via API route
      const scanRes = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: normalizedUrl }),
      });
      // An error page that is not JSON (a proxy or platform error) must not surface as a parser message
      const data: unknown = await scanRes.json().catch(() => null);

      if (!scanRes.ok || !isServerScanResult(data)) {
        const message = (data as { error?: unknown } | null)?.error;
        throw new ScanError(typeof message === 'string' ? message : '');
      }

      const serverResult = data;
      const securityScore = calcSecurityScore(serverResult.ssl, serverResult.headers);

      setPhase('performance');

      // Phase 2: PageSpeed Insights API. Any category without a result stays null: shown as unavailable and left
      // out of the overall score, never counted as 0.
      let perfScore: number | null = null;
      let accessibilityScore: number | null = null;
      let seoScore: number | null = null;
      let lcp: number | null = null;
      let tbt: number | null = null;
      let cls: number | null = null;
      let fcp: number | null = null;

      try {
        const psiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(normalizedUrl)}&category=PERFORMANCE&category=ACCESSIBILITY&category=SEO`;
        const psiRes = await fetch(psiUrl);

        if (psiRes.ok) {
          const psiData = (await psiRes.json().catch(() => null)) as PageSpeedResult | null;
          const cats = psiData?.lighthouseResult?.categories;
          const audits = psiData?.lighthouseResult?.audits;

          perfScore = categoryScore(cats?.performance);
          accessibilityScore = categoryScore(cats?.accessibility);
          seoScore = categoryScore(cats?.seo);

          if (perfScore !== null) {
            lcp = audits?.['largest-contentful-paint']?.numericValue ?? null;
            tbt = audits?.['total-blocking-time']?.numericValue ?? null;
            cls = audits?.['cumulative-layout-shift']?.numericValue ?? null;
            fcp = audits?.['first-contentful-paint']?.numericValue ?? null;
          }
        }
      } catch {
        // A PageSpeed failure is not fatal: the security results still show
      }

      setResults({
        url: normalizedUrl,
        overallScore: overallScore({
          performance: perfScore,
          seo: seoScore,
          accessibility: accessibilityScore,
          security: securityScore,
        }),
        partial: perfScore === null || seoScore === null || accessibilityScore === null,
        performance: { score: perfScore, lcp, tbt, cls, fcp },
        accessibility: { score: accessibilityScore },
        seo: { score: seoScore },
        security: { ssl: serverResult.ssl, headers: serverResult.headers, score: securityScore },
        tech: serverResult.tech,
        metaGenerator: serverResult.metaGenerator,
      });

      setPhase('done');
    } catch (err) {
      // Only the scan API's own messages reach the page; browser, network and parser errors get the generic text
      setError(err instanceof ScanError ? err.message : '');
      setPhase('idle');
    }
  }, [url]);

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    if (url.trim()) void runScan();
  };

  const isScanning = phase !== 'idle' && phase !== 'done';
  const unavailable = ht('scanner.unavailable', 'Unavailable');
  const unavailableNote = ht(
    'scanner.unavailable.note',
    'Google PageSpeed Insights returned no result for this check. Please try again later.'
  );
  const noValue = ht('scanner.metric.none', 'n/a');

  return (
    <>
      {/* Hero */}
      <header className="wrap page-head">
        <p className="eyebrow" suppressHydrationWarning>
          {ht('scanner.eyebrow', 'Free Tool')}
        </p>
        <h1 suppressHydrationWarning>
          {ht('scanner.headline', 'Website Health Scanner')}
        </h1>
        <p className="lead" suppressHydrationWarning>
          {ht('scanner.subheadline', 'Analyze any website for performance, security, SEO, and accessibility issues. Get actionable insights in seconds.')}
        </p>
      </header>

      {/* Scanner Input */}
      <section className="section wrap">
        <form onSubmit={handleSubmit} className="flex max-w-3xl flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            disabled={isScanning}
            className="field flex-1 disabled:opacity-50"
            aria-label={ht('scanner.input.aria', 'Enter website URL to scan')}
          />
          <button
            type="submit"
            disabled={isScanning || !url.trim()}
            className="btn btn-accent"
            suppressHydrationWarning
          >
            {isScanning
              ? ht('scanner.scanning', 'Scanning...')
              : ht('scanner.cta', 'Scan Website')}
          </button>
        </form>

        {error !== null && (
          <div role="alert" className="alert alert-error max-w-3xl text-sm text-error">
            {error || ht('scanner.error.generic', 'The scan could not be completed. Please check the address and try again.')}
          </div>
        )}
      </section>

      {/* Progress */}
      {isScanning && (
        <section className="section wrap">
          <ProgressBar phase={phase} ht={ht} />
          <p className="form-note mt-4" suppressHydrationWarning>
            {phase === 'security'
              ? ht('scanner.progress.security', 'Checking security headers and SSL...')
              : ht('scanner.progress.performance', 'Running performance analysis (this may take 30-60 seconds)...')}
          </p>
        </section>
      )}

      {/* Results */}
      {results && phase === 'done' && (
        <section className="section wrap">
          {/* Overall Score */}
          <div className="mb-12">
            <ScoreRing score={results.overallScore} size={140} />
            <p className={`text-lg font-semibold mt-3 ${scoreColor(results.overallScore)}`} suppressHydrationWarning>
              {scoreLabel(results.overallScore, ht)}
            </p>
            <p className="text-sm text-muted mt-1">
              {results.url}
            </p>
            {results.partial && (
              <p className="form-note mt-2">
                {ht(
                  'scanner.unavailable.overall',
                  'Some checks returned no result from Google PageSpeed Insights, so the overall score uses only the checks that ran.'
                )}
              </p>
            )}
          </div>

          {/* Score Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { key: 'performance', label: ht('scanner.category.performance', 'Performance'), score: results.performance.score },
              { key: 'seo', label: ht('scanner.category.seo', 'SEO'), score: results.seo.score },
              { key: 'accessibility', label: ht('scanner.category.accessibility', 'Accessibility'), score: results.accessibility.score },
              { key: 'security', label: ht('scanner.category.security', 'Security'), score: results.security.score },
            ].map((cat) =>
              cat.score === null ? (
                <div key={cat.key} className="rounded-lg border border-border p-4">
                  <p className="text-sm text-muted mb-1">{cat.label}</p>
                  <p className="text-lg font-semibold text-muted">{unavailable}</p>
                </div>
              ) : (
                <div key={cat.key} className={`rounded-lg border p-4 ${scoreBg(cat.score)}`}>
                  <p className="text-sm text-muted mb-1">{cat.label}</p>
                  <p className={`text-2xl font-semibold ${scoreColor(cat.score)}`}>{cat.score}</p>
                </div>
              )
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance */}
            <SectionCard
              title={ht('scanner.perf.title', 'Performance')}
              description={ht('scanner.perf.desc', 'Core Web Vitals measure real-world user experience. Google uses these as ranking signals.')}
              score={results.performance.score}
              unavailable={unavailable}
            >
              {results.performance.score === null ? (
                <p className="text-sm text-muted">{unavailableNote}</p>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <MetricCard
                    label="LCP (Largest Contentful Paint)"
                    value={formatMs(results.performance.lcp, noValue)}
                    status={results.performance.lcp === null ? 'warn' : results.performance.lcp <= 2500 ? 'good' : results.performance.lcp <= 4000 ? 'warn' : 'poor'}
                  />
                  <MetricCard
                    label="TBT (Total Blocking Time)"
                    value={formatMs(results.performance.tbt, noValue)}
                    status={results.performance.tbt === null ? 'warn' : results.performance.tbt <= 200 ? 'good' : results.performance.tbt <= 600 ? 'warn' : 'poor'}
                  />
                  <MetricCard
                    label="CLS (Cumulative Layout Shift)"
                    value={formatCls(results.performance.cls, noValue)}
                    status={results.performance.cls === null ? 'warn' : results.performance.cls <= 0.1 ? 'good' : results.performance.cls <= 0.25 ? 'warn' : 'poor'}
                  />
                  <MetricCard
                    label="FCP (First Contentful Paint)"
                    value={formatMs(results.performance.fcp, noValue)}
                    status={results.performance.fcp === null ? 'warn' : results.performance.fcp <= 1800 ? 'good' : results.performance.fcp <= 3000 ? 'warn' : 'poor'}
                  />
                </div>
              )}
            </SectionCard>

            {/* Security */}
            <SectionCard
              title={ht('scanner.security.title', 'Security')}
              description={ht('scanner.security.desc', 'Security headers protect against common web attacks like XSS, clickjacking, and data injection.')}
              score={results.security.score}
            >
              <div className="mb-3">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-sm font-medium ${results.security.ssl ? 'text-success' : 'text-error'}`}>
                    {results.security.ssl
                      ? ht('scanner.ssl.secure', 'SSL/HTTPS: Secure')
                      : ht('scanner.ssl.insecure', 'SSL/HTTPS: Not Secure')}
                  </span>
                </div>
                {Object.entries(results.security.headers).map(([name, present]) => (
                  <HeaderRow key={name} name={name} present={present} ht={ht} />
                ))}
              </div>
            </SectionCard>

            {/* SEO */}
            <SectionCard
              title={ht('scanner.seo.title', 'SEO')}
              description={ht('scanner.seo.desc', 'SEO score reflects how well the page follows search engine optimization best practices.')}
              score={results.seo.score}
              unavailable={unavailable}
            >
              {results.seo.score === null ? (
                <p className="text-sm text-muted">{unavailableNote}</p>
              ) : (
                <div className={`rounded-lg border p-4 ${scoreBg(results.seo.score)}`}>
                  <p className={`text-lg font-semibold ${scoreColor(results.seo.score)}`} suppressHydrationWarning>
                    {results.seo.score >= 90
                      ? ht('scanner.seo.good', 'Strong SEO foundation. Well optimized for search engines.')
                      : results.seo.score >= 50
                      ? ht('scanner.seo.ok', 'Decent SEO but there is room for improvement.')
                      : ht('scanner.seo.poor', 'Significant SEO issues found. This site may struggle to rank.')}
                  </p>
                </div>
              )}
            </SectionCard>

            {/* Accessibility */}
            <SectionCard
              title={ht('scanner.a11y.title', 'Accessibility')}
              description={ht('scanner.a11y.desc', 'Accessibility ensures your website is usable by everyone, including people with disabilities.')}
              score={results.accessibility.score}
              unavailable={unavailable}
            >
              {results.accessibility.score === null ? (
                <p className="text-sm text-muted">{unavailableNote}</p>
              ) : (
                <div className={`rounded-lg border p-4 ${scoreBg(results.accessibility.score)}`}>
                  <p className={`text-lg font-semibold ${scoreColor(results.accessibility.score)}`} suppressHydrationWarning>
                    {results.accessibility.score >= 90
                      ? ht('scanner.a11y.good', 'Good accessibility. Most users should have a smooth experience.')
                      : results.accessibility.score >= 50
                      ? ht('scanner.a11y.ok', 'Some accessibility issues found that should be addressed.')
                      : ht('scanner.a11y.poor', 'Serious accessibility barriers detected. Many users may be excluded.')}
                  </p>
                </div>
              )}
            </SectionCard>
          </div>

          {/* Tech Detection */}
          {(results.tech.length > 0 || results.metaGenerator) && (
            <div className="card mt-6 p-6">
              <h3 className="text-lg mb-1" suppressHydrationWarning>
                {ht('scanner.tech.title', 'Detected Technologies')}
              </h3>
              <p className="text-sm text-muted mb-4" suppressHydrationWarning>
                {ht('scanner.tech.desc', 'Frameworks and libraries detected from the page source.')}
              </p>
              <div className="flex flex-wrap gap-2">
                {results.metaGenerator && (
                  <span className="tag text-accent">
                    {results.metaGenerator}
                  </span>
                )}
                {results.tech.map((t) => (
                  <span
                    key={t.name}
                    className={`tag gap-1 ${t.confidence === 'high' ? 'text-accent' : ''}`}
                  >
                    {t.name}
                    {t.confidence === 'medium' && (
                      <span className="text-xs text-muted">?</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="callout mt-12">
            <p className="eyebrow mb-3" suppressHydrationWarning>
              {ht('scanner.cta.eyebrow', 'Go Deeper')}
            </p>
            <h2 suppressHydrationWarning>
              {ht('scanner.cta.title', 'Want a deeper analysis?')}
            </h2>
            <p className="measure mb-6 mt-4 text-secondary" suppressHydrationWarning>
              {ht('scanner.cta.body', 'Book a free 30-minute call with Maxwell Software Solutions to walk through your results.')}
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent"
              suppressHydrationWarning
            >
              {ht('scanner.cta.button', 'Book a free 30-min call')}
            </a>
          </div>
        </section>
      )}

      {/* How it works (shown before scan) */}
      {phase === 'idle' && !results && (
        <section className="section wrap">
          <h2 className="section-head" suppressHydrationWarning>
            {ht('scanner.how.heading', 'What we check')}
          </h2>
          <div className="columns columns-4">
            {[
              {
                icon: 'bolt' as const,
                title: ht('scanner.how.perf.title', 'Performance'),
                desc: ht('scanner.how.perf.desc', 'Core Web Vitals: LCP, TBT, CLS, and FCP. Powered by Google PageSpeed Insights.'),
              },
              {
                icon: 'lock' as const,
                title: ht('scanner.how.security.title', 'Security'),
                desc: ht('scanner.how.security.desc', 'SSL certificate and 6 critical security headers that protect against common attacks.'),
              },
              {
                icon: 'search' as const,
                title: ht('scanner.how.seo.title', 'SEO'),
                desc: ht('scanner.how.seo.desc', 'Search engine optimization audit covering meta tags, structure, and best practices.'),
              },
              {
                icon: 'person' as const,
                title: ht('scanner.how.a11y.title', 'Accessibility'),
                desc: ht('scanner.how.a11y.desc', 'WCAG compliance check ensuring your site is usable by everyone.'),
              },
            ].map((item) => (
              <div key={item.title} className="item">
                <LineIcon name={item.icon} className="item-icon" />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="block-gap measure text-secondary" suppressHydrationWarning>
            <InlineLinks
              parts={[
                ht('scanner.how.code.a', 'The scanner checks what any browser can see from outside. For a review of the code behind your site or application, see our '),
                { text: ht('scanner.how.code.link', 'code audit'), href: '/services/code-audit' },
                ht('scanner.how.code.b', '.'),
              ]}
            />
          </p>
        </section>
      )}
    </>
  );
}

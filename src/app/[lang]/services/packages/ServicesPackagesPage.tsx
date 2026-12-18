'use client';

import type { ReactElement } from 'react';
import Link from '@/app/components/IntentLink';
import { useHydratedTranslation } from '@/lib/useHydratedTranslation';
import { CheckIcon } from '@/app/components/ui/LineIcon';
import { InlineLinks, type InlinePart } from '@/app/components/ui/InlineLinks';

interface PackageCardProps {
  /** Anchor for links that name this package */
  id?: string;
  name: string;
  /** The package's own page, where it has one: the name links to it */
  nameHref?: string;
  price: string;
  period: string;
  idealFor: string;
  includes: string[];
  ctaLabel: string;
  ctaHref: string;
  badge?: string;
  highlighted?: boolean;
}

function PackageCard({
  id,
  name,
  nameHref,
  price,
  period,
  idealFor,
  includes,
  ctaLabel,
  ctaHref,
  badge,
  highlighted = false,
}: PackageCardProps): ReactElement {
  return (
    <div id={id} className={highlighted ? 'tier tier-featured' : 'tier'}>
      <div className="tier-name">
        {badge && <span className="tier-badge">{badge}</span>}
        <h2>
          {nameHref ? (
            <Link href={nameHref} className="link">
              {name}
            </Link>
          ) : (
            name
          )}
        </h2>
      </div>
      <div className="price">{price}</div>
      {period && <div className="price-period">{period}</div>}
      <p className="tier-for">{idealFor}</p>

      <ul className="checks">
        {includes.map((item, i) => (
          <li key={i}>
            <CheckIcon />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <Link href={ctaHref} className={highlighted ? 'btn btn-accent' : 'btn'}>
        {ctaLabel}
      </Link>
    </div>
  );
}

export default function ServicesPackagesPage(): ReactElement {
  const ht = useHydratedTranslation();

  const packages: PackageCardProps[] = [
    {
      name: ht('packages.audit.name', 'Code Health Audit'),
      nameHref: '/services/code-audit',
      price: ht('packages.audit.price', 'Price on request'),
      period: ht('packages.audit.period', 'one-time'),
      idealFor: ht('packages.audit.idealFor', 'Ideal for: teams that need an objective assessment before committing to a larger engagement or ahead of a fundraise.'),
      includes: [
        ht('packages.audit.include1', 'Full architecture and dependency review'),
        ht('packages.audit.include2', 'Security vulnerability scan'),
        ht('packages.audit.include3', 'Performance and scalability bottleneck report'),
        ht('packages.audit.include4', 'Tech debt hotspot mapping'),
        ht('packages.audit.include5', 'Prioritised remediation roadmap'),
        ht('packages.audit.include6', '60-minute findings walkthrough call'),
      ],
      ctaLabel: ht('packages.audit.cta', 'Book an audit'),
      ctaHref: '/contact',
    },
    {
      name: ht('packages.sprint.name', 'Sprint-in-a-Box'),
      nameHref: '/start-a-sprint',
      price: ht('packages.sprint.price', 'Price on request'),
      period: ht('packages.sprint.period', 'fixed price'),
      idealFor: ht('packages.sprint.idealFor', 'Ideal for: founders and product teams who need a working MVP or feature shipped in 2 weeks without hiring a full team.'),
      includes: [
        ht('packages.sprint.include1', '2-week focused delivery sprint'),
        ht('packages.sprint.include2', 'Discovery and scope alignment call'),
        ht('packages.sprint.include3', 'Daily async updates'),
        ht('packages.sprint.include4', 'Tested, production-ready code'),
        ht('packages.sprint.include5', 'Sprint demo and handoff session'),
        ht('packages.sprint.include6', 'Post-sprint 30-day support window'),
      ],
      ctaLabel: ht('packages.sprint.cta', 'Start a sprint'),
      ctaHref: '/start-a-sprint',
    },
    {
      id: 'engineering-partner-retainer',
      name: ht('packages.retainer.name', 'Engineering Partner Retainer'),
      nameHref: '/services/hire-developer',
      price: ht('packages.retainer.price', 'Price on request'),
      period: ht('packages.retainer.period', 'per month'),
      idealFor: ht('packages.retainer.idealFor', 'Ideal for: growing companies that need ongoing senior engineering capacity without the overhead of a full-time hire.'),
      includes: [
        ht('packages.retainer.include1', 'Dedicated senior engineer, 3 to 5 days/week'),
        ht('packages.retainer.include2', 'Code review and architecture guidance'),
        ht('packages.retainer.include3', 'CI/CD pipeline improvements'),
        ht('packages.retainer.include4', 'Testing strategy and implementation'),
        ht('packages.retainer.include5', 'Monthly outcome and velocity report'),
        ht('packages.retainer.include6', 'Slack/Teams async access'),
      ],
      ctaLabel: ht('packages.retainer.cta', 'Discuss a retainer'),
      ctaHref: '/contact',
      badge: ht('packages.retainer.badge', 'Most Popular'),
      highlighted: true,
    },
    {
      id: 'ci-cd-accelerator',
      name: ht('packages.cicd.name', 'CI/CD Accelerator'),
      price: ht('packages.cicd.price', 'Price on request'),
      period: ht('packages.cicd.period', 'one-time'),
      idealFor: ht('packages.cicd.idealFor', 'Ideal for: teams spending hours on manual deployments, flaky pipelines, or struggling with slow feedback loops.'),
      includes: [
        ht('packages.cicd.include1', 'Full pipeline audit and redesign'),
        ht('packages.cicd.include2', 'Automated build, test, and deployment setup'),
        ht('packages.cicd.include3', 'Environment parity (dev / staging / prod)'),
        ht('packages.cicd.include4', 'Rollback and feature flag implementation'),
        ht('packages.cicd.include5', 'Observability and alerting integration'),
        ht('packages.cicd.include6', 'Team training and runbook documentation'),
      ],
      ctaLabel: ht('packages.cicd.cta', 'Accelerate deployment'),
      ctaHref: '/contact',
    },
    {
      name: ht('packages.cto.name', 'Fractional CTO'),
      nameHref: '/services/fractional-cto',
      price: ht('packages.cto.price', 'Price on request'),
      period: ht('packages.cto.period', 'per month'),
      idealFor: ht('packages.cto.idealFor', 'Ideal for: early-stage startups and scale-ups needing strategic technical leadership without a full-time C-suite cost.'),
      includes: [
        ht('packages.cto.include1', 'Technical strategy and roadmap ownership'),
        ht('packages.cto.include2', 'Vendor and tooling evaluation'),
        ht('packages.cto.include3', 'Hiring and team structure guidance'),
        ht('packages.cto.include4', 'Board and investor-level technical communication'),
        ht('packages.cto.include5', '4 hours/week of dedicated availability'),
        ht('packages.cto.include6', 'Monthly strategic review session'),
      ],
      ctaLabel: ht('packages.cto.cta', 'Enquire about Fractional CTO'),
      ctaHref: '/contact',
    },
  ];

  // Which package fits which situation, each linked to its own page or, for the CI/CD Accelerator, to the guide
  const choose: InlinePart[][] = [
    [
      { text: ht('packages.audit.name', 'Code Health Audit'), href: '/services/code-audit' },
      ht('packages.choose.audit', ' if you need an objective picture of the codebase before a bigger decision.'),
    ],
    [
      { text: ht('packages.sprint.name', 'Sprint-in-a-Box'), href: '/start-a-sprint' },
      ht('packages.choose.sprint', ' if you need a clearly scoped feature, MVP or proof of concept built.'),
    ],
    [
      { text: ht('packages.retainer.name', 'Engineering Partner Retainer'), href: '/services/hire-developer' },
      ht('packages.choose.retainer', ' if you need senior engineering capacity every week.'),
    ],
    [
      ht('packages.choose.cicd.before', 'CI/CD Accelerator if releases are slow, manual or fragile. Our guide to '),
      { text: ht('packages.choose.cicd.link', 'modern CI/CD pipelines'), href: '/blog/ci-cd-pipelines' },
      ht('packages.choose.cicd.after', ' explains the practices behind it.'),
    ],
    [
      { text: ht('packages.cto.name', 'Fractional CTO'), href: '/services/fractional-cto' },
      ht('packages.choose.cto.before', ' if you need someone to own technical direction, or '),
      { text: ht('packages.choose.cto.link', 'CTO-in-a-Box'), href: '/advisory' },
      ht('packages.choose.cto.after', ' if async advice is enough.'),
    ],
  ];

  return (
    <>
      <header className="wrap page-head">
        <div className="eyebrow" suppressHydrationWarning>
          {ht('packages.eyebrow', 'Service Packages')}
        </div>
        <h1 suppressHydrationWarning>{ht('packages.title', 'Choose the right software engineering package')}</h1>
        <p className="lead" suppressHydrationWarning>
          {ht(
            'packages.subtitle',
            'Five focused service packages, from a one-off audit to ongoing strategic leadership. All are fixed in scope, and we confirm the price in writing before work starts.'
          )}
        </p>
      </header>

      <section aria-labelledby="packages-heading" className="section">
        <div className="wrap">
          <h2 id="packages-heading" className="sr-only" suppressHydrationWarning>
            {ht('packages.eyebrow', 'Service Packages')}
          </h2>
          <div className="tiers tiers-3" suppressHydrationWarning>
            {packages.map((pkg) => (
              <PackageCard key={pkg.name} {...pkg} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="choose-heading" className="section">
        <div className="wrap split">
          <h2 id="choose-heading" suppressHydrationWarning>
            {ht('packages.choose.heading', 'How to choose')}
          </h2>
          <ul className="checks rows" suppressHydrationWarning>
            {choose.map((parts, i) => (
              <li key={i}>
                <CheckIcon />
                <span>
                  <InlineLinks parts={parts} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Engagement guidance" className="section">
        <div className="wrap">
          <div className="callout band-split">
            <h2 suppressHydrationWarning>{ht('packages.unsure.heading', 'Not sure which package fits?')}</h2>
            <p suppressHydrationWarning>
              {ht(
                'packages.unsure.body',
                'A Code Health Audit is the natural starting point. It surfaces the real priorities and often makes the next step obvious. If you already know what you need, book a 30-minute discovery call and we will confirm fit.'
              )}
            </p>
            <Link href="/contact" className="btn btn-accent" suppressHydrationWarning>
              {ht('packages.unsure.cta', 'Book a discovery call')}
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="compare-heading" className="section">
        <div className="wrap">
          <h2 id="compare-heading" className="section-head" suppressHydrationWarning>
            {ht('packages.compare.heading', 'Quick comparison')}
          </h2>
          <div className="table-scroll" tabIndex={0}>
            <table className="table table-wide" role="table" aria-label="Service package comparison">
              <thead>
                <tr>
                  <th scope="col">{ht('packages.compare.col.package', 'Package')}</th>
                  <th scope="col">{ht('packages.compare.col.price', 'Price')}</th>
                  <th scope="col">{ht('packages.compare.col.duration', 'Duration')}</th>
                  <th scope="col">{ht('packages.compare.col.for', 'Best for')}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{ht('packages.audit.name', 'Code Health Audit')}</td>
                  <td>{ht('packages.audit.price', 'Price on request')}</td>
                  <td>{ht('packages.compare.audit.duration', '5 business days')}</td>
                  <td>{ht('packages.compare.audit.for', 'Pre-investment, new CTOs, legacy systems')}</td>
                </tr>
                <tr>
                  <td>{ht('packages.sprint.name', 'Sprint-in-a-Box')}</td>
                  <td>{ht('packages.sprint.price', 'Price on request')}</td>
                  <td>{ht('packages.compare.sprint.duration', '2 weeks')}</td>
                  <td>{ht('packages.compare.sprint.for', 'MVPs, feature spikes, proof-of-concept')}</td>
                </tr>
                <tr>
                  <td className="is-featured">{ht('packages.retainer.name', 'Engineering Partner Retainer')}</td>
                  <td>{ht('packages.retainer.price', 'Price on request')}</td>
                  <td>{ht('packages.compare.retainer.duration', 'Ongoing')}</td>
                  <td>{ht('packages.compare.retainer.for', 'Scale-ups, embedded engineering support')}</td>
                </tr>
                <tr>
                  <td>{ht('packages.cicd.name', 'CI/CD Accelerator')}</td>
                  <td>{ht('packages.cicd.price', 'Price on request')}</td>
                  <td>{ht('packages.compare.cicd.duration', '3 to 4 weeks')}</td>
                  <td>{ht('packages.compare.cicd.for', 'Slow deploys, broken pipelines, manual releases')}</td>
                </tr>
                <tr>
                  <td>{ht('packages.cto.name', 'Fractional CTO')}</td>
                  <td>{ht('packages.cto.price', 'Price on request')}</td>
                  <td>{ht('packages.compare.cto.duration', 'Ongoing')}</td>
                  <td>{ht('packages.compare.cto.for', 'Early-stage startups, post-seed to Series A')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-label="AI implementation capabilities" className="band">
        <div className="wrap band-split">
          <div className="eyebrow" suppressHydrationWarning>
            {ht('packages.ai.eyebrow', 'AI & ML')}
          </div>
          <h2 suppressHydrationWarning>{ht('packages.ai.heading', 'We also ship AI into production')}</h2>
          <p suppressHydrationWarning>
            {ht(
              'packages.ai.body',
              'We also take AI into production for companies of any size, from RAG pipelines and LLM-powered features to embedding search and AI-assisted workflows. If you are building with AI and need engineering support, talk to us.'
            )}
          </p>
          <Link href="/contact" className="btn btn-lg" suppressHydrationWarning>
            {ht('packages.ai.cta', 'Discuss an AI project')}
          </Link>
        </div>
      </section>
    </>
  );
}

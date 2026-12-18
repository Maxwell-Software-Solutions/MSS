'use client';

import type { ReactElement } from 'react';
import Link from '@/app/components/IntentLink';
import { useHydratedTranslation } from '@/lib/useHydratedTranslation';
import { BOOKING_URL } from '@/lib/booking';
import { CheckIcon, ExternalIcon } from '@/app/components/ui/LineIcon';
import { FaqSection } from '@/app/components/ui/FaqSection';
import { InlineLinks, type InlinePart } from '@/app/components/ui/InlineLinks';

export default function CodeAuditPage(): ReactElement {
  const ht = useHydratedTranslation();

  // The turning points where an audit pays off (the same list as the code health audit article)
  const whenItems: InlinePart[][] = [
    [ht('codeAudit.when1', 'Before a funding round or an acquisition, when investors will examine your technology')],
    [ht('codeAudit.when2', 'When a new CTO or engineering lead takes over a system they did not build')],
    [ht('codeAudit.when3', 'When delivery has slowed for months and internal reviews have not found the cause')],
    [
      ht('codeAudit.when4.before', 'Before a rewrite, '),
      { text: ht('codeAudit.when4.link', 'a move to microservices'), href: '/blog/microservices-architecture' },
      ht('codeAudit.when4.after', ' or a change of platform'),
    ],
    [
      ht('codeAudit.when5.before', 'Before you '),
      { text: ht('codeAudit.when5.link', 'add AI features to an existing product'), href: '/services/ai-product-development' },
      ht('codeAudit.when5.after', ', to see what has to be fixed first'),
    ],
  ];

  const processSteps = [
    {
      title: ht('codeAudit.process.step1.title', 'Free 15-minute call'),
      body: ht(
        'codeAudit.process.step1.body',
        'You tell us about the system, the stack and what worries you. We tell you whether an audit is the right next step.'
      ),
    },
    {
      title: ht('codeAudit.process.step2.title', 'NDA and read-only access'),
      body: ht(
        'codeAudit.process.step2.body',
        'We sign a non-disclosure agreement first. Then you give us read-only access to the repository on GitHub, GitLab or Bitbucket. We change nothing in your code.'
      ),
    },
    {
      title: ht('codeAudit.process.step3.title', 'Analysis and review'),
      body: ht(
        'codeAudit.process.step3.body',
        'Tools measure what can be measured: static analysis, dependency and vulnerability scans, test coverage and build times. An engineer then reads the code and the architecture to find the causes behind the numbers.'
      ),
    },
    {
      title: ht('codeAudit.process.step4.title', 'Report and walkthrough'),
      body: ht(
        'codeAudit.process.step4.body',
        'Within 5 business days of getting access, you receive the written report and the prioritised roadmap. In a 1-hour call the following week, we take your team through the findings.'
      ),
    },
  ];

  const auditAreas = [
    {
      title: ht('codeAudit.area1.title', 'Architecture'),
      body: ht('codeAudit.area1.body', 'Coupling analysis, dependency mapping, modularity, API design and scalability readiness.'),
    },
    {
      title: ht('codeAudit.area2.title', 'Testing'),
      body: ht('codeAudit.area2.body', 'Coverage gaps, flaky tests, missing integration tests, and mutation testing opportunities.'),
    },
    {
      title: ht('codeAudit.area3.title', 'CI/CD'),
      body: ht('codeAudit.area3.body', 'Pipeline efficiency, build times, deployment safety, rollback readiness, and environment parity.'),
    },
    {
      title: ht('codeAudit.area4.title', 'Security'),
      body: ht(
        'codeAudit.area4.body',
        'Dependency vulnerabilities, authentication and access control, data exposure risks, and the risks listed in the OWASP Top 10.'
      ),
    },
    {
      title: ht('codeAudit.area5.title', 'Performance'),
      body: ht('codeAudit.area5.body', 'Slow queries, N+1 patterns, memory leaks, bundle size issues, and frontend rendering bottlenecks.'),
    },
    {
      title: ht('codeAudit.area6.title', 'Maintainability'),
      body: ht('codeAudit.area6.body', 'Code complexity hotspots, duplication, documentation gaps, and onboarding friction points.'),
    },
  ];

  const deliverables = [
    ht('codeAudit.deliverable1', 'Detailed written report with findings organised by severity and impact'),
    ht('codeAudit.deliverable2', 'Prioritised remediation roadmap with effort estimates'),
    ht('codeAudit.deliverable3', 'Architecture diagrams and dependency visualisations'),
    ht('codeAudit.deliverable4', '1-hour walkthrough call to discuss findings with your team'),
  ];

  const reviewParagraph: InlinePart[] = [
    ht(
      'codeAudit.vs.p2.before',
      'That is why an audit ends with a ranked plan rather than comments on single lines: what to fix first, how much effort it takes and what can safely wait. Our article '
    ),
    {
      text: ht('codeAudit.vs.p2.link', 'How to know when your codebase is slowing down your business'),
      href: '/blog/code-health-audit-business-impact',
    },
    ht('codeAudit.vs.p2.after', ' lists the warning signs to look for.'),
  ];

  const afterParagraph: InlinePart[] = [
    ht('codeAudit.next.p2.a', 'If you want help, we can fix the most urgent findings in a fixed-scope '),
    { text: ht('codeAudit.next.p2.link1', '2-week sprint'), href: '/start-a-sprint' },
    ht('codeAudit.next.p2.b', ', add '),
    { text: ht('codeAudit.next.p2.link2', 'senior engineers to your team'), href: '/services/hire-developer' },
    ht('codeAudit.next.p2.c', ' on a monthly retainer, or provide '),
    { text: ht('codeAudit.next.p2.link3', 'part-time technical leadership'), href: '/services/fractional-cto' },
    ht('codeAudit.next.p2.d', ' while you hire.'),
  ];

  const reading = [
    { text: ht('codeAudit.reading.link1', 'Refactoring legacy code: where to start'), href: '/blog/refactoring-legacy-code' },
    { text: ht('codeAudit.reading.link2', 'API design best practices for REST APIs'), href: '/blog/api-design-best-practices' },
    { text: ht('codeAudit.reading.link3', 'Modern CI/CD pipelines: automating delivery'), href: '/blog/ci-cd-pipelines' },
  ];

  const faqs = [
    {
      question: ht('codeAudit.faq.q1', 'How long does the audit take?'),
      answer: ht('codeAudit.faq.a1', 'We deliver the full report within 5 business days of receiving repository access. The 1-hour walkthrough call is scheduled within the following week.'),
    },
    {
      question: ht('codeAudit.faq.q2', 'What access do you need?'),
      answer: ht('codeAudit.faq.a2', 'Read-only access to your repository (GitHub, GitLab, or Bitbucket). We sign an NDA before any code is shared. All data is encrypted and deleted after delivery.'),
    },
    {
      question: ht('codeAudit.faq.q5', 'Do you change our code during the audit?'),
      answer: ht(
        'codeAudit.faq.a5',
        'No. We work with read-only access and change nothing. Fixes come afterwards, made by your team or, if you ask us, by us.'
      ),
    },
    {
      question: ht('codeAudit.faq.q3', 'What happens after the audit?'),
      answer: ht('codeAudit.faq.a3', 'You own the report and roadmap completely. It is written to prioritise your next quarter of engineering work. If you want help implementing the recommendations, we can discuss a Sprint-in-a-Box or Retainer engagement.'),
    },
    {
      question: ht('codeAudit.faq.q6', 'Is an audit useful before a funding round?'),
      answer: ht(
        'codeAudit.faq.a6',
        "It can be. It shows the technical risks before an investor's due diligence does, while there is still time to fix or explain them, and its architecture diagrams help you answer the technical questions."
      ),
    },
    {
      question: ht('codeAudit.faq.q4', 'What tech stacks do you cover?'),
      answer: ht('codeAudit.faq.a4', 'Node.js, TypeScript, Python, Go, Java, .NET, React, Vue, Next.js, and most SQL/NoSQL databases. If your stack is not listed, mention it in the call and we will confirm coverage.'),
    },
  ];

  return (
    <>
      <header className="wrap page-head">
        <div className="eyebrow" suppressHydrationWarning>
          {ht('codeAudit.eyebrow', 'Code Audit Service')}
        </div>
        <h1 suppressHydrationWarning>{ht('codeAudit.headline', 'Code audit: find out what is slowing your team down')}</h1>
        <p className="lead" suppressHydrationWarning>
          {ht(
            'codeAudit.subheadline',
            'An independent, structured review of your codebase that surfaces the root causes of slow delivery, fragile deployments, and mounting technical debt.'
          )}
        </p>

        <div className="page-actions">
          <Link
            href={BOOKING_URL}
            className="btn btn-accent btn-lg"
            target="_blank"
            rel="noopener noreferrer"
            suppressHydrationWarning
          >
            {ht('codeAudit.cta.primary', 'Book free 15-min architecture review')}
            <ExternalIcon />
          </Link>
          <Link href="/services/packages" className="btn btn-lg" suppressHydrationWarning>
            {ht('codeAudit.cta.compare', 'Compare all packages')}
          </Link>
        </div>

        <div className="assurances">
          {[
            ht('codeAudit.trust.price', 'One-time fee'),
            ht('codeAudit.trust.time', 'Report in 5 business days'),
            ht('codeAudit.trust.free', 'Free 15-min architecture review'),
          ].map((item, i) => (
            <span key={i} suppressHydrationWarning>
              <CheckIcon />
              {item}
            </span>
          ))}
        </div>
      </header>

      <section aria-labelledby="when-heading" className="section">
        <div className="wrap split">
          <div>
            <h2 id="when-heading" suppressHydrationWarning>
              {ht('codeAudit.when.heading', 'When a code audit pays off')}
            </h2>
            <p className="lead" suppressHydrationWarning>
              {ht(
                'codeAudit.when.lead',
                'An audit is most useful at a turning point, when a decision depends on the real state of the code.'
              )}
            </p>
          </div>
          <div>
            <ul className="checks rows" suppressHydrationWarning>
              {whenItems.map((parts, i) => (
                <li key={i}>
                  <CheckIcon />
                  <span>
                    <InlineLinks parts={parts} />
                  </span>
                </li>
              ))}
            </ul>
            <p className="measure mt-4 text-secondary" suppressHydrationWarning>
              <InlineLinks
                parts={[
                  ht('codeAudit.when.quiz.before', 'Not sure yet? The free '),
                  { text: ht('codeAudit.when.quiz.link', 'Code Health Score quiz'), href: '/code-health-score' },
                  ht('codeAudit.when.quiz.after', ' gives a first reading in about two minutes.'),
                ]}
              />
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="areas-heading" className="section">
        <div className="wrap">
          <h2 id="areas-heading" className="section-head" suppressHydrationWarning>
            {ht('codeAudit.areas.heading', 'Six areas we examine')}
          </h2>
          <div className="steps steps-3" suppressHydrationWarning>
            {auditAreas.map((area, i) => (
              <div key={i} className="step">
                <div className="step-index">{String(i + 1).padStart(2, '0')}</div>
                <div>
                  <h3>{area.title}</h3>
                  <p>{area.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="process-heading" className="section section-tone">
        <div className="wrap">
          <h2 id="process-heading" className="section-head" suppressHydrationWarning>
            {ht('codeAudit.process.heading', 'How the audit works')}
          </h2>
          <ol className="steps steps-4" suppressHydrationWarning>
            {processSteps.map((step, i) => (
              <li key={i} className="step">
                <div className="step-index" aria-hidden="true">
                  <span>{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="deliverables-heading" className="section">
        <div className="wrap split">
          <h2 id="deliverables-heading" suppressHydrationWarning>
            {ht('codeAudit.deliverables.heading', 'What you get')}
          </h2>
          <ul className="checks rows" suppressHydrationWarning>
            {deliverables.map((item, i) => (
              <li key={i}>
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="review-heading" className="section">
        <div className="wrap split">
          <h2 id="review-heading" suppressHydrationWarning>
            {ht('codeAudit.vs.heading', 'Code audit or code review?')}
          </h2>
          <div>
            <p className="lead" suppressHydrationWarning>
              {ht(
                'codeAudit.vs.p1',
                'A code review checks one change before it is merged. A code audit looks at the whole system at once: how it is built, tested, deployed and secured, where a change ripples into unrelated parts, and where the risk sits.'
              )}
            </p>
            <p className="measure mt-4 text-secondary" suppressHydrationWarning>
              <InlineLinks parts={reviewParagraph} />
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing-heading" className="section section-tone">
        <div className="wrap split">
          <h2 id="pricing-heading" suppressHydrationWarning>
            {ht('codeAudit.pricing.title', 'A one-time investment')}
          </h2>
          <div>
            <p className="lead" suppressHydrationWarning>
              {ht(
                'codeAudit.pricing.body',
                'Includes the full six-area review, written report with prioritised remediation roadmap, and a 1-hour walkthrough call. No recurring costs, no hidden fees.'
              )}
            </p>
            <p className="measure mt-4 font-medium text-accent" suppressHydrationWarning>
              {ht('codeAudit.pricing.free', 'Not sure yet? Book a free 15-minute architecture review to see if an audit is the right fit.')}
            </p>
            <div className="page-actions">
              <Link
                href={BOOKING_URL}
                className="btn btn-accent"
                target="_blank"
                rel="noopener noreferrer"
                suppressHydrationWarning
              >
                {ht('codeAudit.pricing.cta', 'Book free 15-min architecture review')}
                <ExternalIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="next-heading" className="section">
        <div className="wrap split">
          <h2 id="next-heading" suppressHydrationWarning>
            {ht('codeAudit.next.heading', 'After the audit')}
          </h2>
          <div>
            <p className="lead" suppressHydrationWarning>
              {ht('codeAudit.next.p1', 'The report and the roadmap are yours, written so that your own team can act on them.')}
            </p>
            <p className="measure mt-4 text-secondary" suppressHydrationWarning>
              <InlineLinks parts={afterParagraph} />
            </p>
            <h3 className="mt-8" suppressHydrationWarning>
              {ht('codeAudit.reading.heading', 'Further reading')}
            </h3>
            <ul className="checks mt-4" suppressHydrationWarning>
              {reading.map((link) => (
                <li key={link.href}>
                  <CheckIcon />
                  <span>
                    <Link href={link.href} className="link">
                      {link.text}
                    </Link>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FaqSection title={ht('codeAudit.faq.heading', 'Frequently asked questions')} items={faqs} schema />

      <section className="band">
        <div className="wrap band-split">
          <h2 suppressHydrationWarning>{ht('codeAudit.bottomcta.title', 'Stop guessing. Start with data.')}</h2>
          <p suppressHydrationWarning>
            {ht(
              'codeAudit.bottomcta.body',
              'A code audit gives you an objective, prioritised view of what is actually slowing your team down, and exactly what to fix first.'
            )}
          </p>
          <Link
            href={BOOKING_URL}
            className="btn btn-accent btn-lg"
            target="_blank"
            rel="noopener noreferrer"
            suppressHydrationWarning
          >
            {ht('codeAudit.bottomcta.cta', 'Book free 15-min architecture review')}
            <ExternalIcon />
          </Link>
        </div>
      </section>
    </>
  );
}

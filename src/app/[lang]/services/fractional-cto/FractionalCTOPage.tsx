'use client';

import type { ReactElement } from 'react';
import Link from '@/app/components/IntentLink';
import { useHydratedTranslation } from '@/lib/useHydratedTranslation';
import { BOOKING_URL } from '@/lib/booking';
import { CheckIcon, ExternalIcon } from '@/app/components/ui/LineIcon';
import { FaqSection } from '@/app/components/ui/FaqSection';
import { InlineLinks, type InlinePart } from '@/app/components/ui/InlineLinks';

export default function FractionalCTOPage(): ReactElement {
  const ht = useHydratedTranslation();

  const responsibilities = [
    {
      title: ht('fractionalCTO.resp1.title', 'Architecture decisions'),
      body: ht('fractionalCTO.resp1.body', 'Evaluate trade-offs, choose the right stack, and design systems that scale with your business.'),
    },
    {
      title: ht('fractionalCTO.resp2.title', 'Team hiring and mentoring'),
      body: ht('fractionalCTO.resp2.body', 'Define engineering roles, run technical interviews, and build a culture of quality and ownership.'),
    },
    {
      title: ht('fractionalCTO.resp3.title', 'Vendor and tooling selection'),
      body: ht('fractionalCTO.resp3.body', 'Cut through vendor noise. Pick the right infrastructure, APIs, and services without over-engineering.'),
    },
    {
      title: ht('fractionalCTO.resp4.title', 'Technical strategy'),
      body: ht('fractionalCTO.resp4.body', 'Align technology decisions with business goals. Build roadmaps that balance speed with sustainability.'),
    },
    {
      title: ht('fractionalCTO.resp5.title', 'Investor tech due diligence'),
      body: ht('fractionalCTO.resp5.body', 'Prepare your tech stack and documentation for investor scrutiny. Present architecture and risk clearly.'),
    },
  ];

  const scenarios = [
    ht('fractionalCTO.scenario1', 'Between CTOs: you need strategic continuity while searching for a full-time hire'),
    ht('fractionalCTO.scenario2', 'Pre-CTO hire: you need someone to define the role, set technical direction, and help you hire well'),
    ht('fractionalCTO.scenario3', 'Scaling past MVP: your product works but the architecture will not survive 10x growth'),
    ht('fractionalCTO.scenario4', 'Preparing for a fundraise: investors will ask hard technical questions and you need clear answers'),
  ];

  const comparison = [
    {
      label: ht('fractionalCTO.compare.commitment', 'Commitment'),
      fullTime: ht('fractionalCTO.compare.commitment.full', 'Full-time, long-term'),
      fractional: ht('fractionalCTO.compare.commitment.frac', 'Month-to-month, flexible'),
    },
    {
      label: ht('fractionalCTO.compare.breadth', 'Expertise breadth'),
      fullTime: ht('fractionalCTO.compare.breadth.full', 'Deep in one domain'),
      fractional: ht('fractionalCTO.compare.breadth.frac', 'Cross-industry experience'),
    },
    {
      label: ht('fractionalCTO.compare.ramp', 'Ramp-up time'),
      fullTime: ht('fractionalCTO.compare.ramp.full', '2 to 3 months'),
      fractional: ht('fractionalCTO.compare.ramp.frac', '1 to 2 weeks'),
    },
  ];

  const processSteps = [
    {
      title: ht('fractionalCTO.process.step1.title', 'Discovery call'),
      body: ht(
        'fractionalCTO.process.step1.body',
        'We talk about your product, your team and the decisions ahead, and agree whether a fractional engagement fits.'
      ),
    },
    {
      title: ht('fractionalCTO.process.step2.title', 'Getting up to speed'),
      body: ht(
        'fractionalCTO.process.step2.body',
        'We sign a non-disclosure agreement first. In the first one to two weeks, we then review the architecture, the code, the delivery process and the roadmap, and agree the priorities with you.'
      ),
    },
    {
      title: ht('fractionalCTO.process.step3.title', 'Every week'),
      body: ht(
        'fractionalCTO.process.step3.body',
        'A strategy session, async answers on Slack or e-mail, and help with architecture decisions as they come up.'
      ),
    },
    {
      title: ht('fractionalCTO.process.step4.title', 'Every month'),
      body: ht(
        'fractionalCTO.process.step4.body',
        'A strategic review of progress against the roadmap. The engagement runs month to month, so you can change or stop it at any time.'
      ),
    },
  ];

  // Where the other kinds of help fit: the lighter advisory, hands-on engineers, a one-off audit and AI strategy
  const chooseParagraph: InlinePart[] = [
    ht('fractionalCTO.choose.p2.a', 'If you mainly need a second opinion on decisions you make yourself, '),
    { text: ht('fractionalCTO.choose.p2.link1', 'CTO-in-a-Box'), href: '/advisory' },
    ht(
      'fractionalCTO.choose.p2.b',
      ' gives async advice on a monthly subscription. If the direction is clear and you need hands-on capacity, '
    ),
    { text: ht('fractionalCTO.choose.p2.link2', 'hire a senior developer'), href: '/services/hire-developer' },
    ht('fractionalCTO.choose.p2.c', '. If you first need an objective picture of the codebase, start with a '),
    { text: ht('fractionalCTO.choose.p2.link3', 'code audit'), href: '/services/code-audit' },
    ht('fractionalCTO.choose.p2.d', '.'),
  ];

  const aiParagraph: InlinePart[] = [
    ht('fractionalCTO.choose.p3.a', 'If your question is where AI fits in your product, see '),
    { text: ht('fractionalCTO.choose.p3.link', 'AI adoption and strategy'), href: '/services/ai-strategy' },
    ht('fractionalCTO.choose.p3.b', '.'),
  ];

  const reading = [
    {
      text: ht('fractionalCTO.reading.link1', 'How to know when your codebase is slowing down your business'),
      href: '/blog/code-health-audit-business-impact',
    },
    {
      text: ht('fractionalCTO.reading.link2', 'Microservices architecture: when to use it and how to succeed'),
      href: '/blog/microservices-architecture',
    },
    {
      text: ht('fractionalCTO.reading.link3', 'AI in software development: using AI coding assistants responsibly'),
      href: '/blog/ai-in-software-development',
    },
  ];

  const faqs = [
    {
      question: ht('fractionalCTO.faq.q1', 'How many hours per week do I get?'),
      answer: ht('fractionalCTO.faq.a1', 'The base engagement includes 4 hours per week of dedicated availability, enough for a weekly strategy session, async Slack access, and ad-hoc architectural decisions. Higher-intensity engagements are available.'),
    },
    {
      question: ht('fractionalCTO.faq.q2', 'Can you work alongside our existing CTO?'),
      answer: ht('fractionalCTO.faq.a2', 'Yes. We can work as a technical advisor or sounding board for your existing leadership. We adapt to the role that adds the most value.'),
    },
    {
      question: ht('fractionalCTO.faq.q3', 'What if we decide to hire a full-time CTO?'),
      answer: ht('fractionalCTO.faq.a3', 'We help you define the role, write the job spec, evaluate candidates, and ensure a smooth handover. A clean transition is part of the service.'),
    },
    {
      question: ht('fractionalCTO.faq.q4', 'Can you prepare us for investor technical due diligence?'),
      answer: ht(
        'fractionalCTO.faq.a4',
        'Yes. We help you prepare the architecture overview, the documentation and the answers investors ask for, and point out the risks to fix or explain before the review starts.'
      ),
    },
    {
      question: ht('fractionalCTO.faq.q5', 'Do you work remotely?'),
      answer: ht(
        'fractionalCTO.faq.a5',
        'Yes. We are in Vilnius, Lithuania, and work remotely with companies across Lithuania and the EU, in English or Lithuanian. Calls are online.'
      ),
    },
  ];

  return (
    <>
      <header className="wrap page-head">
        <div className="eyebrow" suppressHydrationWarning>
          {ht('fractionalCTO.eyebrow', 'Fractional CTO')}
        </div>
        <h1 suppressHydrationWarning>
          {ht('fractionalCTO.headline', 'Fractional CTO: technical leadership without a full-time hire')}
        </h1>
        <p className="lead" suppressHydrationWarning>
          {ht(
            'fractionalCTO.subheadline',
            'Senior technical leadership on a flexible, part-time basis. Get architecture decisions, team guidance, and investor-ready strategy, without a full-time C-suite cost.'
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
            {ht('fractionalCTO.cta.primary', 'Book a discovery call')}
            <ExternalIcon />
          </Link>
          <Link href="/services/packages" className="btn btn-lg" suppressHydrationWarning>
            {ht('fractionalCTO.cta.compare', 'Compare all packages')}
          </Link>
        </div>

        <div className="assurances">
          {[
            ht('fractionalCTO.trust.price', 'Monthly retainer'),
            ht('fractionalCTO.trust.flex', 'Month-to-month, cancel any time'),
            ht('fractionalCTO.trust.exp', 'Cross-industry experience'),
          ].map((item, i) => (
            <span key={i} suppressHydrationWarning>
              <CheckIcon />
              {item}
            </span>
          ))}
        </div>
      </header>

      <section aria-labelledby="responsibilities-heading" className="section">
        <div className="wrap">
          <h2 id="responsibilities-heading" className="section-head" suppressHydrationWarning>
            {ht('fractionalCTO.resp.heading', 'What a Fractional CTO does')}
          </h2>
          <div className="steps steps-3" suppressHydrationWarning>
            {responsibilities.map((item, i) => (
              <div key={i} className="step">
                <div className="step-index">{String(i + 1).padStart(2, '0')}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="scenarios-heading" className="section">
        <div className="wrap split">
          <h2 id="scenarios-heading" suppressHydrationWarning>
            {ht('fractionalCTO.scenarios.heading', 'When you need a Fractional CTO')}
          </h2>
          <ul className="checks rows">
            {scenarios.map((item, i) => (
              <li key={i}>
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="process-heading" className="section">
        <div className="wrap">
          <h2 id="process-heading" className="section-head" suppressHydrationWarning>
            {ht('fractionalCTO.process.heading', 'How an engagement works')}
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

      <section aria-labelledby="compare-heading" className="section section-tone">
        <div className="wrap">
          <h2 id="compare-heading" className="section-head" suppressHydrationWarning>
            {ht('fractionalCTO.compare.heading', 'Fractional CTO vs full-time CTO')}
          </h2>
          <div className="table-scroll" tabIndex={0}>
            <table className="table" role="table" aria-label="Fractional CTO vs full-time CTO comparison">
              <thead>
                <tr>
                  <th scope="col"></th>
                  <th scope="col">{ht('fractionalCTO.compare.col.full', 'Full-time CTO')}</th>
                  <th scope="col" className="is-featured">{ht('fractionalCTO.compare.col.frac', 'Fractional CTO')}</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr key={i}>
                    <td>{row.label}</td>
                    <td>{row.fullTime}</td>
                    <td>{row.fractional}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="choose-heading" className="section">
        <div className="wrap split">
          <h2 id="choose-heading" suppressHydrationWarning>
            {ht('fractionalCTO.choose.heading', 'Which kind of help do you need?')}
          </h2>
          <div>
            <p className="lead" suppressHydrationWarning>
              {ht(
                'fractionalCTO.choose.p1',
                'A fractional CTO takes ownership of technical direction for a few hours every week: strategy, architecture, hiring and vendor choices.'
              )}
            </p>
            <p className="measure mt-4 text-secondary" suppressHydrationWarning>
              <InlineLinks parts={chooseParagraph} />
            </p>
            <p className="measure mt-4 text-secondary" suppressHydrationWarning>
              <InlineLinks parts={aiParagraph} />
            </p>
            <h3 className="mt-8" suppressHydrationWarning>
              {ht('fractionalCTO.reading.heading', 'Further reading')}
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

      <div className="section">
        <div className="wrap">
          <div className="callout band-split">
            <p className="eyebrow" suppressHydrationWarning>
              {ht('fractionalCTO.midcta.eyebrow', 'Monthly retainer')}
            </p>
            <h2 suppressHydrationWarning>{ht('fractionalCTO.midcta.title', 'Book a discovery call')}</h2>
            <p suppressHydrationWarning>
              {ht(
                'fractionalCTO.midcta.body',
                'We will discuss your current challenges, technical goals, and whether a fractional engagement is the right fit. No obligation.'
              )}
            </p>
            <Link
              href={BOOKING_URL}
              className="btn btn-accent"
              target="_blank"
              rel="noopener noreferrer"
              suppressHydrationWarning
            >
              {ht('fractionalCTO.midcta.cta', 'Book a discovery call')}
            </Link>
          </div>
        </div>
      </div>

      <FaqSection title={ht('fractionalCTO.faq.heading', 'Frequently asked questions')} items={faqs} schema />

      <section className="band">
        <div className="wrap band-split">
          <h2 suppressHydrationWarning>{ht('fractionalCTO.bottomcta.title', 'Technical leadership on your terms.')}</h2>
          <p suppressHydrationWarning>
            {ht(
              'fractionalCTO.bottomcta.body',
              'Month-to-month. No long-term contract. Senior leadership from day one.'
            )}
          </p>
          <Link
            href={BOOKING_URL}
            className="btn btn-accent btn-lg"
            target="_blank"
            rel="noopener noreferrer"
            suppressHydrationWarning
          >
            {ht('fractionalCTO.bottomcta.cta', 'Book a discovery call')}
            <ExternalIcon />
          </Link>
        </div>
      </section>
    </>
  );
}

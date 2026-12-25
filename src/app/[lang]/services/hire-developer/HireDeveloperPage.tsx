'use client';

import type { ReactElement } from 'react';
import Link from '@/app/components/IntentLink';
import { useHydratedTranslation } from '@/lib/useHydratedTranslation';
import { BOOKING_URL } from '@/lib/booking';
import { CheckIcon, ExternalIcon } from '@/app/components/ui/LineIcon';
import { FaqSection } from '@/app/components/ui/FaqSection';
import { InlineLinks, type InlinePart } from '@/app/components/ui/InlineLinks';

export default function HireDeveloperPage(): ReactElement {
  const ht = useHydratedTranslation();

  const reasons = [
    {
      title: ht('hireDev.reason1.title', 'Start in weeks, not months'),
      body: ht('hireDev.reason1.body', 'Skip the long hiring process for a senior role. Our engineers can start within 1 to 2 weeks of signing.'),
    },
    {
      title: ht('hireDev.reason2.title', 'Senior-level from day one'),
      body: ht('hireDev.reason2.body', 'No juniors. Every engineer has years of production experience and a track record of shipping.'),
    },
    {
      title: ht('hireDev.reason3.title', 'No recruitment fees'),
      body: ht('hireDev.reason3.body', 'Hiring agencies charge a share of the annual salary. With us, you pay for engineering output, not a finder\'s fee.'),
    },
    {
      title: ht('hireDev.reason4.title', 'Flexible commitment'),
      body: ht('hireDev.reason4.body', 'Scale up or down month-to-month. No long-term lock-in. Pause or stop when the project is done.'),
    },
  ];

  // What the engineers do day to day (the Engineering Partner Retainer's work), with the article or page behind each
  const work: InlinePart[][] = [
    [ht('hireDev.work1', 'Build features and new products in React, Next.js and Node.js')],
    [ht('hireDev.work2', 'Review code and guide architecture decisions')],
    [
      ht('hireDev.work3.before', 'Improve '),
      { text: ht('hireDev.work3.link', 'CI/CD pipelines'), href: '/blog/ci-cd-pipelines' },
      ht('hireDev.work3.after', ' so that releases are fast and safe'),
    ],
    [
      ht('hireDev.work4.before', 'Set up a testing strategy and write the tests, with '),
      { text: ht('hireDev.work4.link', 'test-driven development'), href: '/blog/test-driven-development' },
      ht('hireDev.work4.after', ' where it fits'),
    ],
    [
      ht('hireDev.work5.before', 'Build '),
      { text: ht('hireDev.work5.link', 'AI features'), href: '/services/ai-product-development' },
      ht('hireDev.work5.after', ' into your web application, with the same tests and code review as any other code'),
    ],
  ];

  const techStack = [
    'React', 'Next.js', 'Node.js', 'TypeScript', 'AWS', 'Docker', 'CI/CD', 'PostgreSQL',
  ];

  const processSteps = [
    {
      title: ht('hireDev.process.step1.title', 'Discovery call'),
      body: ht(
        'hireDev.process.step1.body',
        'We learn about your product, your stack and the work ahead, and tell you honestly whether we are a good fit.'
      ),
    },
    {
      title: ht('hireDev.process.step2.title', 'Written proposal'),
      body: ht(
        'hireDev.process.step2.body',
        'You get the scope, the engagement model and the price in writing before any work starts.'
      ),
    },
    {
      title: ht('hireDev.process.step3.title', 'NDA and onboarding'),
      body: ht(
        'hireDev.process.step3.body',
        'We sign a non-disclosure agreement, get access to your repository and tools, and agree how we report progress.'
      ),
    },
    {
      title: ht('hireDev.process.step4.title', 'Work in your team'),
      body: ht(
        'hireDev.process.step4.body',
        'The engineer works in your repository, your task tracker and your chat on Slack or Teams, and can start within 1 to 2 weeks of signing.'
      ),
    },
  ];

  const engagements = [
    {
      name: ht('hireDev.engagement1.name', 'Sprint-in-a-Box'),
      price: ht('hireDev.engagement1.price', 'Price on request'),
      period: ht('hireDev.engagement1.period', 'fixed price'),
      description: ht('hireDev.engagement1.desc', 'A focused 2-week delivery sprint. Ideal for MVPs, proof-of-concepts, or shipping a specific feature fast.'),
      href: '/start-a-sprint',
      cta: ht('hireDev.engagement1.cta', 'Learn more about Sprint-in-a-Box'),
    },
    {
      name: ht('hireDev.engagement2.name', 'Engineering Partner Retainer'),
      price: ht('hireDev.engagement2.price', 'Price on request'),
      period: ht('hireDev.engagement2.period', 'per month'),
      description: ht('hireDev.engagement2.desc', 'A dedicated senior engineer, 3-5 days per week. Ongoing delivery, code review, architecture guidance, and async access.'),
      href: '/services/packages#engineering-partner-retainer',
      cta: ht('hireDev.engagement2.cta', 'Learn more about the Engineering Partner Retainer'),
    },
  ];

  const faqs = [
    {
      question: ht('hireDev.faq.q1', 'How is this different from a recruitment agency?'),
      answer: ht(
        'hireDev.faq.a1',
        'An agency finds a candidate you then employ, and charges a fee for the hire. With us you do not employ anyone: our engineer works on your project under the agreed engagement, and you pay for the work, not for a placement.'
      ),
    },
    {
      question: ht('hireDev.faq.q2', 'How many days a week does the engineer work for us?'),
      answer: ht(
        'hireDev.faq.a2',
        'On the Engineering Partner Retainer, a dedicated senior engineer works 3 to 5 days a week, as agreed in the proposal. A Sprint-in-a-Box is 10 working days of focused delivery.'
      ),
    },
    {
      question: ht('hireDev.faq.q3', 'Can we start small?'),
      answer: ht(
        'hireDev.faq.a3',
        'Yes. A fixed-scope 2-week sprint is a good way to see how we work before you commit to a monthly retainer.'
      ),
    },
    {
      question: ht('hireDev.faq.q4', 'Where is your team based?'),
      answer: ht(
        'hireDev.faq.a4',
        'We are a company in Vilnius, Lithuania, and work remotely with teams across the EU, in English or Lithuanian.'
      ),
    },
    {
      question: ht('hireDev.faq.q5', 'Do you sign an NDA?'),
      answer: ht(
        'hireDev.faq.a5',
        'Yes. We sign a non-disclosure agreement before we receive code or data. Where we handle personal data for you, we act as your processor under a data processing agreement (GDPR Article 28).'
      ),
    },
  ];

  return (
    <>
      <header className="wrap page-head">
        <div className="eyebrow" suppressHydrationWarning>
          {ht('hireDev.eyebrow', 'Hire a Developer')}
        </div>
        <h1 suppressHydrationWarning>{ht('hireDev.headline', 'Hire senior React and Node.js developers for your team')}</h1>
        <p className="lead" suppressHydrationWarning>
          {ht(
            'hireDev.subheadline',
            'Add senior engineers from Lithuania to your team for a 2-week sprint or month by month. They can start within 1 to 2 weeks of signing, with no recruitment fees.'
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
            {ht('hireDev.cta.primary', 'Book a discovery call')}
            <ExternalIcon />
          </Link>
          <Link href="/services/packages" className="btn btn-lg" suppressHydrationWarning>
            {ht('hireDev.cta.compare', 'Compare all packages')}
          </Link>
        </div>

        <div className="assurances">
          {[
            ht('hireDev.trust.start', 'Start in 1-2 weeks'),
            ht('hireDev.trust.senior', 'Senior engineers only'),
            ht('hireDev.trust.flex', 'No long-term contract'),
          ].map((item, i) => (
            <span key={i} suppressHydrationWarning>
              <CheckIcon />
              {item}
            </span>
          ))}
        </div>
      </header>

      <section aria-labelledby="reasons-heading" className="section">
        <div className="wrap">
          <h2 id="reasons-heading" className="section-head" suppressHydrationWarning>
            {ht('hireDev.reasons.heading', 'Why outsource to Maxwell')}
          </h2>
          <div className="columns columns-2" suppressHydrationWarning>
            {reasons.map((item, i) => (
              <div key={i} className="item">
                <h3>{item.title}</h3>
                <p className="measure">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="work-heading" className="section">
        <div className="wrap split">
          <h2 id="work-heading" suppressHydrationWarning>
            {ht('hireDev.work.heading', 'What our engineers do')}
          </h2>
          <ul className="checks rows" suppressHydrationWarning>
            {work.map((parts, i) => (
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

      <section aria-labelledby="stack-heading" className="section section-tone">
        <div className="wrap split">
          <div>
            <h2 id="stack-heading" suppressHydrationWarning>
              {ht('hireDev.stack.heading', 'Tech stack')}
            </h2>
            <p className="lead" suppressHydrationWarning>
              {ht('hireDev.stack.body', 'Our engineers specialise in the modern web stack. If your project uses these technologies, we can hit the ground running.')}
            </p>
          </div>
          <div className="tag-list" suppressHydrationWarning>
            {techStack.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="process-heading" className="section">
        <div className="wrap">
          <h2 id="process-heading" className="section-head" suppressHydrationWarning>
            {ht('hireDev.process.heading', 'How it works')}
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

      <section aria-labelledby="engagements-heading" className="section">
        <div className="wrap">
          <h2 id="engagements-heading" className="section-head" suppressHydrationWarning>
            {ht('hireDev.engagements.heading', 'Engagement models')}
          </h2>
          <div className="tiers tiers-2" suppressHydrationWarning>
            {engagements.map((eng) => (
              <div key={eng.name} className="tier">
                <div className="tier-name">
                  <h3>{eng.name}</h3>
                </div>
                <div className="price">{eng.price}</div>
                {eng.period && <div className="price-period">{eng.period}</div>}
                <p className="tier-for measure mb-6 flex-1 text-base">{eng.description}</p>
                <Link href={eng.href} className="btn" suppressHydrationWarning>
                  {eng.cta}
                </Link>
              </div>
            ))}
          </div>
          <p className="block-gap measure text-secondary" suppressHydrationWarning>
            <InlineLinks
              parts={[
                ht('hireDev.leadership.before', 'Need technical leadership rather than engineering hours? See '),
                { text: ht('hireDev.leadership.link', 'fractional CTO'), href: '/services/fractional-cto' },
                ht('hireDev.leadership.after', '.'),
              ]}
            />
          </p>
        </div>
      </section>

      <FaqSection title={ht('hireDev.faq.heading', 'Frequently asked questions')} items={faqs} tone schema />

      <section className="band">
        <div className="wrap band-split">
          <h2 suppressHydrationWarning>{ht('hireDev.bottomcta.title', 'Ship faster with senior engineers.')}</h2>
          <p suppressHydrationWarning>
            {ht(
              'hireDev.bottomcta.body',
              'No recruitment fees. No long hiring process. Production-ready code from senior engineers who have shipped before.'
            )}
          </p>
          <Link
            href={BOOKING_URL}
            className="btn btn-accent btn-lg"
            target="_blank"
            rel="noopener noreferrer"
            suppressHydrationWarning
          >
            {ht('hireDev.bottomcta.cta', 'Book a discovery call')}
            <ExternalIcon />
          </Link>
        </div>
      </section>
    </>
  );
}

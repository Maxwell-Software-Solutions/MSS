'use client';

import { useState, type ReactElement } from 'react';
import Link from '@/app/components/IntentLink';
import { useHydratedTranslation } from '@/lib/useHydratedTranslation';
import { BOOKING_URL } from '@/lib/booking';
import { CheckIcon } from '@/app/components/ui/LineIcon';
import { InlineLinks } from '@/app/components/ui/InlineLinks';

interface Question {
  key: string;
  fallback: string;
  options: { label: string; fallback: string; score: number }[];
}

function getQuestions(ht: (key: string, fallback: string) => string): Question[] {
  return [
    {
      key: 'codeHealth.q1',
      fallback: 'What is your test coverage level?',
      options: [
        { label: ht('codeHealth.q1.o1', 'No tests'), fallback: 'No tests', score: 0 },
        { label: ht('codeHealth.q1.o2', 'Under 20%'), fallback: 'Under 20%', score: 1 },
        { label: ht('codeHealth.q1.o3', '20 to 60%'), fallback: '20 to 60%', score: 2 },
        { label: ht('codeHealth.q1.o4', '60 to 80%'), fallback: '60 to 80%', score: 3 },
        { label: ht('codeHealth.q1.o5', 'Above 80%'), fallback: 'Above 80%', score: 4 },
      ],
    },
    {
      key: 'codeHealth.q2',
      fallback: 'How often do you deploy to production?',
      options: [
        { label: ht('codeHealth.q2.o1', 'Manual / ad-hoc'), fallback: 'Manual / ad-hoc', score: 0 },
        { label: ht('codeHealth.q2.o2', 'Monthly'), fallback: 'Monthly', score: 1 },
        { label: ht('codeHealth.q2.o3', 'Weekly'), fallback: 'Weekly', score: 2 },
        { label: ht('codeHealth.q2.o4', 'Daily'), fallback: 'Daily', score: 3 },
        { label: ht('codeHealth.q2.o5', 'Multiple times a day'), fallback: 'Multiple times a day', score: 4 },
      ],
    },
    {
      key: 'codeHealth.q3',
      fallback: 'What is your average PR review time?',
      options: [
        { label: ht('codeHealth.q3.o1', 'Days or more'), fallback: 'Days or more', score: 0 },
        { label: ht('codeHealth.q3.o2', 'About 1 day'), fallback: 'About 1 day', score: 1 },
        { label: ht('codeHealth.q3.o3', 'A few hours'), fallback: 'A few hours', score: 2 },
        { label: ht('codeHealth.q3.o4', 'Under an hour'), fallback: 'Under an hour', score: 3 },
        { label: ht('codeHealth.q3.o5', 'Minutes'), fallback: 'Minutes', score: 4 },
      ],
    },
    {
      key: 'codeHealth.q4',
      fallback: 'How often do you update dependencies?',
      options: [
        { label: ht('codeHealth.q4.o1', 'Never'), fallback: 'Never', score: 0 },
        { label: ht('codeHealth.q4.o2', 'Yearly or less'), fallback: 'Yearly or less', score: 1 },
        { label: ht('codeHealth.q4.o3', 'Quarterly'), fallback: 'Quarterly', score: 2 },
        { label: ht('codeHealth.q4.o4', 'Monthly'), fallback: 'Monthly', score: 3 },
        { label: ht('codeHealth.q4.o5', 'Automated / continuous'), fallback: 'Automated / continuous', score: 4 },
      ],
    },
    {
      key: 'codeHealth.q5',
      fallback: 'How many production incidents per month?',
      options: [
        { label: ht('codeHealth.q5.o1', 'More than 5'), fallback: 'More than 5', score: 0 },
        { label: ht('codeHealth.q5.o2', '3 to 5'), fallback: '3 to 5', score: 1 },
        { label: ht('codeHealth.q5.o3', '1 to 2'), fallback: '1 to 2', score: 2 },
        { label: ht('codeHealth.q5.o4', 'Less than 1'), fallback: 'Less than 1', score: 3 },
        { label: ht('codeHealth.q5.o5', 'Near zero'), fallback: 'Near zero', score: 4 },
      ],
    },
    {
      key: 'codeHealth.q6',
      fallback: 'How long does it take to onboard a new developer?',
      options: [
        { label: ht('codeHealth.q6.o1', 'Months'), fallback: 'Months', score: 0 },
        { label: ht('codeHealth.q6.o2', 'Several weeks'), fallback: 'Several weeks', score: 1 },
        { label: ht('codeHealth.q6.o3', 'About a week'), fallback: 'About a week', score: 2 },
        { label: ht('codeHealth.q6.o4', 'A few days'), fallback: 'A few days', score: 3 },
        { label: ht('codeHealth.q6.o5', '1 day or less'), fallback: '1 day or less', score: 4 },
      ],
    },
    {
      key: 'codeHealth.q7',
      fallback: 'How many people understand the auth system?',
      options: [
        { label: ht('codeHealth.q7.o1', '1 person (bus factor)'), fallback: '1 person (bus factor)', score: 0 },
        { label: ht('codeHealth.q7.o2', '2 to 3 people'), fallback: '2 to 3 people', score: 1 },
        { label: ht('codeHealth.q7.o3', 'About half the team'), fallback: 'About half the team', score: 2 },
        { label: ht('codeHealth.q7.o4', 'Most of the team'), fallback: 'Most of the team', score: 3 },
        { label: ht('codeHealth.q7.o5', 'Everyone (it\u2019s well-documented)'), fallback: 'Everyone (it\u2019s well-documented)', score: 4 },
      ],
    },
    {
      key: 'codeHealth.q8',
      fallback: 'Do you have a CI/CD pipeline?',
      options: [
        { label: ht('codeHealth.q8.o1', 'No, we deploy manually'), fallback: 'No, we deploy manually', score: 0 },
        { label: ht('codeHealth.q8.o2', 'Partial (CI only)'), fallback: 'Partial (CI only)', score: 1 },
        { label: ht('codeHealth.q8.o3', 'Full CI/CD, manual prod deploy'), fallback: 'Full CI/CD, manual prod deploy', score: 2 },
        { label: ht('codeHealth.q8.o4', 'Full CI/CD with staging'), fallback: 'Full CI/CD with staging', score: 3 },
        { label: ht('codeHealth.q8.o5', 'Full CI/CD with staging + canary/blue-green'), fallback: 'Full CI/CD with staging + canary/blue-green', score: 4 },
      ],
    },
    {
      key: 'codeHealth.q9',
      fallback: 'What is your monitoring and alerting setup?',
      options: [
        { label: ht('codeHealth.q9.o1', 'None'), fallback: 'None', score: 0 },
        { label: ht('codeHealth.q9.o2', 'Basic uptime checks'), fallback: 'Basic uptime checks', score: 1 },
        { label: ht('codeHealth.q9.o3', 'Logs + basic alerts'), fallback: 'Logs + basic alerts', score: 2 },
        { label: ht('codeHealth.q9.o4', 'Comprehensive: metrics, logs, traces'), fallback: 'Comprehensive: metrics, logs, traces', score: 3 },
        { label: ht('codeHealth.q9.o5', 'Full observability with SLOs'), fallback: 'Full observability with SLOs', score: 4 },
      ],
    },
    {
      key: 'codeHealth.q10',
      fallback: 'What is your database migration strategy?',
      options: [
        { label: ht('codeHealth.q10.o1', 'Manual SQL in production'), fallback: 'Manual SQL in production', score: 0 },
        { label: ht('codeHealth.q10.o2', 'Manual scripts'), fallback: 'Manual scripts', score: 1 },
        { label: ht('codeHealth.q10.o3', 'Versioned migrations'), fallback: 'Versioned migrations', score: 2 },
        { label: ht('codeHealth.q10.o4', 'Versioned + tested in CI'), fallback: 'Versioned + tested in CI', score: 3 },
        { label: ht('codeHealth.q10.o5', 'Fully automated + rollback support'), fallback: 'Fully automated + rollback support', score: 4 },
      ],
    },
    {
      key: 'codeHealth.q11',
      fallback: 'What is the state of your API documentation?',
      options: [
        { label: ht('codeHealth.q11.o1', 'None'), fallback: 'None', score: 0 },
        { label: ht('codeHealth.q11.o2', 'Outdated or incomplete'), fallback: 'Outdated or incomplete', score: 1 },
        { label: ht('codeHealth.q11.o3', 'Partial (covers main endpoints)'), fallback: 'Partial (covers main endpoints)', score: 2 },
        { label: ht('codeHealth.q11.o4', 'Complete and maintained'), fallback: 'Complete and maintained', score: 3 },
        { label: ht('codeHealth.q11.o5', 'Auto-generated from code + examples'), fallback: 'Auto-generated from code + examples', score: 4 },
      ],
    },
    {
      key: 'codeHealth.q12',
      fallback: 'How consistent is your error handling?',
      options: [
        { label: ht('codeHealth.q12.o1', 'Ad-hoc, no pattern'), fallback: 'Ad-hoc, no pattern', score: 0 },
        { label: ht('codeHealth.q12.o2', 'Inconsistent across codebase'), fallback: 'Inconsistent across codebase', score: 1 },
        { label: ht('codeHealth.q12.o3', 'Partially standardised'), fallback: 'Partially standardised', score: 2 },
        { label: ht('codeHealth.q12.o4', 'Standardised across most services'), fallback: 'Standardised across most services', score: 3 },
        { label: ht('codeHealth.q12.o5', 'Fully standardised with central logging'), fallback: 'Fully standardised with central logging', score: 4 },
      ],
    },
    {
      key: 'codeHealth.q13',
      fallback: 'When was your last security audit?',
      options: [
        { label: ht('codeHealth.q13.o1', 'Never'), fallback: 'Never', score: 0 },
        { label: ht('codeHealth.q13.o2', 'Once, a while ago'), fallback: 'Once, a while ago', score: 1 },
        { label: ht('codeHealth.q13.o3', 'Over a year ago'), fallback: 'Over a year ago', score: 2 },
        { label: ht('codeHealth.q13.o4', 'Annually'), fallback: 'Annually', score: 3 },
        { label: ht('codeHealth.q13.o5', 'Continuous: automated scanning + periodic reviews'), fallback: 'Continuous: automated scanning + periodic reviews', score: 4 },
      ],
    },
    {
      key: 'codeHealth.q14',
      fallback: 'How do you track technical debt?',
      options: [
        { label: ht('codeHealth.q14.o1', 'We don\u2019t'), fallback: 'We don\u2019t', score: 0 },
        { label: ht('codeHealth.q14.o2', 'Informal, people just know'), fallback: 'Informal, people just know', score: 1 },
        { label: ht('codeHealth.q14.o3', 'A backlog exists but is rarely prioritised'), fallback: 'A backlog exists but is rarely prioritised', score: 2 },
        { label: ht('codeHealth.q14.o4', 'Tracked in backlog with periodic cleanup'), fallback: 'Tracked in backlog with periodic cleanup', score: 3 },
        { label: ht('codeHealth.q14.o5', 'Scheduled debt sprints with measurable targets'), fallback: 'Scheduled debt sprints with measurable targets', score: 4 },
      ],
    },
    {
      key: 'codeHealth.q15',
      fallback: 'What does your code review process look like?',
      options: [
        { label: ht('codeHealth.q15.o1', 'No code reviews'), fallback: 'No code reviews', score: 0 },
        { label: ht('codeHealth.q15.o2', 'Optional / informal'), fallback: 'Optional / informal', score: 1 },
        { label: ht('codeHealth.q15.o3', 'Required but rubber-stamped'), fallback: 'Required but rubber-stamped', score: 2 },
        { label: ht('codeHealth.q15.o4', 'Required with meaningful feedback'), fallback: 'Required with meaningful feedback', score: 3 },
        { label: ht('codeHealth.q15.o5', 'Thorough: checklist, context, async-friendly'), fallback: 'Thorough: checklist, context, async-friendly', score: 4 },
      ],
    },
  ];
}

interface ScoreTier {
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
}

function getScoreTier(score: number, ht: (key: string, fallback: string) => string): ScoreTier {
  if (score <= 15) {
    return {
      label: ht('codeHealth.tier.critical', 'Critical'),
      color: 'text-error',
      bgColor: 'bg-error/5',
      borderColor: 'border-error/30',
      description: ht('codeHealth.tier.critical.desc', 'Your codebase is a ticking time bomb. Critical risks across testing, deployment, and maintainability need urgent attention before they cause a major incident.'),
    };
  }
  if (score <= 30) {
    return {
      label: ht('codeHealth.tier.concerning', 'Concerning'),
      color: 'text-warning',
      bgColor: 'bg-warning/5',
      borderColor: 'border-warning/30',
      description: ht('codeHealth.tier.concerning.desc', 'Significant risks that will slow you down. Your team is likely spending too much time fighting fires instead of shipping features. Targeted improvements can have a big impact.'),
    };
  }
  if (score <= 45) {
    return {
      label: ht('codeHealth.tier.healthy', 'Healthy'),
      color: 'text-warning',
      bgColor: 'bg-warning/5',
      borderColor: 'border-warning/30',
      description: ht('codeHealth.tier.healthy.desc', 'Good foundation with room to improve. Your practices are solid in some areas but have gaps that could become problems at scale. A focused audit would help prioritise the next steps.'),
    };
  }
  return {
    label: ht('codeHealth.tier.excellent', 'Excellent'),
    color: 'text-success',
    bgColor: 'bg-success/5',
    borderColor: 'border-success/30',
    description: ht('codeHealth.tier.excellent.desc', 'Your engineering practices are strong. You have mature processes across testing, deployment, and observability. A professional review can help you go from good to exceptional.'),
  };
}

function getQuestionIndicatorColor(score: number): string {
  if (score <= 1) return 'bg-error-fill';
  if (score === 2) return 'bg-warning';
  return 'bg-success-fill';
}

const CATEGORY_LABELS: Record<string, { en: string; lt: string }> = {
  'codeHealth.q1': { en: 'Test Coverage', lt: 'Test\u0173 apreptis' },
  'codeHealth.q2': { en: 'Deploy Frequency', lt: 'Diegimo da\u017Enumas' },
  'codeHealth.q3': { en: 'PR Review Time', lt: 'PR per\u017Ei\u016Bros laikas' },
  'codeHealth.q4': { en: 'Dependency Updates', lt: 'Priklausomybi\u0173 atnaujinimai' },
  'codeHealth.q5': { en: 'Production Incidents', lt: 'Gamybin\u0117s avarijos' },
  'codeHealth.q6': { en: 'Developer Onboarding', lt: 'K\u016Br\u0117jo \u012Fvedimas' },
  'codeHealth.q7': { en: 'Knowledge Sharing', lt: '\u017Dini\u0173 dalinimasis' },
  'codeHealth.q8': { en: 'CI/CD Pipeline', lt: 'CI/CD vamzdynas' },
  'codeHealth.q9': { en: 'Monitoring & Alerting', lt: 'Steb\u0117jimas ir \u012Fsp\u0117jimai' },
  'codeHealth.q10': { en: 'Database Migrations', lt: 'DB migracijos' },
  'codeHealth.q11': { en: 'API Documentation', lt: 'API dokumentacija' },
  'codeHealth.q12': { en: 'Error Handling', lt: 'Klaid\u0173 valdymas' },
  'codeHealth.q13': { en: 'Security Audits', lt: 'Saugumo auditas' },
  'codeHealth.q14': { en: 'Tech Debt Tracking', lt: 'Technin\u0117s skolos sekimas' },
  'codeHealth.q15': { en: 'Code Reviews', lt: 'Kodo per\u017Ei\u016Bros' },
};

export default function CodeHealthScorePage(): ReactElement | null {
  const ht = useHydratedTranslation();
  const questions = getQuestions(ht);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;
  const progress = Math.round((answeredCount / totalQuestions) * 100);

  function handleAnswer(questionIndex: number, score: number): void {
    const next = { ...answers, [questionIndex]: score };
    setAnswers(next);

    if (questionIndex < totalQuestions - 1) {
      setCurrentQuestion(questionIndex + 1);
    } else if (Object.keys(next).length === totalQuestions) {
      setShowResults(true);
    }
  }

  function handleBack(): void {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  }

  function handleRestart(): void {
    setAnswers({});
    setCurrentQuestion(0);
    setShowResults(false);
  }

  const totalScore = Object.values(answers).reduce((sum, s) => sum + s, 0);
  const maxScore = totalQuestions * 4;
  const tier = getScoreTier(totalScore, ht);
  const question = questions[currentQuestion];

  if (showResults) {
    return (
      <>
        {/* Results Hero */}
        <header className="wrap page-head">
          <p className="eyebrow" suppressHydrationWarning>
            {ht('codeHealth.results.eyebrow', 'Your Results')}
          </p>
          <h1 suppressHydrationWarning>
            {ht('codeHealth.results.title', 'Code Health Score')}
          </h1>
        </header>

        {/* Score Card */}
        <section className="section wrap">
          <div className={`rounded-3xl border ${tier.borderColor} ${tier.bgColor} p-8 sm:p-12`}>
            <div className={`text-[clamp(56px,8vw,96px)] font-semibold ${tier.color} leading-none`}>
              {totalScore}
              <span className="text-[clamp(20px,3vw,32px)] text-muted font-normal">/{maxScore}</span>
            </div>
            <div className={`inline-block mt-3 rounded-md px-3 py-1 text-sm font-medium text-foreground ${tier.bgColor}`}>
              {tier.label}
            </div>
            <p className="measure mt-4" suppressHydrationWarning>
              {tier.description}
            </p>
          </div>
        </section>

        {/* Category Breakdown */}
        <section className="section wrap">
          <h2
            className="section-subhead"
            suppressHydrationWarning
          >
            {ht('codeHealth.results.breakdown', 'Score Breakdown')}
          </h2>
          <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {questions.map((q, i) => {
              const score = answers[i] ?? 0;
              const categoryLabel = CATEGORY_LABELS[q.key];
              const label = categoryLabel ? ht(`${q.key}.category`, categoryLabel.en) : q.fallback;
              return (
                <div key={i} className="flex items-center gap-3 border-t border-border py-3">
                  <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${getQuestionIndicatorColor(score)}`} />
                  <span className="text-sm text-secondary flex-1 truncate">{label}</span>
                  <span className="text-sm font-semibold text-foreground">{score}/4</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <div className="section wrap">
          <div className="callout">
            <p className="eyebrow mb-3" suppressHydrationWarning>
              {ht('codeHealth.cta.eyebrow', 'Next step')}
            </p>
            <h2 suppressHydrationWarning>
              {ht('codeHealth.cta.title', 'Want a professional deep-dive?')}
            </h2>
            <p className="measure mb-6 mt-4 text-secondary" suppressHydrationWarning>
              {ht(
                'codeHealth.cta.body',
                'Book a free 15-minute architecture review. No obligation.'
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
                {ht('codeHealth.cta.button', 'Book free 15-min architecture review')}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </Link>
              <Link href="/services/code-audit" className="link text-sm font-medium" suppressHydrationWarning>
                {ht('codeHealth.cta.audit', 'What a code audit covers')}
              </Link>
              <button
                onClick={handleRestart}
                className="text-sm font-medium text-secondary hover:text-foreground transition-colors underline underline-offset-2"
                suppressHydrationWarning
              >
                {ht('codeHealth.cta.retake', 'Retake the quiz')}
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (!question) return null;

  return (
    <>
      {/* Hero */}
      <header className="wrap page-head">
        <p className="eyebrow" suppressHydrationWarning>
          {ht('codeHealth.eyebrow', 'Self-Assessment')}
        </p>
        <h1 suppressHydrationWarning>
          {ht('codeHealth.headline', 'Code Health Score')}
        </h1>
        <p className="lead" suppressHydrationWarning>
          {ht(
            'codeHealth.subheadline',
            'Answer 15 quick questions about your engineering practices. Get an instant score with a breakdown across testing, deployment, security, and more.'
          )}
        </p>
        <div className="assurances">
          <span suppressHydrationWarning>
            <CheckIcon />
            {ht('codeHealth.badge.free', '2 minutes')}
          </span>
          <span suppressHydrationWarning>
            <CheckIcon />
            {ht('codeHealth.badge.questions', '15 questions')}
          </span>
          <span suppressHydrationWarning>
            <CheckIcon />
            {ht('codeHealth.badge.instant', 'Instant results')}
          </span>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="wrap quiz-width">
        <div className="flex items-center justify-between text-sm text-muted mb-2">
          <span suppressHydrationWarning>
            {ht('codeHealth.progress.question', 'Question')} {currentQuestion + 1} / {totalQuestions}
          </span>
          <span>{progress}%</span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-border">
          <div
            className="h-full bg-accent-fill rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Quiz Card */}
      <section className="section wrap quiz-width">
        <div>
          <h2 className="section-subhead" suppressHydrationWarning>
            {ht(question.key, question.fallback)}
          </h2>

          <div className="space-y-3">
            {question.options.map((option, optionIndex) => {
              const isSelected = answers[currentQuestion] === option.score;
              return (
                <button
                  key={optionIndex}
                  onClick={() => handleAnswer(currentQuestion, option.score)}
                  className={`w-full rounded-lg border p-4 text-left transition-colors duration-150 ${
                    isSelected
                      ? 'border-accent bg-accent/10 text-foreground'
                      : 'border-border bg-background hover:border-accent/40 hover:bg-accent/5 text-secondary'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
                      isSelected ? 'border-accent bg-accent' : 'border-foreground/25'
                    }`}>
                      {isSelected && (
                        <svg className="w-3 h-3 text-accent-contrast" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <span className="text-sm">{option.label}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            <button
              onClick={handleBack}
              disabled={currentQuestion === 0}
              className="inline-flex min-h-11 items-center text-sm font-medium text-secondary hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              suppressHydrationWarning
            >
              {ht('codeHealth.nav.back', '\u2190 Back')}
            </button>

            {answeredCount === totalQuestions && (
              <button
                onClick={() => setShowResults(true)}
                className="btn btn-accent"
                suppressHydrationWarning
              >
                {ht('codeHealth.nav.results', 'See my results')}
              </button>
            )}

            {currentQuestion < totalQuestions - 1 && answers[currentQuestion] !== undefined && (
              <button
                onClick={() => setCurrentQuestion(currentQuestion + 1)}
                className="text-sm font-medium text-accent hover:text-foreground transition-colors"
                suppressHydrationWarning
              >
                {ht('codeHealth.nav.next', 'Next \u2192')}
              </button>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="about-score-heading" className="section wrap quiz-width">
        <h2 id="about-score-heading" className="section-subhead" suppressHydrationWarning>
          {ht('codeHealth.about.heading', 'What the score tells you')}
        </h2>
        <p className="measure text-secondary" suppressHydrationWarning>
          {ht(
            'codeHealth.about.p1',
            'The score is a quick self-check of your engineering practice, built from your own answers. It does not look at your code.'
          )}
        </p>
        <p className="measure mt-4 text-secondary" suppressHydrationWarning>
          <InlineLinks
            parts={[
              ht('codeHealth.about.p2.a', 'For an independent review of the code itself, see our '),
              { text: ht('codeHealth.about.p2.link1', 'code audit'), href: '/services/code-audit' },
              ht('codeHealth.about.p2.b', '. The warning signs of an unhealthy codebase are described in '),
              {
                text: ht('codeHealth.about.p2.link2', 'How to know when your codebase is slowing down your business'),
                href: '/blog/code-health-audit-business-impact',
              },
              ht('codeHealth.about.p2.c', '.'),
            ]}
          />
        </p>
      </section>
    </>
  );
}

import type { ServicePageContent } from '../../types';

/**
 * English text of /services/ai-strategy, converted word for word on 10 Dec 2026 from the
 * reviewed Markdown marketing/seo-2026-12/content/services/ai-strategy/en.md (front matter and body).
 */
const content: ServicePageContent = {
  slug: 'ai-strategy',
  lang: 'en',
  h1: 'AI adoption strategy for companies in Lithuania and the EU',
  metaTitle: 'AI Consulting and Adoption Strategy in Lithuania',
  metaDescription: 'AI adoption strategy for companies in Lithuania and the EU, SMEs included: find where AI pays off, check your data, plan a roadmap and train your team.',
  primaryKeyword: 'AI adoption strategy for companies',
  intro: [
    [
      'Our AI consultancy shows where AI would pay off in your company before you commit to a build. Maxwell Software Solutions, based in Vilnius, draws up an AI adoption strategy for companies in Lithuania and across the EU: the use cases worth doing, a readiness check of your data and systems, a roadmap, rules for using AI and training for your team. At the end you know which use case to start with, what it needs and who approves what.',
    ],
  ],
  sections: [
    {
      id: 'where-ai-could-help-first',
      heading: 'Where AI could help first',
      blocks: [
        {
          type: 'p',
          content: [
            'Typical candidate use cases, each of which we can then build for you:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'AI agents' },
              ' that sort incoming e-mails and requests, prepare replies and update records in your CRM or ERP.',
            ],
            [
              { strong: 'Data extraction' },
              ' that takes the data from orders and supplier invoices, as PDFs or scans, into your ERP or accounting software.',
            ],
            [
              { strong: 'Document checking' },
              ' that compares invoices, delivery notes and certificates and flags the differences it finds for a person to review.',
            ],
            [
              { strong: 'Process automation' },
              ' for repeating office work, with AI only on the steps that need reading and judgement.',
            ],
            [
              { strong: 'A knowledge assistant' },
              ' that answers your team\'s questions from your own documents.',
            ],
            [
              { strong: 'AI features for your customers' },
              ', for example inside your web application.',
            ],
          ],
        },
      ],
    },
    {
      id: 'how-it-works-from-strategy-to-a-working-system',
      heading: 'How it works: from strategy to a working system',
      blocks: [
        {
          type: 'p',
          content: [
            'The strategy is step 1. Steps 2 to 4 turn the first use case into a working system when you are ready.',
          ],
        },
        {
          type: 'ol',
          items: [
            [
              { strong: 'Find the use case.' },
              ' Workshops with your team, a look at your data and systems, and a shortlist ranked by value and effort. We work with the people who know the processes best, so the list rests on real work.',
            ],
            [
              { strong: 'Prove it with a prototype.' },
              ' A working prototype of the first use case on your own data, tested with the people who will use it. Only then do you decide on the full build.',
            ],
            [
              { strong: 'Build for production.' },
              ' Integration with your systems, evaluations and tests, monitoring, and approval steps where people need them.',
            ],
            [
              { strong: 'Hand over and improve.' },
              ' Training for your team, documentation, and measured results to decide which use case comes next.',
            ],
          ],
        },
      ],
    },
    {
      id: 'what-you-get-from-our-ai-consultancy',
      heading: 'What you get from our AI consultancy',
      blocks: [
        {
          type: 'ul',
          items: [
            [
              'A shortlist of use cases from your own processes, ranked by value and effort.',
            ],
            ['A readiness check of your data and systems.'],
            [
              'A roadmap with quick wins, a prototype to prove value and the risks to manage.',
            ],
            [
              { link: 'Rules for using AI', href: '/blog/ai-use-policy' },
              ': who approves what, which data may be used and how results are checked.',
            ],
            [
              { link: 'Training for your team', href: '/services/ai-training' },
              ' on the new tools and processes, so the knowledge stays in your company.',
            ],
            [
              'Where your software has to change first, a code and AI readiness audit that shows what to fix before AI goes in.',
            ],
          ],
        },
      ],
    },
    {
      id: 'where-it-fits',
      heading: 'Where it fits',
      blocks: [
        {
          type: 'p',
          content: [
            'A strategy is a good first step when you have several AI ideas and need to pick one, when staff already use AI tools on their own and you want shared rules, or when you are unsure whether your data and systems are ready. Use cases can come from any department, for example purchasing, finance, sales, customer service, logistics or quality control. We are in Vilnius, and workshops can run remotely, in Lithuanian or English.',
          ],
        },
      ],
    },
    {
      id: 'data-and-security',
      heading: 'Data and security',
      blocks: [
        {
          type: 'p',
          content: [
            'People stay in control: in the solutions we build, a named person approves the steps that matter, and every action the AI takes is logged. How we handle your data:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              'We sign a non-disclosure agreement before we receive code or data.',
            ],
            [
              'We ask only for the access the work needs and, where the work allows, for read-only access or a sanitised export.',
            ],
            [
              'Where we handle personal data for you, we act as your processor under a data processing agreement (GDPR Article 28).',
            ],
            [
              'When the project ends, we delete or return your material, as you choose, except what the law requires us to keep.',
            ],
          ],
        },
      ],
    },
    {
      id: 'related-services',
      heading: 'Related services',
      blocks: [
        {
          type: 'ul',
          items: [
            [
              { link: 'Custom AI solutions', href: '/services/custom-ai-solutions' },
              ': AI built around the use case you choose.',
            ],
            [
              { link: 'Business process automation with AI', href: '/services/process-automation' },
              ': the processes on your roadmap, automated one at a time.',
            ],
            [
              { link: 'Custom AI agents for business', href: '/services/ai-agents' },
              ': agents that act inside your CRM, ERP and documents.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'See ',
            { link: 'all services', href: '/services' },
            ', including document checking, AI products and software engineering services, or ',
            { link: 'contact us', href: '/contact' },
            '. Further reading: ',
            { link: 'how to use AI at work', href: '/blog/working-with-ai' },
            ', ',
            { link: 'data security for AI', href: '/blog/data-security-for-ai' },
            ' and ',
            { link: 'what the statistics show about AI adoption in Lithuania', href: '/blog/ai-adoption-lithuania' },
            '. Our ',
            { link: 'AI glossary', href: '/ai-glossary' },
            ' explains the key terms in plain words.',
          ],
        },
      ],
    },
  ],
  faq: {
    heading: 'FAQ',
    items: [
      {
        question: 'Do we need an AI strategy before we build anything?',
        answer: 'Not always. If you already know which process or product idea to work on, we can start with a working prototype on your own data. If you are not yet sure where AI would help most, the strategy comes first, so the first project is chosen by value and effort.',
      },
      {
        question: 'Do you offer AI consultancy for SMEs?',
        answer: 'Yes. The work suits small and mid-sized companies as well as larger teams, in any sector. We start with one use case, prove its value on your own data and only then expand.',
      },
      {
        question: 'How long does an AI adoption strategy take?',
        answer: 'It depends on how many processes, teams and systems the strategy covers, and we agree the stages and dates in the written proposal. The next step, a working prototype of the first use case on your own data, usually takes a few weeks.',
      },
      {
        question: 'How much does AI consultancy cost?',
        answer: 'It depends on the scope: how many processes, teams and systems the work covers. Before any paid work starts, you get a written proposal with the scope and the price. The first call and a written note on one sample set are free; the pilot is paid. A sample set can be a few typical e-mails, orders or documents.',
      },
      {
        question: 'Do you train our team to work with AI?',
        answer: [
          'Yes. Training is part of this service: we train your team to work with the new tools and processes, so the knowledge stays in your company. Every project also ends with training and documentation for the people who use the solution. We also run ',
          { link: 'AI training for companies', href: '/services/ai-training' },
          ' on its own.',
        ],
      },
      {
        question: 'Who stays in control once AI is in use?',
        answer: 'Your people do. The rules we set up with you say who approves what, which data may be used and how results are checked. AI can make mistakes, so in the solutions we build a named person approves the steps that matter, and every action is logged.',
      },
    ],
  },
  cta: {
    id: 'plan-your-first-ai-use-case',
    heading: 'Plan your first AI use case',
    blocks: [
      {
        type: 'p',
        content: [
          'Tell us through the ',
          { link: 'contact page', href: '/contact' },
          ' which processes or ideas you are weighing, and we will look at where AI could help first. The first call and a written note on one sample set are free; the pilot is paid.',
        ],
      },
    ],
  },
};

export default content;

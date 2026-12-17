import type { ServicePageContent } from '../../types';

/**
 * English text of /services/custom-ai-solutions, converted word for word on 10 Dec 2026 from the
 * reviewed Markdown marketing/seo-2026-12/content/services/custom-ai-solutions/en.md (front matter and body).
 */
const content: ServicePageContent = {
  slug: 'custom-ai-solutions',
  lang: 'en',
  h1: 'Custom AI solutions for business in Lithuania and the EU',
  metaTitle: 'Custom AI Solutions for Business in Lithuania',
  metaDescription: 'Custom AI solutions for business in Lithuania and the EU: AI built around your process, tested on your own data, with people approving key steps.',
  primaryKeyword: 'custom AI solutions for business',
  intro: [
    [
      'We build custom AI solutions for business: AI designed around your process or product idea, connected to the systems your team already uses, with a named person approving the steps that matter. Maxwell Software Solutions is an AI software development company in Vilnius and works with small, mid-sized and larger companies across Lithuania and the EU, in Lithuanian and English. The goal is a system your team relies on every day, tested on your own data first.',
    ],
  ],
  sections: [
    {
      id: 'typical-custom-ai-solutions-for-business',
      heading: 'Typical custom AI solutions for business',
      blocks: [
        {
          type: 'p',
          content: [
            'Every engagement starts from one business problem, not from a model. Typical solutions:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'AI agents' },
              ' that sort incoming requests, prepare replies, enter orders and update records in your CRM or ERP.',
            ],
            [
              { strong: 'Data extraction' },
              ' that reads supplier invoices, orders and other PDFs or scans and enters the data into your ERP or accounting software.',
            ],
            [
              { strong: 'Document checking' },
              ' that compares invoices, delivery notes, CMR, drawings and certificates with each other or with your rules and flags the differences it finds for a person to approve.',
            ],
            [
              { strong: 'Process automation' },
              ' where AI takes the steps of a repeating office process that need reading and judgement.',
            ],
            [
              { strong: 'Knowledge assistants' },
              ' that answer your team\'s questions from your own documents.',
            ],
            [
              { strong: 'AI features in your product' },
              ', such as an LLM feature in your web application or a tool that drafts and checks content for a person to approve.',
            ],
          ],
        },
      ],
    },
    {
      id: 'how-a-custom-ai-project-works',
      heading: 'How a custom AI project works',
      blocks: [
        {
          type: 'ol',
          items: [
            [
              { strong: 'Find the use case.' },
              ' Workshops with your team, a look at your data and systems, and a shortlist ranked by value and effort.',
            ],
            [
              { strong: 'Prove it with a prototype.' },
              ' A working prototype on your own data, usually within a few weeks, tested with the people who will use it. Only then do you decide on the full build.',
            ],
            [
              { strong: 'Build for production.' },
              ' Integration with your systems, evaluations and tests, monitoring, and approval steps where people need them.',
            ],
            [
              { strong: 'Hand over and improve.' },
              ' Training and documentation for your team, and measured results to decide what comes next.',
            ],
          ],
        },
      ],
    },
    {
      id: 'what-you-get',
      heading: 'What you get',
      blocks: [
        {
          type: 'ul',
          items: [
            [
              'A written proposal with the scope and the price before any paid work starts.',
            ],
            ['A working prototype on your own data.'],
            [
              'The finished solution inside your systems, with its checks and approval steps.',
            ],
            [
              'Testing with evaluation sets before release, quality and cost tracking in production, and a log of every action the AI takes.',
            ],
            ['Documentation and training for the people who use it.'],
            ['Maintenance and improvement after launch, if you want them.'],
          ],
        },
      ],
    },
    {
      id: 'where-custom-ai-fits',
      heading: 'Where custom AI fits',
      blocks: [
        {
          type: 'p',
          content: [
            'Custom AI fits where people spend their time reading and judging: free-text e-mails and requests, orders and invoices, PDFs and scans, documents in other languages and documents that must match each other. That work turns up in purchasing, logistics, warehousing, accounting, customer service and quality control. We work with companies of any sector; what matters is a clear process or product idea. Steps that always follow the same rules do not need AI, so we automate them with ordinary tools. If you are not yet sure where AI would help most, we start there.',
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
            'People stay in control: a named person approves the steps that matter, and every action the AI takes is logged. How we handle your data:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              'We sign a non-disclosure agreement before we receive code or data.',
            ],
            [
              'We ask only for the access the task needs and, where the work allows, for read-only access or a sanitised export.',
            ],
            [
              'Passwords, keys and tokens stay out of source code and e-mail.',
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
              { link: 'Custom AI agents for business', href: '/services/ai-agents' },
              ': agents that read, decide and act inside your CRM, ERP, documents and ticketing.',
            ],
            [
              { link: 'Business process automation with AI', href: '/services/process-automation' },
              ': repeating office work such as e-mails, orders, invoices and requests.',
            ],
            [
              { link: 'AI consultancy: adoption, strategy and training', href: '/services/ai-strategy' },
              ': the use cases worth doing, a roadmap and training for your team.',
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
            { link: 'how to give AI the right context', href: '/blog/ai-context-engineering' },
            ', ',
            { link: 'data security for AI', href: '/blog/data-security-for-ai' },
            ' and ',
            { link: 'what companies in Lithuania use AI for', href: '/blog/ai-adoption-lithuania' },
            '.',
          ],
        },
      ],
    },
  ],
  faq: {
    heading: 'FAQ',
    items: [
      {
        question: 'How much does a custom AI solution cost?',
        answer: 'It depends on the scope: how many systems the solution connects to, how much and what kind of data it handles, and how much has to be built new. Before any paid work starts, you get a written proposal with the scope and the price. The first call and a written note on one sample set are free; the pilot is paid.',
      },
      {
        question: 'How long does a custom AI project take?',
        answer: 'A first working prototype on your own data usually takes a few weeks. How long the full build takes depends on how many systems the solution connects to, and we agree the stages and dates in the written proposal.',
      },
      {
        question: 'Do we need to replace our current systems?',
        answer: 'Usually not. We build the AI into the tools you already use, such as e-mail, CRM, ERP, accounting software or spreadsheets. If your software has to change first, a code and AI readiness audit shows what to fix before AI goes in.',
      },
      {
        question: 'Which AI models do you use, and where is our data processed?',
        answer: 'We use several models in our own work, so we choose the model for each step on how it actually performs, not on how popular it is. Processing depends on your data and your choice: we can build on the major model providers or, when your data must stay in-house, on open models that run on your own infrastructure. Where we handle personal data for you, the processing follows the data processing agreement we sign with you.',
      },
      {
        question: 'Who stays in control of what the AI does?',
        answer: 'Your people do. AI can make mistakes, so it approves nothing important on its own: a named person approves the steps that matter, and every action is logged. Before release we test the solution with evaluation sets, like any other code, and in production we track its quality and cost.',
      },
    ],
  },
  cta: {
    id: 'start-with-one-use-case',
    heading: 'Start with one use case',
    blocks: [
      {
        type: 'p',
        content: [
          'Tell us about one process or product idea through the ',
          { link: 'contact page', href: '/contact' },
          ', and in the first call we look at fit, goals and the fastest path to a working result. The first call and a written note on one sample set are free; the pilot is paid.',
        ],
      },
    ],
  },
};

export default content;

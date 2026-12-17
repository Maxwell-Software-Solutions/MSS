import type { ServicePageContent } from '../../types';

/**
 * English text of /services/ai-agents, converted word for word on 10 Dec 2026 from the
 * reviewed Markdown marketing/seo-2026-12/content/services/ai-agents/en.md (front matter and body).
 */
const content: ServicePageContent = {
  slug: 'ai-agents',
  lang: 'en',
  h1: 'Custom AI agents for business that work inside your systems',
  metaTitle: 'Custom AI Agents for Business in the EU',
  metaDescription: 'Custom AI agents for business in Lithuania and the EU: they sort requests, enter orders and update CRM and ERP records, while people approve key steps.',
  primaryKeyword: 'custom AI agents for business',
  intro: [
    [
      'We build custom AI agents for business: software that reads, decides and acts inside the tools your team already uses, such as your CRM or ERP, e-mail, document storage or ticketing system. Maxwell Software Solutions is based in Vilnius and works with companies across Lithuania and the EU, small and mid-sized as well as larger ones. The result is routine work done inside your systems, while a named person approves the steps that matter.',
    ],
  ],
  sections: [
    {
      id: 'what-we-build',
      heading: 'What we build',
      blocks: [
        {
          type: 'p',
          content: [
            'We start with one clear task that repeats. Typical examples:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Request handling:' },
              ' sorts incoming e-mails and requests, then drafts replies for a person to send.',
            ],
            [
              { strong: 'Order and invoice entry:' },
              ' reads orders and supplier invoices from e-mails, PDFs or scans and enters them into your ERP or accounting software.',
            ],
            [
              { strong: 'CRM and ERP records:' },
              ' updates customer, order and supplier records from new e-mails and documents.',
            ],
            [
              { strong: 'Document checks:' },
              ' compares a document with a list or another document, such as an invoice with its delivery note, and flags the differences it finds.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Ordinary tools handle the steps that always follow the same rules; the agent takes the steps that need reading and judgement. Agents can work in Lithuanian and English, and the documents they handle can also be in other languages.',
          ],
        },
      ],
    },
    {
      id: 'how-it-works',
      heading: 'How it works',
      blocks: [
        {
          type: 'p',
          content: [
            'AI agent development follows the same four steps as all our AI work:',
          ],
        },
        {
          type: 'ol',
          items: [
            [
              { strong: 'Find the use case.' },
              ' Workshops with your team, a look at your data and systems, and a shortlist of tasks ranked by value and effort.',
            ],
            [
              { strong: 'Prove it with a prototype.' },
              ' A working prototype of the agent on your own data, tested with the people who will use it, before you decide on the full build.',
            ],
            [
              { strong: 'Build for production.' },
              ' Integration with your systems, evaluation sets and tests, monitoring, and approval steps where people need them. We pick the model for each step by how it performs.',
            ],
            [
              { strong: 'Hand over and improve.' },
              ' Training for your team, documentation, and measured results to decide which task comes next.',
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
              'A working agent inside your own tools, connected only to the systems and data its task needs.',
            ],
            [
              'Agreed limits: what the agent does alone and which steps a named person approves.',
            ],
            [
              'A log of every action, so you can see what the agent did and when.',
            ],
            [
              'Testing with evaluation sets before release and after model or prompt changes.',
            ],
            ['Monitoring of quality, latency and cost in production.'],
            ['Documentation and training for your team.'],
            ['Measured results that show which task to hand over next.'],
          ],
        },
      ],
    },
    {
      id: 'where-ai-agents-for-business-fit-best',
      heading: 'Where AI agents for business fit best',
      blocks: [
        {
          type: 'p',
          content: [
            'An agent fits where work arrives as e-mails, messages or documents, the steps vary from case to case, and a person can check the result. Typical places:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Customer service and sales:' },
              ' requests, replies and CRM updates.',
            ],
            [
              { strong: 'Purchasing and finance:' },
              ' orders, invoices and supplier documents.',
            ],
            [
              { strong: 'Logistics and warehousing:' },
              ' delivery notes, CMR and packing lists.',
            ],
            [
              { strong: 'Back office and IT:' },
              ' internal requests, tickets and records.',
            ],
          ],
        },
        { type: 'p', content: ['The sector matters less than a clear task that repeats.'] },
      ],
    },
    {
      id: 'data-and-security',
      heading: 'Data and security',
      blocks: [
        {
          type: 'ul',
          items: [
            [
              'A named person approves the steps that matter, and every action is logged.',
            ],
            [
              'We sign a non-disclosure agreement before we get access to your systems or data.',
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
              'We build on the major model providers or, when your data must stay in-house, on open models that run on your own infrastructure.',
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
              { link: 'Business process automation with AI', href: '/services/process-automation' },
              ': a process mapped with your team and automated step by step.',
            ],
            [
              { link: 'AI document checking and data extraction', href: '/services/document-checking' },
              ': documents checked against each other or your lists, and their data entered into your systems.',
            ],
            [
              { link: 'AI consultancy: adoption, strategy and training', href: '/services/ai-strategy' },
              ': if you are not yet sure which task to start with.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'See the full offer, from AI strategy to software engineering, on our ',
            { link: 'services page', href: '/services' },
            ', or ',
            { link: 'contact us', href: '/contact' },
            '. For background, read ',
            { link: 'what AI agents can do and how to start', href: '/blog/ai-agents-for-business' },
            ' and ',
            { link: 'how to reduce AI security risks', href: '/blog/ai-security-risks' },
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
        question: 'Can an AI agent make mistakes? Who stays in control?',
        answer: 'It can, so it does not approve anything important on its own. Each agent works within clear limits, a named person approves the steps that matter, and every action is logged. Before release we test the agent with evaluation sets, so model and prompt changes are checked before they reach your users.',
      },
      {
        question: 'Which systems can an AI agent work with?',
        answer: 'An AI agent works inside the systems your team already uses, such as your CRM or ERP, e-mail, document storage or ticketing system, so usually nothing needs to be replaced. It gets only the access its task needs.',
      },
      {
        question: 'How long does it take to build an AI agent?',
        answer: 'A first working prototype on your own data usually takes a few weeks. How long the full build takes depends on how many systems the agent connects to. We agree the stages and dates in the written proposal.',
      },
      {
        question: 'How much does a custom AI agent cost?',
        answer: 'It depends on the scope: how many systems the agent connects to, how much and what kind of data it handles, and how much has to be built new. The first call and a written note on one sample set are free; the pilot is paid. A sample set can be a few typical requests or documents the agent would handle. Before any paid work starts, you get a written proposal with the scope and the price.',
      },
      {
        question: 'How do you handle our data and the GDPR?',
        answer: 'We sign a non-disclosure agreement before we get access to your systems or data, and we ask only for the access the task needs. Where we handle personal data for you, we act as your processor under a data processing agreement (GDPR Article 28). When the project ends, we delete or return your material, as you choose, except what the law requires us to keep.',
      },
      {
        question: 'Does an AI agent have to say that it is AI?',
        answer: 'Yes, if the agent itself writes to or speaks with people, unless it is obvious that they are dealing with AI. Article 50 of the EU AI Act has required this since 2 August 2026. If a person properly reviews the reply and sends it, this is not needed.',
      },
    ],
  },
  cta: {
    id: 'start-with-one-task',
    heading: 'Start with one task',
    blocks: [
      {
        type: 'p',
        content: [
          'Tell us which task you would like to hand to an agent, and we will look at how it could work inside your systems: ',
          { link: 'contact us', href: '/contact' },
          '. The first call and a written note on one sample set are free; the pilot is paid.',
        ],
      },
    ],
  },
};

export default content;

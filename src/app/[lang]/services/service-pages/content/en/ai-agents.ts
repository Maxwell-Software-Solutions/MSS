import type { ServicePageContent } from '../../types';

/**
 * English text of /services/ai-agents, converted word for word on 10 Dec 2026 from the
 * reviewed Markdown marketing/seo-2026-12/content/services/ai-agents/en.md (front matter and body).
 * 18 Dec 2026: written for buyers (development title and H1, who it is for, approval steps, how to start, what a pilot
 * looks like, who builds them); the post /blog/ai-agents-for-business explains agents and compares platforms.
 */
const content: ServicePageContent = {
  slug: 'ai-agents',
  lang: 'en',
  h1: 'Custom AI agent development: agents that work inside your systems',
  metaTitle: 'Custom AI Agent Development Services in the EU',
  metaDescription: 'Custom AI agent development for companies in Lithuania and the EU: agents that sort requests and update CRM and ERP records, and a person approves key actions.',
  primaryKeyword: 'custom AI agent development',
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
      id: 'who-custom-ai-agents-are-for',
      heading: 'Who custom AI agents are for',
      blocks: [
        {
          type: 'p',
          content: [
            'Companies with a task that people now do by hand across several systems: answering requests, entering orders, updating records or checking documents. An agent fits best when three things are true:',
          ],
        },
        {
          type: 'ul',
          items: [
            ['The input is unstructured, such as e-mails, messages or PDFs, and the steps vary from case to case.'],
            ['The set of possible actions is small, and a result can be checked against past cases.'],
            ['Mistakes can be caught before they do harm, or are cheap to undo.'],
          ],
        },
        { type: 'p', content: ['Typical places:'] },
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
        {
          type: 'p',
          content: [
            'The sector matters less than a clear task that repeats. If the steps never change, an automated workflow is simpler and cheaper, and we will suggest that instead: see ',
            { link: 'business process automation with AI', href: '/services/process-automation' },
            '.',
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
      id: 'approval-steps-before-the-agent-changes-your-systems',
      heading: 'Approval steps before the agent changes your systems',
      blocks: [
        {
          type: 'p',
          content: [
            'Before release we agree with you, tool by tool, what the agent may do on its own and what waits for a person:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Reading and drafting' },
              ' (searching records, sorting requests, drafting replies): the agent works alone, and every step is logged.',
            ],
            [
              { strong: 'Reversible changes in your systems' },
              ' (a CRM field, a draft order): allowed within agreed limits, logged and spot-checked.',
            ],
            [
              { strong: 'Anything external or hard to undo' },
              ' (a message to a customer, a payment, a deletion, a change of permissions): the agent stops, and a named person approves each one.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            "We set the stop in the platform or in code, not only in the agent's instructions. The person approving sees the exact action, taken from the tool call itself, not the agent's summary of it. By default, a request nobody answers does not run. Our guide to ",
            { link: 'AI agents for business', href: '/blog/ai-agents-for-business' },
            ' compares how 13 agent platforms handle approval steps.',
          ],
        },
      ],
    },
    {
      id: 'how-to-start',
      heading: 'How to start',
      blocks: [
        {
          type: 'ol',
          items: [
            [
              { strong: 'A 30-minute call.' },
              ' Online, in Lithuanian or English: you describe the task you would like to hand to an agent and the systems it touches.',
            ],
            [
              { strong: 'One sample set.' },
              ' We sign a non-disclosure agreement, then you send a few typical requests or documents the agent would handle.',
            ],
            [
              { strong: 'A written note.' },
              ' We describe how an agent would handle that set: which tools it would need, what it would do alone and which steps a named person would approve.',
            ],
            [
              { strong: 'A proposal for the pilot.' },
              ' If you want to go on, you get the scope and the price in writing, and paid work starts only when you agree to it.',
            ],
          ],
        },
        {
          type: 'p',
          content: ['The first call and a written note on one sample set are free; the pilot is paid.'],
        },
      ],
    },
    {
      id: 'what-a-pilot-looks-like',
      heading: 'What a pilot looks like',
      blocks: [
        {
          type: 'p',
          content: ['The pilot shows how the agent handles one task before it gets more access:'],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'One task, read-only first.' },
              ' The agent can look things up and draft, but changes nothing until its results hold.',
            ],
            [
              { strong: 'Your past cases as the test set.' },
              ' A few dozen real cases with known outcomes, awkward ones included, show how often the agent gets it right.',
            ],
            [
              { strong: 'Draft mode next.' },
              ' The agent proposes, your people decide, and the results are compared with how the task is done today.',
            ],
            [
              { strong: 'Write access one tool at a time.' },
              ' For each tool we agree whether a person approves its actions, and set limits on steps, retries and spend.',
            ],
            [
              { strong: 'A decision on measured results.' },
              " You decide whether to widen the agent's work, adjust it or stop.",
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
        question: 'Who builds custom AI agents for companies in Lithuania?',
        answer: 'Maxwell Software Solutions (Maxwell software solutions, MB, company code 307462076), an AI software company in Vilnius, builds custom AI agents for companies in Lithuania, the other Baltic states and across the EU. We work remotely in Lithuanian and English: calls are online and, once a non-disclosure agreement is signed, documents can be sent by e-mail.',
      },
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

import type { ServicePageContent } from '../../types';

/**
 * English text of /services/process-automation, converted word for word on 10 Dec 2026 from the
 * reviewed Markdown marketing/seo-2026-12/content/services/process-automation/en.md (front matter and body).
 * 18 Dec 2026: written for buyers (services title and H1, who it is for, how to start, what a pilot looks like, who
 * provides it); the post /blog/ai-business-process-automation answers how to do it yourself.
 */
const content: ServicePageContent = {
  slug: 'process-automation',
  lang: 'en',
  h1: 'AI business process automation services for companies in Lithuania and the EU',
  metaTitle: 'AI Business Process Automation Services in the EU',
  metaDescription: 'AI business process automation services in Lithuania and the EU: less manual work on e-mails, orders and invoices, starting with one process and a pilot.',
  primaryKeyword: 'AI business process automation services',
  intro: [
    [
      'With AI business process automation, AI prepares the office work your team repeats every day, inside the tools you already use: reading e-mails, entering orders, matching invoices with delivery notes and answering the same requests. Maxwell Software Solutions, based in Vilnius, builds it for small, mid-sized and larger companies in Lithuania and across the EU, and works in Lithuanian and English. The goal is less routine work for your team, while a named person still approves the steps that matter.',
    ],
    [
      'You start with one process: a pilot tests it on your own data, and you decide on the full build once the results are measured.',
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
            'We start with one process and add the next once the first one works. Typical solutions:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'E-mail and request handling:' },
              ' AI reads incoming e-mails and requests, sorts them and drafts replies for a person to send.',
            ],
            [
              { strong: 'Order entry:' },
              ' AI reads orders from e-mails, PDFs or scans and prepares them in your ERP for a person to confirm.',
            ],
            [
              { strong: 'Invoice matching:' },
              ' AI compares supplier invoices with orders and delivery notes and sends the differences it finds to a person.',
            ],
            [
              { strong: 'Data entry from documents:' },
              ' AI moves data from invoices, orders and other PDFs into your accounting software, ERP or spreadsheets.',
            ],
            [
              { strong: 'Record updates:' },
              ' AI updates CRM and ERP records from new e-mails and documents, within clear limits.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Steps that follow fixed rules run on ordinary tools; AI takes only those that need reading and judgement, such as free-text e-mails, PDFs and scans.',
          ],
        },
      ],
    },
    {
      id: 'who-ai-business-process-automation-is-for',
      heading: 'Who AI business process automation is for',
      blocks: [
        {
          type: 'p',
          content: [
            'Companies whose teams spend hours every week on the same office work: reading e-mails, retyping orders and invoices, checking documents against each other or copying data between systems. It fits best when three things are true:',
          ],
        },
        {
          type: 'ul',
          items: [
            ['The process runs every day or week, and one person on your side owns it.'],
            ['The work arrives as e-mails, PDFs, scans or spreadsheets.'],
            ['A person can check the result, and your team already agrees how the process should run.'],
          ],
        },
        { type: 'p', content: ['The sector matters less than the process. Typical areas:'] },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Purchasing, finance and accounting:' },
              ' orders, supplier invoices, delivery notes and data entry.',
            ],
            [
              { strong: 'Sales and customer service:' },
              ' requests, replies and CRM updates.',
            ],
            [
              { strong: 'Logistics and warehousing:' },
              ' delivery notes, CMR and packing lists, also in other languages.',
            ],
            [
              { strong: 'Quality control:' },
              ' certificates and other documents that must agree with the order.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'If your systems already exchange structured data through an API, plain integration without AI may be the simpler answer, and we will tell you so.',
          ],
        },
      ],
    },
    {
      id: 'how-we-automate-business-processes-with-ai',
      heading: 'How we automate business processes with AI',
      blocks: [
        {
          type: 'ol',
          items: [
            [
              { strong: 'Find the use case.' },
              ' Workshops with your team, a look at your data and systems, and a shortlist ranked by value and effort. We map the process and pick the steps where AI saves the most time.',
            ],
            [
              { strong: 'Prove it with a prototype.' },
              ' A working proof of concept on your own data, tested with the people who will use it.',
            ],
            [
              { strong: 'Build for production.' },
              ' Integration with your systems (e-mail, CRM, ERP, accounting software or spreadsheets), evaluations and tests, monitoring, and approval steps where people need them.',
            ],
            [
              { strong: 'Hand over and improve.' },
              ' Training for the people who use it, documentation, and measured results that show what to automate next.',
            ],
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
              ' Online, in Lithuanian or English: you describe the process that takes your team the most time, and we look at whether AI fits it.',
            ],
            [
              { strong: 'One sample set.' },
              ' We sign a non-disclosure agreement, then you send a few typical e-mails, orders or invoices from that process.',
            ],
            [
              { strong: 'A written note.' },
              ' We describe how AI would handle that set: which steps it would prepare, which stay on fixed rules and which a named person would approve.',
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
          content: ['The pilot tests the automation on one process before you commit to more:'],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'One process, one owner.' },
              ' We take one process from start to finish, with one person on your side who knows it and decides on changes.',
            ],
            [
              { strong: 'A baseline first.' },
              ' Before anything changes, we record time per item, turnaround, corrections and exceptions, so the results can be compared.',
            ],
            [
              { strong: 'Your own data.' },
              ' A first working prototype on your real cases usually takes a few weeks, connected only to the systems the process needs.',
            ],
            [
              { strong: 'Tested with your team.' },
              ' The automation first makes suggestions while people work as usual; once its results hold, it runs on live cases with the approval steps in place.',
            ],
            [
              { strong: 'A decision on measured results.' },
              ' You see the same numbers as before, including the time people spent checking, and decide whether to scale it, adjust it or stop.',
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
              'A process map agreed with your team: which steps run on fixed rules, which AI prepares and which a named person approves.',
            ],
            [
              'The working automation inside your tools, connected only to the systems and data the process needs.',
            ],
            [
              'A log of every action, evaluation sets that test the AI steps before release, and quality and cost tracking in production.',
            ],
            [
              'Documentation, training and measured results on your own data.',
            ],
            ['Maintenance and improvement after launch, if you want them.'],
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
              'People stay in control: a named person approves the steps that matter, and every action is logged.',
            ],
            [
              'We sign a non-disclosure agreement before we receive code or data. We ask only for the access the process needs and, where the work allows, read-only access or a sanitised export.',
            ],
            [
              'Where we handle personal data for you, we act as your processor under a data processing agreement (GDPR Article 28).',
            ],
            [
              'When your data must stay in-house, the AI steps can run on open models on your own infrastructure.',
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
              ': agents that act inside your systems.',
            ],
            [
              { link: 'AI document checking and data extraction', href: '/services/document-checking' },
              ': documents checked against each other or your rules.',
            ],
            [
              { link: 'AI invoice processing and checking', href: '/services/invoice-checking' },
              ': supplier invoice data, VAT number, duplicates, totals and the purchase order.',
            ],
            [
              { link: 'AI consultancy: adoption, strategy and training', href: '/services/ai-strategy' },
              ': which processes to automate first.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'See ',
            { link: 'all services', href: '/services' },
            ', including AI products and software engineering services, or ',
            { link: 'contact us', href: '/contact' },
            '. Further reading: ',
            {
              link: 'which processes to automate with AI first',
              href: '/blog/ai-business-process-automation',
            },
            ', ',
            { link: 'data security for AI', href: '/blog/data-security-for-ai' },
            ' and ',
            { link: 'how companies in Lithuania use AI', href: '/blog/ai-adoption-lithuania' },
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
        question: 'Who provides AI business process automation services in Lithuania?',
        answer: 'Maxwell Software Solutions (Maxwell software solutions, MB, company code 307462076), an AI software company in Vilnius, builds AI business process automation for companies across Lithuania and the EU. We work remotely in Lithuanian and English: calls are online and, once a non-disclosure agreement is signed, documents can be sent by e-mail, so no visits are needed.',
      },
      {
        question: 'Which business processes can you automate with AI?',
        answer: 'We automate office processes that repeat often and include steps that need reading or judgement, such as handling e-mails and requests, order entry, invoice matching and data entry from documents. A good first process runs every day or week and has a result a person can check.',
      },
      {
        question: 'Do we need to replace our current systems?',
        answer: 'Usually not. We build the automation into the tools your team already uses, such as e-mail, CRM, ERP, accounting software or spreadsheets. If your software has to change first, a code and AI readiness audit shows what to fix before AI goes in.',
      },
      {
        question: 'How long does it take to automate a process with AI?',
        answer: 'A first working prototype on your own data usually takes a few weeks. How long the full build takes depends on how many systems the automation connects to, and we agree the stages and dates in the written proposal.',
      },
      {
        question: 'How much does AI business process automation cost?',
        answer: 'It depends on the scope: how many systems the automation connects to, what data it handles and how much has to be built new. The first call and a written note on one sample set are free; the pilot is paid. A sample set can be a few typical e-mails, orders or invoices. Before any paid work starts, you get a written proposal with the scope and the price.',
      },
      {
        question: 'What if the AI makes a mistake?',
        answer: 'It can happen, so the AI approves nothing important on its own: it prepares the work, a named person approves the steps that matter, and every action is logged. Before release we test the AI steps with evaluation sets, and in production we track their quality.',
      },
      {
        question: 'How do you handle our data and the GDPR?',
        answer: 'We sign a non-disclosure agreement before we receive code or data, and we ask only for the access the process needs. Where we handle personal data for you, we act as your processor under a data processing agreement (GDPR Article 28).',
      },
    ],
  },
  cta: {
    id: 'start-with-one-process',
    heading: 'Start with one process',
    blocks: [
      {
        type: 'p',
        content: [
          { link: 'Contact us', href: '/contact' },
          ' with the process that takes your team the most time, and we will look at where AI could help and where your people keep the decisions. The first call and a written note on one sample set are free; the pilot is paid.',
        ],
      },
    ],
  },
};

export default content;

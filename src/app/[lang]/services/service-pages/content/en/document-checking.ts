import type { ServicePageContent } from '../../types';

/**
 * English text of /services/document-checking, converted word for word on 10 Dec 2026 from the
 * reviewed Markdown marketing/seo-2026-12/content/services/document-checking/en.md (front matter and body).
 */
const content: ServicePageContent = {
  slug: 'document-checking',
  lang: 'en',
  h1: 'AI document checking and data extraction in Lithuania and the EU',
  metaTitle: 'AI Document Checking and Data Extraction',
  metaDescription: 'AI document checking and data extraction for invoices, delivery notes and CMR: AI flags the differences it finds for a named person to approve or reject.',
  primaryKeyword: 'AI document checking',
  intro: [
    [
      'AI document checking compares your invoices, delivery notes, CMR, contracts, drawings and certificates with each other or with your lists and rules, and flags the differences it finds. Maxwell Software Solutions, based in Vilnius, builds it for companies in Lithuania and across the EU, together with data extraction into your accounting software, ERP or spreadsheets. Your team gets each checked set back with the differences found, and a named person approves or rejects every flagged line.',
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
            'Typical solutions, each built around documents your team now checks or retypes by hand:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Shipment checks:' },
              ' the invoice against the delivery note, CMR consignment note and packing list, by quantity, weight, product code, recipient and date.',
            ],
            [
              { strong: 'Drawing checks:' },
              ' drawing positions against the parts list or the order, by quantity, material and marking.',
            ],
            [
              { strong: 'Certificate checks:' },
              ' quality and material certificates against the delivery, by batch, product, standard and expiry date.',
            ],
            [
              { strong: 'Checks against your lists:' },
              ' contracts, orders and invoices compared with your own lists and rules, for example a list of approved suppliers or product codes.',
            ],
            [
              { strong: 'Data extraction from documents:' },
              ' the data from orders, invoices and other PDFs or scans entered into your accounting software, ERP or spreadsheets.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Documents can be PDF files or scans, in different languages, for example CMR and packing lists from foreign suppliers. Steps that always follow the same rules we automate with ordinary tools; AI takes the reading and comparing that need judgement.',
          ],
        },
      ],
    },
    {
      id: 'how-ai-document-checking-works',
      heading: 'How AI document checking works',
      blocks: [
        { type: 'p', content: ['Our four steps, applied to your documents:'] },
        {
          type: 'ol',
          items: [
            [
              { strong: 'Find the use case.' },
              ' With your team we look at a sample set of your documents, the lists and rules they must match and the systems the data must reach, and rank the checks by value and effort.',
            ],
            [
              { strong: 'Prove it with a prototype.' },
              ' A working check on your own documents, tested with the people who will approve its results, before you decide on the full build.',
            ],
            [
              { strong: 'Build for production.' },
              ' Integration with your e-mail, ERP, accounting software or spreadsheets, evaluations and tests, monitoring, and approval steps where people need them.',
            ],
            [
              { strong: 'Hand over and improve.' },
              ' Training for the people who review the flagged lines, documentation, and measured results to decide which documents come next.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Before any paid work starts, you get a written proposal with the scope and the price.',
          ],
        },
        {
          type: 'figure',
          src: '/images/services/ai-shipment-check-invoice-delivery-note-packing-list.webp',
          width: 1080,
          height: 810,
          alt: 'AI shipment check screen in Lithuanian: invoice, delivery note and packing list side by side, with the gross weight row marked in red',
          caption: 'A real run on sample documents: the AI compared an invoice, a delivery note and a packing list and flagged one difference, the gross weight (1,214\u00a0kg against 1,240\u00a0kg). A person approves or rejects each line.',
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
              'The checks, and data extraction if you need it, built into the tools you already use.',
            ],
            [
              'Each checked set back with the differences found, showing which documents and values differ.',
            ],
            [
              'Approval steps for a named person, and a log of every action the AI takes.',
            ],
            [
              'Testing with evaluation sets before release, and quality and cost tracking in production.',
            ],
            ['Documentation and training for the people who use it.'],
            ['Maintenance and improvement after launch, if you want them.'],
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
            'Document checking helps wherever documents from different sources must agree, for example in purchasing, finance, logistics, warehousing, manufacturing and quality control. Data extraction is for teams that still type orders and invoices into the ERP or accounting software by hand. Both suit small and mid-sized companies as well as larger teams in any sector. We are in Vilnius and work remotely, in Lithuanian and English, so no visits are needed.',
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
              'The AI approves nothing on its own: a named person approves or rejects every flagged line.',
            ],
            [
              'We sign a non-disclosure agreement before we receive your documents or data.',
            ],
            [
              'We ask only for the access the task needs and, where the work allows, for read-only access or a sanitised export.',
            ],
            [
              'Where we handle personal data for you, we act as your processor under a data processing agreement (GDPR Article 28).',
            ],
            [
              'When your data must stay in-house, we can build on open models that run on your own infrastructure.',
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
              { link: 'AI invoice processing and checking', href: '/services/invoice-checking' },
              ': supplier invoice data, VAT number, duplicates, totals and the purchase order.',
            ],
            [
              { link: 'Business process automation with AI', href: '/services/process-automation' },
              ': the whole process around your documents, from e-mail to ERP.',
            ],
            [
              { link: 'Custom AI agents for business', href: '/services/ai-agents' },
              ': agents that act inside your CRM, ERP and document storage.',
            ],
            [
              { link: 'Custom AI solutions', href: '/services/custom-ai-solutions' },
              ': AI built around one business problem.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Document checking is one part of our offer: see ',
            { link: 'all services', href: '/services' },
            ', from AI strategy and AI products to software engineering, or ',
            { link: 'contact us', href: '/contact' },
            '. Further reading: ',
            {
              link: 'which processes to automate first with AI',
              href: '/blog/ai-business-process-automation',
            },
            ' and ',
            { link: 'data security for AI under the GDPR', href: '/blog/data-security-for-ai' },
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
        question: 'What is the difference between document checking and data extraction?',
        answer: 'Data extraction reads a document and enters its data into your systems, for example a supplier invoice into your ERP. Document checking compares documents with each other or with your lists and rules and flags the differences it finds, for example a larger quantity on the invoice than on the delivery note. Both use the same reading step, so one solution can do both.',
      },
      {
        question: 'Can the AI make mistakes? Who approves the results?',
        answer: 'It can, so it approves nothing on its own. A named person approves or rejects every flagged line, and every action is logged, so you can see what the AI did and when. Before release we test the checks with evaluation sets, like any other code.',
      },
      {
        question: 'What about personal data in our documents?',
        answer: 'If the documents contain personal data that the check does not need, black it out before you send them. We sign a non-disclosure agreement before we receive your documents. Where we handle personal data for you, we act as your processor under a data processing agreement (GDPR Article 28).',
      },
      {
        question: 'How long does it take to build a document checking solution?',
        answer: 'A first working prototype on your own documents usually takes a few weeks. How long the full build takes depends on how many systems it connects to, and we agree the stages and dates in the written proposal.',
      },
      {
        question: 'How much does a document checking solution cost?',
        answer: 'It depends on the scope: how many systems the solution connects to, what kinds of documents it handles and how much has to be built new. The first call and a written note on one sample set are free; the pilot is paid. Before any paid work starts, you get a written proposal with the scope and the price.',
      },
      {
        question: 'Is AI document checking useful for accounting?',
        answer: [
          'Yes. The AI compares invoices with delivery notes, contracts or your own lists, extracts the invoice data and enters it into your accounting software. A named person approves or rejects every flagged line. How incoming supplier invoices are checked and how their data reaches your books and i.SAF is on our ',
          { link: 'AI invoice processing and checking', href: '/services/invoice-checking' },
          ' page.',
        ],
      },
    ],
  },
  cta: {
    id: 'start-with-one-set-of-documents',
    heading: 'Start with one set of documents',
    blocks: [
      {
        type: 'p',
        content: [
          'Tell us through the ',
          { link: 'contact page', href: '/contact' },
          ' which documents your team checks or retypes by hand. We sign a non-disclosure agreement, then you send us one sample set and we describe in writing how AI would check it. The first call and a written note on one sample set are free; the pilot is paid.',
        ],
      },
    ],
  },
};

export default content;

import type { ServicePageContent } from '../../types';

/**
 * English text of /services/ai-product-development, converted word for word on 10 Dec 2026 from the
 * reviewed Markdown marketing/seo-2026-12/content/services/ai-product-development/en.md (front matter and body).
 */
const content: ServicePageContent = {
  slug: 'ai-product-development',
  lang: 'en',
  h1: 'AI product development and prototyping in Lithuania and the EU',
  metaTitle: 'AI Product Development and Prototyping in the EU',
  metaDescription: 'AI product development for companies in Lithuania and the EU: test your idea with a working prototype in weeks, then go live with people approving key steps.',
  primaryKeyword: 'AI product development',
  intro: [
    [
      'AI product development turns a product idea into working software: features built on large language models (LLMs), knowledge assistants and AI integrations for your team or your customers. Maxwell Software Solutions, based in Vilnius, builds them for small, mid-sized and larger companies in Lithuania and across the EU, and works in Lithuanian and English. You test a working prototype on your own data first, usually within a few weeks; when the idea holds, we take it into production with a named person approving the steps that matter.',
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
            'We start from the problem your users have, not from a model. Typical solutions:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Knowledge assistants' },
              ' that answer questions from your own manuals, policies or product information, built with retrieval-augmented generation (RAG).',
            ],
            [
              { strong: 'LLM features in your web application' },
              ', for example search, summaries or drafted replies for your customers.',
            ],
            [
              { strong: 'AI integrations' },
              ' that connect your product or internal tools to the major model providers or to open and local models.',
            ],
            [
              { strong: 'Drafting and checking tools' },
              ' that prepare and check offers, product descriptions or replies for a person to approve.',
            ],
            [
              { strong: 'Prototypes and first versions (MVPs)' },
              ' that test a new idea with real users and real data before a full build.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Ordinary code handles the steps that follow fixed rules; AI takes only the steps that need judgement.',
          ],
        },
      ],
    },
    {
      id: 'how-ai-product-development-works',
      heading: 'How AI product development works',
      blocks: [
        {
          type: 'ol',
          items: [
            [
              { strong: 'Find the use case.' },
              ' Workshops with your team, a look at your data and systems, and a shortlist of product ideas or features ranked by value and effort.',
            ],
            [
              { strong: 'Prove it with a prototype.' },
              ' A working proof of concept on your own data, tested with real users before you decide on the full build.',
            ],
            [
              { strong: 'Build for production.' },
              ' Integration with your systems, tests and evaluation sets, monitoring, staged releases and feature flags, and approval steps where people need them.',
            ],
            [
              { strong: 'Hand over and improve.' },
              ' Documentation and training for your team, and measured results to decide what to build next.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Before any paid work starts, you get a written proposal with the scope and the price.',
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
              'A working prototype on your own data, tested with real users.',
            ],
            [
              'The AI feature or product in production, connected to your systems, with approval steps where people need them.',
            ],
            [
              'Evaluation sets for your AI features, so model and prompt changes are checked before release, like any other code.',
            ],
            [
              'Monitoring of quality, latency and cost, with logs and traces that show each step the AI took.',
            ],
            ['Documentation and training for your team.'],
            ['Maintenance and improvement after launch, if you want them.'],
          ],
        },
      ],
    },
    {
      id: 'where-ai-products-fit',
      heading: 'Where AI products fit',
      blocks: [
        {
          type: 'p',
          content: [
            'AI products help where people spend time searching, reading or writing, and a person can check the result. Typical places:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Product teams' },
              ' adding an AI feature to a web application or a customer portal.',
            ],
            [
              { strong: 'Customer service' },
              ' answering the same questions from manuals, policies and product information.',
            ],
            [
              { strong: 'Internal knowledge' },
              ' spread across documents and shared drives, where an assistant helps staff find answers.',
            ],
            [
              { strong: 'Sales and marketing' },
              ' preparing offers, descriptions and replies for a person to approve.',
            ],
          ],
        },
        { type: 'p', content: ['The sector matters less than a clear product idea.'] },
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
              'People stay in control: a named person approves the steps that matter, and every action the AI takes is logged.',
            ],
            [
              'We sign a non-disclosure agreement before we receive code or data and ask only for the access the work needs: where the work allows, read-only access or a sanitised export.',
            ],
            [
              'Passwords, keys and tokens stay out of source code and e-mail.',
            ],
            [
              'Where we handle personal data for you, we act as your processor under a data processing agreement (GDPR Article 28).',
            ],
            [
              'When your data must stay in-house, the product can use open models that run on your own infrastructure.',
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
              ': AI built around one business problem.',
            ],
            [
              { link: 'Custom AI agents for business', href: '/services/ai-agents' },
              ': agents that read, decide and act inside your CRM, ERP, documents and ticketing.',
            ],
            [
              { link: 'AI consultancy: adoption, strategy and training', href: '/services/ai-strategy' },
              ': which idea to build first, a roadmap and training for your team.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'See ',
            { link: 'all services', href: '/services' },
            ', from process automation and document checking to software engineering, or ',
            { link: 'contact us', href: '/contact' },
            '. Further reading: ',
            { link: 'how to give AI the right context', href: '/blog/ai-context-engineering' },
            ' and ',
            { link: 'how to monitor AI in production', href: '/blog/datadog-ai-security-monitoring' },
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
        question: 'How long does AI prototype development take?',
        answer: 'A first working prototype on your own data usually takes a few weeks, and a clearly scoped prototype can also run as a fixed 2-week sprint. How long the full build takes depends on how many systems the product connects to. We agree the stages and dates in the written proposal.',
      },
      {
        question: 'How much does AI product development cost?',
        answer: 'It depends on the scope: how many systems the product connects to, what data it handles and how much has to be built new. The first call and a written note on one sample set are free; the pilot is paid. A sample set can be a few typical documents or questions the product would handle. Before any paid work starts, you get a written proposal with the scope and the price.',
      },
      {
        question: 'Can you add AI features to our existing software?',
        answer: 'Yes. Besides new products, we add AI features to the software you already run, such as your web application. For existing software, the first step can include a code and AI readiness audit, which shows what to fix before AI goes in.',
      },
      {
        question: 'Which AI models do you use, and can our data stay in-house?',
        answer: 'We build on the major model providers or, when your data must stay in-house, on open models that run on your own infrastructure. For each step we pick the model on how it actually performs, not on how popular it is: our in-house platform runs our own work across several models and checks the results.',
      },
      {
        question: 'Who stays in control of what the AI does?',
        answer: 'Your people do. AI can make mistakes, so it approves nothing important on its own: a named person approves the steps that matter, and every action is logged. Before release we test AI features with evaluation sets, like any other code.',
      },
    ],
  },
  cta: {
    id: 'start-with-one-product-idea',
    heading: 'Start with one product idea',
    blocks: [
      {
        type: 'p',
        content: [
          'Tell us about the product or feature you have in mind through the ',
          { link: 'contact page', href: '/contact' },
          ', and in the first call we look at fit, goals and the fastest path to a working prototype. The first call and a written note on one sample set are free; the pilot is paid.',
        ],
      },
    ],
  },
};

export default content;

import type { ServicePageContent } from '../../types';

/**
 * English text of /services/ai-training, written on 18 Dec 2026 after the Lithuanian version. The training facts are
 * the owner's of that day (trainer, live online by video call, the two formats, the four topics); every other fact is
 * one the site already states (the AI Act sentence as in the working with AI and AI use policy posts). No prices,
 * dates, language of delivery, group size, certificates or promised results.
 */
const content: ServicePageContent = {
  slug: 'ai-training',
  lang: 'en',
  h1: 'AI training for companies: staff, managers and teams',
  metaTitle: 'AI Training for Companies: Employees and Managers',
  metaDescription: 'AI training for companies, live online: safe use of AI at work, company AI rules, AI for managers and hands-on practice, in a 2-hour or half-day format.',
  primaryKeyword: 'AI training for companies',
  intro: [
    [
      'Our AI training for companies is taught by Mantas Maxwell Brasiunas, founder of Maxwell Software Solutions. It runs live online, by video call, in two formats: a 2-hour session for all staff and a half-day workshop for managers or one team. We cover how to use AI safely at work, how to build your company\'s AI rules and where AI pays off, and in the hands-on part, one of your teams practises on its own tasks.',
    ],
  ],
  sections: [
    {
      id: 'how-the-training-works',
      heading: 'How the training works',
      blocks: [
        {
          type: 'p',
          content: [
            'The training is taught by ',
            { link: 'Mantas Maxwell Brasiunas', href: '/about' },
            ', founder of Maxwell Software Solutions. He is also the author of our ',
            { link: 'articles on AI', href: '/blog' },
            '.',
          ],
        },
        {
          type: 'p',
          content: [
            'It runs live online, by video call, so no visit is needed. It can go with an AI adoption strategy or stand on its own. You can choose one of two formats:',
          ],
        },
        {
          type: 'ul',
          items: [
            [{ strong: 'A 2-hour session' }, ' for all staff.'],
            [{ strong: 'A half-day workshop' }, ' for managers or one team.'],
          ],
        },
      ],
    },
    {
      id: 'safe-use-of-ai-at-work',
      heading: 'Safe use of AI at work',
      blocks: [
        {
          type: 'p',
          content: ['This topic is about everyday work with AI tools:'],
        },
        {
          type: 'ul',
          items: [
            ['What the tools can and cannot do.'],
            ['How to check their answers.'],
            ['Which data never goes into them.'],
          ],
        },
        {
          type: 'p',
          content: [
            'For example, our AI use policy template says that passwords and access keys never go into an AI tool, and that internal information, personal data and confidential information go only into the tools the list allows for them, and only as much as the task needs.',
          ],
        },
        {
          type: 'p',
          content: [
            'Further reading on our blog: ',
            { link: 'how to use AI at work', href: '/blog/working-with-ai' },
            ' and ',
            { link: 'data security for AI', href: '/blog/data-security-for-ai' },
            '.',
          ],
        },
      ],
    },
    {
      id: 'company-ai-rules',
      heading: 'Company AI rules',
      blocks: [
        {
          type: 'p',
          content: [
            'In this topic, your company\'s AI rules are built with our free ',
            { link: 'AI use policy template', href: '/blog/ai-use-policy' },
            ': ten rules with examples that you can copy or download as a Word file and adapt to your company. They cover approved tools, data, checking results, decisions only a person makes, training and incidents. It is a template, not legal advice, so show it to your lawyer or data protection officer before you approve it.',
          ],
        },
        {
          type: 'p',
          content: [
            'The works council step is part of it. If your company in Lithuania employs 20 or more people on average, inform the works council about the policy at least 10 working days before you plan to approve it (Labour Code, Article 206).',
          ],
        },
        {
          type: 'p',
          content: [
            'Rules for using AI are also part of our AI adoption and strategy service: with your team we set who approves what, which data may be used and how results are checked.',
          ],
        },
      ],
    },
    {
      id: 'ai-for-managers-where-ai-pays-off-and-how-to-start',
      heading: 'AI for managers: where AI pays off and how to start',
      blocks: [
        {
          type: 'p',
          content: ['The topic for managers covers three questions:'],
        },
        {
          type: 'ul',
          items: [
            ['Where AI pays off.'],
            ['How to start.'],
            ['Which costs and risks to weigh.'],
          ],
        },
        {
          type: 'p',
          content: [
            'Use cases can come from any department, for example purchasing, finance, sales, customer service, logistics or quality control. Our advice: start with one use case, prove its value, then expand.',
          ],
        },
        {
          type: 'p',
          content: [
            'When you need a fuller plan, the next step can be an ',
            { link: 'AI adoption strategy', href: '/services/ai-strategy' },
            ': a shortlist of use cases ranked by value and effort, a readiness check of your data and systems, and a roadmap.',
          ],
        },
      ],
    },
    {
      id: 'hands-on-practice-on-your-teams-own-tasks',
      heading: 'Hands-on practice on your team\'s own tasks',
      blocks: [
        {
          type: 'p',
          content: [
            'In the hands-on part, we work on one team\'s own tasks, such as accounting or document work. We sign a non-disclosure agreement first, and only then work with real documents.',
          ],
        },
        {
          type: 'p',
          content: [
            'If some of that document work turns out to be worth automating, that is a separate project, for example ',
            { link: 'AI document checking', href: '/services/document-checking' },
            '.',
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
              { link: 'AI adoption and strategy', href: '/services/ai-strategy' },
              ': the use cases worth doing, a readiness check, a roadmap and rules for using AI.',
            ],
            [
              { link: 'AI document checking and data extraction', href: '/services/document-checking' },
              ': AI compares invoices with delivery notes, contracts or your own lists, and a named person approves or rejects every flagged line.',
            ],
            [
              { link: 'Business process automation with AI', href: '/services/process-automation' },
              ': repeating office processes, automated one at a time.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'See ',
            { link: 'all services', href: '/services' },
            ' or ',
            { link: 'contact us', href: '/contact' },
            '. Further reading: ',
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
        question: 'How long is the AI training?',
        answer: 'There are two formats: a 2-hour session for all staff and a half-day workshop for managers or one team.',
      },
      {
        question: 'Does the AI training run online?',
        answer: 'Yes. It runs live online, by video call, so no visit is needed.',
      },
      {
        question: 'Who teaches the AI training?',
        answer: 'Mantas Maxwell Brasiunas, founder of Maxwell Software Solutions. He is also the author of our articles on AI.',
      },
      {
        question: 'Do you run AI training for managers?',
        answer: 'Yes. The half-day workshop is for managers or one team. The topic for managers covers where AI pays off, how to start, and the costs and risks to weigh.',
      },
      {
        question: 'Do you run AI training for accountants?',
        answer: 'Yes. In the hands-on part, we work on one team\'s own tasks, such as accounting or document work. We sign a non-disclosure agreement first, and only then work with real documents.',
      },
      {
        question: 'Can AI make mistakes?',
        answer: 'It can, so the training covers how to check AI answers. Our AI use policy template puts it this way: the employee who uses an AI result is responsible for it, so they check facts and figures against the original source.',
      },
      {
        question: 'Is AI training compulsory under the EU AI Act?',
        answer: 'Under Article 4 of the EU AI Act, training as such is not compulsory, but providers and deployers of AI systems, which include companies whose staff use AI tools at work, must take measures that support the AI literacy of their staff. The European Commission says no certificate is needed. Short, practical training on your own tasks, tools and data rules is a good start.',
      },
      {
        question: 'Can you help us with our company\'s AI use policy?',
        answer: 'Yes. One training topic is your company\'s AI rules: they are built with our free AI use policy template, and the works council step is covered too. Rules for using AI are also part of our AI adoption and strategy service.',
      },
      {
        question: 'How much does AI training cost?',
        answer: 'We do not publish a price list. Before any paid work starts, you get a written proposal with the scope and the price, and paid work starts only when you agree to it. The first call and a written note on one sample set are free; the pilot is paid.',
      },
      {
        question: 'How do we book AI training?',
        answer: 'Book a free 30-minute call or write to admin@maxwellsoftwaresolutions.com. In the call we look at which format suits you.',
      },
    ],
  },
  cta: {
    id: 'ask-about-ai-training-for-your-company',
    heading: 'Ask about AI training for your company',
    blocks: [
      {
        type: 'p',
        content: [
          'Tell us through the ',
          { link: 'contact page', href: '/contact' },
          ' which format suits you and who would take part. The first call and a written note on one sample set are free; the pilot is paid.',
        ],
      },
    ],
  },
};

export default content;

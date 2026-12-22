import type { ServicePageContent } from '../../types';

/**
 * English text of /services/ai-training, written on 18 Dec 2026 after the Lithuanian version and revised the same day
 * after three rounds of Lithuanian, legal and editor checks. The training facts are the owner's of 18 Dec: trainer,
 * live online on the client's own video platform, Lithuanian or English, the three formats and what each covers, no
 * fixed group size, the tools, the slides, template and attendance list, no recording unless agreed, and only the
 * first call free on this page (training has no sample set or pilot). Every other fact is one the site already states,
 * most of it in the same words. No prices, dates or lead time, no promised results, and the attendance list is never
 * called a legal requirement.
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
      'Our AI training for companies is taught by Mantas Maxwell Brasiunas, one of our founders and an AI software engineer. It runs live online, by video call, in Lithuanian or English, in these formats:',
    ],
  ],
  introList: [
    [{ strong: 'AI training for employees:' }, ' a 2-hour session for all staff on safe use of AI at work and what your company\'s AI rules mean for them.'],
    [
      { strong: 'Workshop for managers:' },
      ' half a day. We cover where AI pays off, how to start and which costs and risks to weigh. We work on your company\'s AI rules with our template and discuss how to inform and consult the works council.',
    ],
    [{ strong: 'Workshop for one team:' }, ' half a day of hands-on practice on the team\'s own tasks, such as accounting or document work.'],
  ],
  sections: [
    {
      id: 'how-the-training-works',
      heading: 'How the training works',
      blocks: [
        {
          type: 'ol',
          items: [
            [
              { strong: 'Free 30-minute call.' },
              ' We look at which format and language suit you, how many people would take part and which AI tools they use.',
            ],
            [
              { strong: 'Written proposal.' },
              ' You get the scope and the price in writing, and paid work starts only when you agree to it.',
            ],
            [
              { strong: 'Non-disclosure agreement.' },
              ' If the workshop for one team uses real documents, we sign it first.',
            ],
            [
              { strong: 'The training.' },
              ' ',
              { link: 'Mantas Maxwell Brasiunas', href: '/about' },
              ', founder and AI software engineer, runs it live online, on the video call platform you use, in the format you chose.',
            ],
          ],
        },
      ],
    },
    {
      id: 'ai-literacy-and-the-eu-ai-act',
      heading: 'AI literacy and the EU AI Act',
      blocks: [
        {
          type: 'p',
          content: [
            'Since 2 February 2025, Article 4 of the EU AI Act has required providers and deployers of AI systems, which include companies whose staff use AI tools at work, to take ',
            { link: 'AI literacy', href: '/ai-glossary#ai-literacy' },
            ' measures. Since the July 2026 amendment, providers and deployers do not have to guarantee any specific level of AI literacy. Training as such is not compulsory and no record of it is prescribed.',
          ],
        },
        {
          type: 'p',
          content: [
            'The ',
            { link: 'European Commission', href: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers' },
            ' says the duty applies even to a company whose employees use ChatGPT to write advertising text or translate, that no certificate is needed and that organisations can keep an internal record. It also says national market surveillance authorities have been responsible for supervising and enforcing the duty since 2 August 2026. Lithuania\'s ',
            { link: 'Law No XV-1250', href: 'https://www.e-tar.lt/portal/lt/legalAct/e2429c72e1c111f1ab45d33e859b1b3f' },
            ' (in Lithuanian), in force since 1 December 2026, names market surveillance authorities but does not say which of them supervises this duty. The duty still applies, and anyone with grounds to believe the AI Act has been breached can complain to a market surveillance authority (Article 14 of the law). Our guide ',
            { link: 'EU AI Act for Companies: What You Actually Need to Do', href: '/blog/ai-act-for-companies' },
            ' explains whether a fine is possible.',
          ],
        },
        {
          type: 'p',
          content: [
            'Training is good practice: Lithuania\'s ',
            { link: 'Communications Regulatory Authority (RRT)', href: 'https://rrt.lt/veiklos-sritys/skaitmenine-erdve/di-informacija/di-veiklos-vykdytojams' },
            ' advises organising it, and the ',
            { link: 'National Cyber Security Centre (NKSC)', href: 'https://www.nksc.lt/doc/biuleteniai/R7-leidinys.pdf' },
            ' suggests repeating it at least once a year (both sources in Lithuanian). Rule 7 of our AI use policy template says that before using AI tools, an employee takes a short training session on the policy, typical AI mistakes and the data rules, and that the training runs at least once a year with a record of who attended. Short, practical training on your own tasks, tools and data rules is a good start.',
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
          content: [
            'We work with the AI tools your company uses or has approved, such as ChatGPT, Microsoft Copilot or Gemini. In the 2-hour session for all staff we cover:',
          ],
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
            'For example, our AI use policy template says that passwords and access keys never go into an AI tool, and that internal information, personal data and confidential information go only into the tools the list of approved AI tools allows for them, and only as much as the task needs.',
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
            'In the 2-hour session, staff learn what your company\'s AI rules mean for them, or the rules of our free ',
            { link: 'AI use policy template', href: '/blog/ai-use-policy' },
            ' if you have none yet. In the workshop for managers, we work on writing your company\'s rules with the template, including how to inform and consult the works council.',
          ],
        },
        {
          type: 'p',
          content: [
            'The template has ten rules with examples, and you can copy it or download it as a Word file and adapt it to your company. The rules cover approved tools, data, checking results, decisions only a person makes, training and incidents. It is a template, not legal advice, so show it to your lawyer or data protection officer before you approve it.',
          ],
        },
        {
          type: 'p',
          content: [
            'If your company in Lithuania employs 20 or more people on average, inform the works council about the policy at least 10 working days before you plan to approve it and, if the council demands it, consult it (Labour Code, Article 206). In that case, allow about a month between informing the council and approving the policy. Our AI use policy post gives ',
            { link: 'the works council steps for Lithuania', href: '/blog/ai-use-policy#before-it-takes-effect-in-lithuania-works-council-and-publication' },
            ', with their deadlines, including what to do if there is no works council.',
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
          content: ['In the workshop for managers we cover where AI pays off, how to start, and which costs and risks to weigh.'],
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
            'In the half-day workshop for one team, we work on that team\'s own tasks, such as accounting or document work. We sign a non-disclosure agreement first, and only then work with real documents. If the documents contain personal data that the task does not need, black it out before you share them. Where we handle personal data for you, we act as your processor under a data processing agreement (GDPR Article 28).',
          ],
        },
      ],
    },
    {
      id: 'what-you-get-from-the-training',
      heading: 'What you get from the training',
      blocks: [
        {
          type: 'ul',
          items: [
            ['Participants get the slides and our AI use policy template as a Word file.'],
            ['Your company gets an attendance list it can keep as a record of its AI literacy measures.'],
          ],
        },
        {
          type: 'p',
          content: ['We do not record the training unless we agree on it with you in advance and everyone taking part is told before it starts.'],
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
            'The training suits a company where staff already use AI tools on their own and you want shared rules, where you are about to approve a list of AI tools or an AI use policy, or where one team, for example accounting, wants to try AI on its own work. You can book it on its own or together with an AI adoption strategy.',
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
        answer: 'There are three formats: a 2-hour session for all staff, a half-day workshop for managers and a half-day workshop for one team.',
      },
      {
        question: 'How many people can take part?',
        answer: 'There is no fixed limit: we agree the group size in the first call. The 2-hour session can be repeated for more groups.',
      },
      {
        question: 'Does the AI training run online?',
        answer: 'Yes. It runs live online, in Lithuanian or English, on the video call platform you use, so no visit is needed.',
      },
      {
        question: 'Do you run AI training for managers?',
        answer: 'Yes. The half-day workshop for managers covers where AI pays off, how to start and which costs and risks to weigh, and we work on writing your company\'s AI rules with our template.',
      },
      {
        question: 'Can AI make mistakes?',
        answer: 'It can, so the training covers how to check AI answers. Our AI use policy template puts it this way: the employee who uses an AI result is responsible for it, so they check facts and figures against the original source.',
      },
      {
        question: 'Is AI training compulsory under the EU AI Act?',
        answer: 'Under Article 4 of the EU AI Act, training as such is not compulsory, but providers and deployers of AI systems, which include companies whose staff use AI tools at work, must take measures that support the development of their staff\'s AI literacy (as of December 2026).',
      },
      {
        question: 'Do we need a certificate, and what should we keep on file?',
        answer: [
          'No. The ',
          { link: 'European Commission', href: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers' },
          ' says no certificate is needed and organisations can keep an internal record of the training. Our AI use policy template asks for a record of who attended, and we give your company an attendance list.',
        ],
      },
      {
        question: 'Can you help us with our company\'s AI use policy?',
        answer: 'Yes. In the half-day workshop for managers, we work on writing your company\'s AI rules with our free AI use policy template, including how to inform and consult the works council. Rules for using AI are also part of our AI adoption and strategy service.',
      },
      {
        question: 'How much does AI training cost?',
        answer: 'We do not publish prices for training. Before any paid work starts, you get a written proposal with the scope and the price, and paid work starts only when you agree to it. The first call is free.',
      },
      {
        question: 'How do we book AI training?',
        answer: [
          'Book a ',
          { link: 'free 30-minute call', href: '/contact' },
          ' or write to admin@maxwellsoftwaresolutions.com. In the call we look at which format and language suit you.',
        ],
      },
    ],
  },
  cta: {
    id: 'start-with-one-session',
    heading: 'Start with one session',
    blocks: [
      {
        type: 'p',
        content: [
          'Tell us through the ',
          { link: 'contact page', href: '/contact' },
          ' which format and language suit you, how many people would take part and which AI tools they use. The first call is free.',
        ],
      },
    ],
  },
};

export default content;

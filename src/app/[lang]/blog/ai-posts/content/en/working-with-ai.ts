import type { AiPostContent } from '../../types';

/**
 * English text of /blog/working-with-ai, converted word for word on 10 Dec 2026 from the
 * fact-checked, native-reviewed Markdown marketing/seo-2026-12/content/posts/working-with-ai/en.md.
 * The Markdown holds the same text as this file, `keyPoints` included (added 11 Dec 2026: main answers from this text
 * that "In short" does not give); it was brought up to date with the later site changes on 18 Dec 2026.
 * 18 Dec 2026: working with AI agents, asking what is missing before a bigger task, and the AI adoption and strategy
 * service.
 */
const content: AiPostContent = {
  lang: 'en',
  title: 'Working With AI: How to Use AI at Work in Business and Software Teams',
  intro: [
    [
      'Working with AI pays off when you treat an AI assistant as a fast but fallible helper: give it one clear task and the context it needs, check its work in proportion to the risk, and keep a named person responsible for anything important. Research shows real gains on tasks that suit AI and worse results on tasks that do not, so measure the effect in your own team instead of trusting the feeling. Below we explain how to use AI at work in business and software teams, and how to start in a company.',
    ],
  ],
  summary: {
    label: 'In short',
    items: [
      ['Give one clear task at a time, with the context a new colleague would need.'],
      ['Review output in proportion to risk, because AI answers are often almost right.'],
      [
        'Keep human approval for steps that are hard to undo, such as payments, contracts and customer messages.',
      ],
      [
        'Measure before and after. In a 2025 trial, experienced developers using early-2025 AI tools felt faster but were slower.',
      ],
      ['Start small: a few low-risk tasks, a one-page policy, practical training and a baseline.'],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'what-working-with-ai-looks-like-in-practice',
      text: 'What working with AI looks like in practice',
    },
    {
      type: 'p',
      content: [
        'AI assistants work best with text, code and structured data, and they help most when a person can check the result faster than they could produce it alone.',
      ],
    },
    { type: 'h3', id: 'in-business-teams', text: 'In business teams' },
    {
      type: 'ul',
      items: [
        ['Drafting emails, offers and replies from your notes.'],
        ['Summarising long documents, meeting notes or customer feedback.'],
        ['Pulling fields from invoices, contracts or forms into a table.'],
        ['Comparing two versions of a document and listing the changes.'],
        ['Translating between Lithuanian, English and other languages.'],
      ],
    },
    { type: 'h3', id: 'in-software-teams', text: 'In software teams' },
    {
      type: 'p',
      content: [
        'Common uses are explaining unfamiliar code, writing first versions of tests, refactoring, documentation and a first review of changes. The developer who submits the code still owns it, as we explain in ',
        { link: 'AI in software development', href: '/blog/ai-in-software-development' },
        '.',
      ],
    },
    { type: 'h3', id: 'with-ai-agents', text: 'With AI agents' },
    {
      type: 'p',
      content: [
        'AI agents go a step further than chat assistants: they carry out several steps on their own, such as reading a request, looking up a record, updating it and drafting a reply. Working with an agent is closer to delegating to a new colleague: give it a clear goal and only the access the task needs, keep a record of what it does, and approve anything that is hard to undo or leaves the company. We explain how to start in ',
        { link: 'AI agents for business', href: '/blog/ai-agents-for-business' },
        '.',
      ],
    },
    { type: 'h3', id: 'where-ai-is-a-poor-fit', text: 'Where AI is a poor fit' },
    {
      type: 'p',
      content: [
        'Be careful with tasks that need facts the AI does not have, judgement calls with no clear right answer, and work where a small error is costly and hard to spot. The line is not always obvious: in the consulting experiment described below, AI improved results on some tasks and made them worse on another of seemingly similar difficulty. AI can help prepare such work, but a person decides.',
      ],
    },
    {
      type: 'h2',
      id: 'how-to-use-ai-at-work-five-habits-that-matter',
      text: 'How to use AI at work: five habits that matter',
    },
    { type: 'h3', id: '1-give-one-clear-task', text: '1. Give one clear task' },
    {
      type: 'p',
      content: [
        'Say what you need, for whom, in what format and what "done" looks like. Compare "Summarise this contract" with "Summarise this supply contract for our operations manager in ten bullet points: parties, term, payment terms, delivery duties, penalties and termination. Give the clause number for each point and list anything unclear separately." The second version is faster to check and harder to get wrong. Split big jobs into steps and check each step before the next one. Before a bigger task, ask the assistant what is unclear or missing. When an answer misses the mark, improve the brief instead of asking the same question again.',
      ],
    },
    { type: 'p', content: ['A short brief covers most work tasks:'] },
    {
      type: 'ul',
      items: [
        [{ strong: 'Goal:' }, ' what you need and why.'],
        [{ strong: 'Audience:' }, ' who will read or use the result.'],
        [{ strong: 'Input:' }, ' the documents or data to use.'],
        [{ strong: 'Rules:' }, ' definitions, tone, limits and anything to avoid.'],
        [{ strong: 'Format:' }, ' length, structure and language.'],
        [
          { strong: 'Check:' },
          ' how you will know it is right, for example "give the source for every figure".',
        ],
      ],
    },
    {
      type: 'p',
      content: ["Save briefs that work and share them, so good prompts do not stay in one person's head."],
    },
    { type: 'h3', id: '2-provide-good-context', text: '2. Provide good context' },
    {
      type: 'p',
      content: [
        'The assistant does not know your company, your customers or your rules unless you tell it. Add the source document, your definitions, one good example and the rules that apply, and leave out the rest, because long and cluttered input can make answers worse. Our guide to ',
        { link: 'giving AI the right context', href: '/blog/ai-context-engineering' },
        ' goes further. Share only data the tool is approved for: confidential and personal data belong in company-approved tools with business data terms, not in personal accounts.',
      ],
    },
    { type: 'h3', id: '3-review-the-output', text: '3. Review the output' },
    {
      type: 'p',
      content: [
        'Treat every output as a draft. In Stack Overflow\'s 2025 Developer Survey (more than 49,000 responses), the most common frustration with AI tools, cited by 66% of developers, was "AI solutions that are almost right, but not quite", and 45% said debugging AI-generated code is more time-consuming. Match the review to the risk:',
      ],
    },
    {
      type: 'ul',
      items: [
        [{ strong: 'Low risk' }, ' (internal notes, first drafts): a quick read.'],
        [
          { strong: 'Medium risk' },
          ' (anything customers see, figures behind decisions): check facts, numbers and names against the source.',
        ],
        [
          { strong: 'High risk' },
          ' (contracts, payments, personal data, production code): a full review by the responsible person, plus tests or a second check.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'This review time is real work. In its 2026 ROI report, Google\'s DORA research team calls it a "verification tax", one of the reasons it expects a temporary productivity dip early in adoption, and advises organisations to budget for that dip.',
      ],
    },
    {
      type: 'h3',
      id: '4-keep-human-approval-for-important-steps',
      text: '4. Keep human approval for important steps',
    },
    {
      type: 'p',
      content: [
        'Let AI draft and suggest, and ',
        { link: 'let a named person approve', href: '/ai-glossary#human-in-the-loop' },
        " anything hard to undo or touching money, customers, contracts, personal data or live systems. Developers draw a similar line: in Stack Overflow's 2026 survey, 48% trust AI output when they can easily verify it, and fewer than 7% trust it with important work decisions. Keep approvals few and meaningful, or people stop reading them.",
      ],
    },
    { type: 'h3', id: '5-measure-the-results', text: '5. Measure the results' },
    {
      type: 'p',
      content: [
        'Before you change a workflow, record a baseline for each task, then compare the same numbers after a few weeks. Do not rely on how it feels: in the developer trial described below, people felt faster while they were slower. The same DORA report stresses measuring a baseline and calls the early dip a "J-curve": "a temporary productivity dip and period of instability" in early adoption. Simple measures work:',
      ],
    },
    {
      type: 'table',
      head: ['Work', 'Measure before and after'],
      rows: [
        ['Replies and documents', 'Minutes per item, edits needed before sending'],
        ['Data extraction', 'Items per hour, errors found in spot checks'],
        ['Software changes', 'Time from start to release, rework after review, defects found later'],
      ],
    },
    {
      type: 'h2',
      id: 'what-the-evidence-says-about-ai-productivity',
      text: 'What the evidence says about AI productivity',
    },
    {
      type: 'p',
      content: [
        'AI can raise productivity on the right tasks, but effects vary widely and some careful studies found no gain. The most useful results, as of December 2026:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Customer support.' },
          ' A peer-reviewed study of 5,172 support agents found that AI assistance raised issues resolved per hour by 15% on average. Less experienced agents improved most in both speed and quality, while the most experienced saw small gains in speed and small declines in quality.',
        ],
        [
          { strong: 'Consulting.' },
          ' In a preregistered experiment run in 2023 with 758 consultants, those using GPT-4 on tasks inside the frontier of what AI does well completed 12.2% more tasks, worked 25.1% faster and delivered significantly better quality. On a task chosen to be outside that frontier, they were 19% less likely to reach a correct answer than consultants without AI.',
        ],
        [
          { strong: 'Developers.' },
          ' In a 2025 randomised trial by METR, 16 experienced open-source developers worked on 246 real issues in projects they had contributed to for years, with AI allowed or not allowed at random. With early-2025 AI tools they took 19% longer, although they had expected a 24% speedup and afterwards still believed AI had made them 20% faster. METR now marks these results as out of date for current models. Its follow-up with 57 developers pointed to shorter task times, but the uncertainty range still includes a slowdown, and METR calls the new data "an unreliable signal", mainly because more developers now decline to take part rather than work without AI.',
        ],
        [
          { strong: 'Software teams.' },
          " Google's DORA 2025 survey of nearly 5,000 technology professionals found that 90% use AI at work and more than 80% believe it raised their productivity, yet 30% have little or no trust in AI-generated code. DORA calls AI an amplifier that magnifies an organisation's existing strengths and weaknesses; adoption is now linked to higher delivery throughput but still to more delivery instability.",
        ],
        [
          { strong: 'The wider economy.' },
          " A Danish study linking chatbot adoption surveys to national employment records found no measurable effect on earnings or recorded hours two years after ChatGPT's launch, ruling out effects larger than 2%, while employers reorganised work around new tasks such as AI oversight. It is a working paper, not yet peer reviewed.",
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'The practical reading: choose tasks where AI is strong, build in review and measure in your own setting.',
      ],
    },
    { type: 'h2', id: 'pitfalls-to-avoid', text: 'Pitfalls to avoid' },
    {
      type: 'ul',
      items: [
        [{ strong: 'Trusting fluent answers.' }, ' A confident tone says nothing about accuracy.'],
        [
          { strong: 'Counting usage instead of outcomes.' },
          ' Logins show activity. Time saved and errors avoided show value.',
        ],
        [
          { strong: 'Everyone on a different tool.' },
          " Data drifts into personal accounts and good prompts stay in one person's head. DORA counts a clear and communicated AI stance (staff know what is expected of them, which tools are permitted and how the AI policy applies to them) among seven practices that amplify the benefits of AI.",
        ],
        [
          { strong: 'Judging a pilot in week one.' },
          ' Early weeks include learning and extra review, so look at the trend over the whole pilot.',
        ],
        [
          { strong: 'Letting AI replace understanding.' },
          ' Work that nobody on the team understands is a risk, however good it looks.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'how-to-start-in-your-company-seven-steps',
      text: 'How to start in your company: seven steps',
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Name an owner and write a one-page AI policy:' },
          ' approved tools, what data may go into them, what always needs human review and who to ask. You can start from ',
          { link: 'our AI use policy template', href: '/blog/ai-use-policy' },
          '.',
        ],
        [
          { strong: 'Pick three to five tasks' },
          ' that are frequent, low risk and quick to check, in a team that wants the help.',
        ],
        [
          { strong: 'Set up approved business accounts' },
          ' with clear data terms, and a shared brief and example for each task.',
        ],
        [
          { strong: 'Train people on their own tasks' },
          ' in ',
          { link: 'short, practical sessions', href: '/services/ai-training' },
          ', and keep a simple internal record of the training. Under Article 4 of the EU AI Act, training as such is not compulsory and no record of it is prescribed, but providers and deployers of AI systems must take measures that support the AI literacy of their staff. The European Commission says this applies even to a company whose employees use ChatGPT to write advertising text or translate (details in the FAQ below).',
        ],
        [{ strong: 'Record a baseline' }, ' for each task as it runs today.'],
        [
          { strong: 'Run a pilot for a few weeks' },
          ' with a small group, and log the errors the AI caused or caught.',
        ],
        [
          { strong: 'Decide per task:' },
          ' keep, adjust or stop, based on the numbers. Repetitive tasks that work well are candidates for ',
          { link: 'AI business process automation', href: '/blog/ai-business-process-automation' },
          ' with human checkpoints.',
        ],
      ],
    },
    { type: 'h2', id: 'how-we-can-help', text: 'How we can help' },
    {
      type: 'p',
      content: [
        'Maxwell Software Solutions builds custom AI solutions for companies in Lithuania and the EU: AI adoption and strategy, AI agents and automation, business process automation, document checking and data extraction, and AI products. We also offer software engineering services such as code audits, fractional CTO support and development. For a company starting out, our ',
        { link: 'AI adoption and strategy service', href: '/services/ai-strategy' },
        ' covers the use cases worth doing, rules for using AI and staff training. See our ',
        { link: 'services', href: '/services' },
        ' or ',
        { link: 'contact us', href: '/contact' },
        ' to talk through where AI could help your team.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Key points',
    items: [
      'AI assistants work best with text, code and structured data, and help most when a person checks the result faster than they could produce it.',
      'AI is a poor fit where facts are missing, no clear right answer exists, or a small error is costly and hard to spot.',
      'On suitable tasks, AI gains are real: a peer-reviewed study of 5,172 support agents found AI raised issues resolved per hour by 15% on average.',
      'First, name an owner and write a one-page AI policy: approved tools, allowed data, what always needs human review and who to ask.',
      'Since 2 February 2025, the EU AI Act has required AI literacy measures for staff using AI; the European Commission says no certificate is needed.',
    ],
  },
  faq: {
    heading: 'FAQ',
    items: [
      {
        question: 'Does working with AI really make teams more productive?',
        answer: 'It can, on the right tasks. A peer-reviewed study of 5,172 customer-support agents found that AI assistance raised issues resolved per hour by 15% on average. In a 2025 trial, however, experienced developers using early-2025 AI tools took 19% longer while believing they were faster. Measure the effect in your own team before you scale up.',
      },
      {
        question: 'Which tasks should a company give AI first?',
        answer: 'Start with frequent, low-risk tasks that are quick to check, such as drafting emails, summarising documents, extracting fields from forms or writing first versions of tests. Avoid starting where a mistake is costly and hard to spot, such as payments, contracts or live systems.',
      },
      {
        question: 'Which steps should always need human approval?',
        answer: 'Any step that is hard to undo or that affects money, customers, contracts, personal data or live systems. Let AI draft and prepare, and let a named person approve before anything is sent, signed, paid or deployed.',
      },
      {
        question: 'How do we know whether AI is actually helping?',
        answer: "Record a baseline before you change anything, such as time per task, error rate and rework, and compare the same numbers after a few weeks of real use. Expect a temporary dip while people learn and review output, which Google's DORA research calls a J-curve. Judge the result on the numbers, not on how fast the work feels.",
      },
      {
        question: 'Do we need to train staff before using AI at work?',
        answer: [
          'Yes, we recommend it, although training as such is not compulsory under Article 4 of the EU AI Act. Since 2 February 2025 that article has required providers and deployers of AI systems, which include companies whose staff use AI tools at work, to take AI literacy measures. Since the July 2026 amendment, they must take measures that support the development of staff AI literacy, without having to guarantee any specific level. The ',
          { link: 'European Commission', href: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers' },
          " says that no certificate is needed and that national market surveillance authorities have been responsible for supervising and enforcing the duty since 2 August 2026. Lithuania's ",
          { link: 'Law No XV-1250', href: 'https://www.e-tar.lt/portal/lt/legalAct/e2429c72e1c111f1ab45d33e859b1b3f' },
          ' (in Lithuanian), in force since 1 December 2026, names market surveillance authorities but does not say which of them supervises this duty. The duty still applies, and anyone with grounds to believe the AI Act has been breached can complain to a market surveillance authority (Article 14 of the law). Our guide ',
          { link: 'EU AI Act for Companies: What You Actually Need to Do', href: '/blog/ai-act-for-companies' },
          ' explains whether a fine is possible. Short, practical training on your own tasks, tools and data rules is a good start.',
        ],
      },
    ],
  },
  sources: {
    heading: 'Sources',
    note: 'Sources checked on 9 and 22 December 2026.',
    items: [
      {
        title: 'Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity, METR, 10 July 2025',
        url: 'https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/',
      },
      {
        title: 'We are Changing our Developer Productivity Experiment Design, METR, 24 February 2026',
        url: 'https://metr.org/blog/2026-02-24-uplift-update/',
      },
      {
        title: '2025 State of AI-assisted Software Development, DORA (Google Cloud), September 2025',
        url: 'https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf',
      },
      {
        title: 'The ROI of AI-assisted Software Development, DORA (Google Cloud), version 2026.1',
        url: 'https://services.google.com/fh/files/misc/dora-roi-of-ai-assisted-software-development-2026.pdf',
      },
      {
        title: '2025 Developer Survey: AI, Stack Overflow, 2025',
        url: 'https://survey.stackoverflow.co/2025/ai',
      },
      {
        title: 'Stack Overflow Developer Survey 2026: AI data, Stack Overflow, 6 October 2026',
        url: 'https://survey.stackoverflow.co/2026/ai/data',
      },
      {
        title: 'Generative AI at Work, Brynjolfsson, Li and Raymond, Quarterly Journal of Economics 140(2), 2025',
        url: 'https://doi.org/10.1093/qje/qjae044',
      },
      {
        title: "Navigating the Jagged Technological Frontier, Dell'Acqua et al., Organization Science 37(2), March 2026",
        url: 'https://doi.org/10.1287/orsc.2025.21838',
      },
      {
        title: 'Still Waters, Rapid Currents: Early Labor Market Transformation under Generative AI, Humlum and Vestergaard, NBER Working Paper 33777, 2025',
        url: 'https://www.nber.org/papers/w33777',
      },
      {
        title: 'Regulation (EU) 2026/1744 (Digital Omnibus on AI), Official Journal of the European Union, 24 July 2026',
        url: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj',
      },
      {
        title: 'AI Literacy: Questions & Answers, European Commission, last updated 26 November 2026',
        url: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
      },
      {
        title: 'Law of the Republic of Lithuania on the Implementation of the European Union Artificial Intelligence Act, No XV-1250, Register of Legal Acts, 16 November 2026, No 2026-18063 (in Lithuanian)',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/e2429c72e1c111f1ab45d33e859b1b3f',
      },
    ],
  },
};

export default content;

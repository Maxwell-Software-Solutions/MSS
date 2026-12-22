import type { AiPostContent } from '../../types';

/**
 * English text of /blog/ai-business-process-automation, converted word for word on 10 Dec 2026 from the
 * fact-checked, native-reviewed Markdown marketing/seo-2026-12/content/posts/ai-business-process-automation/en.md.
 * One change: the link to /services points at /services/process-automation, the matching service page.
 * Not in the Markdown: `keyPoints` (added 11 Dec 2026): main answers from this text that "In short" does not give.
 * On 17 Dec 2026 the Eurostat figures moved to survey year 2026 (checked by adoption-data.test.ts against the saved
 * tables); the H2 id of that section stays, so links to it keep working.
 * On 18 Dec 2026 (Markdown updated first, then this file): AI against rules and RPA, examples by department, the
 * kinds of tools (each named product checked in its vendor's documentation that day), two questions and the free rule.
 * The Eurostat section stays the second H2: adoption-data.test.ts checks its figures by position.
 */
const content: AiPostContent = {
  lang: 'en',
  title: 'AI Business Process Automation: Which Processes to Automate First',
  intro: [
    [
      'The best place to start with AI business process automation is frequent, repetitive office work built around text: pulling data out of documents, sorting emails and requests, moving data between systems, drafting customer service replies and writing recurring reports. A good first project covers one process with a clear right answer, a measured baseline and a person who approves anything risky. Below we explain how to automate business processes with AI: how it differs from rule-based automation and RPA, which processes and tools to start with, how to measure the result and where people should stay in control.',
    ],
  ],
  summary: {
    label: 'In short',
    items: [
      [
        'Start with one frequent process where mistakes are easy to spot, and use AI only for the steps that need reading or writing.',
      ],
      ['Record a baseline first, then compare time, errors and turnaround after a pilot.'],
      ['A person approves anything hard to undo: payments, refunds, contracts and customer messages.'],
      [
        'Treat incoming emails and documents as untrusted input, and keep the AI step that reads them away from sending, paying or deleting.',
      ],
      [
        'In 2026, 34.7% of Lithuanian companies with 10 or more employees used AI, against 32.5% across the EU (Eurostat).',
      ],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'what-is-ai-business-process-automation',
      text: 'What is AI business process automation?',
    },
    {
      type: 'p',
      content: [
        "AI business process automation uses AI models for the steps that need reading or writing, such as understanding an email, pulling fields from a PDF or drafting a reply, while ordinary software runs the fixed steps around them: fetching files, checking rules, writing to your systems and asking for approval. Language models can handle much of the variation that breaks rule-based automation, such as a new invoice layout or a customer's own wording.",
      ],
    },
    {
      type: 'p',
      content: [
        'Anthropic separates workflows, where models and tools follow predefined code paths, from agents, where models direct their own steps and tool use, and describes agents as suited to open-ended problems where the number of steps is hard to predict. A workflow usually suits a first project because every step is known, testable and easy to log. Our guide to ',
        { link: 'AI agents for business', href: '/blog/ai-agents-for-business' },
        ' explains when an agent is the better fit.',
      ],
    },
    {
      type: 'h3',
      id: 'how-ai-differs-from-rule-based-automation-and-rpa',
      text: 'How AI differs from rule-based automation and RPA',
    },
    {
      type: 'p',
      content: [
        "Classic business process automation runs on fixed rules. A workflow tool moves data between systems, and robotic process automation (RPA) repeats the clicks and keystrokes a person would make in an application. Both are fast and predictable as long as the input looks the way the rules expect. AI takes over the steps that need reading or writing, where rules would fail on a new layout or a customer's own wording.",
      ],
    },
    {
      type: 'table',
      head: ['Aspect', 'Rules and RPA', 'AI steps in the process'],
      rows: [
        ['Input it handles', 'Structured data, fixed forms and screens', 'Emails, PDFs, scans and free text'],
        ['How it decides', 'Rules written in advance', 'A model reads and proposes; rules check the result'],
        ['When the input changes', 'Stops, or needs a new rule', 'Usually copes, but can be wrong with confidence'],
        [
          'How errors show',
          'Usually the case drops out and someone notices',
          'A plausible but wrong value, so checks and review are needed',
        ],
        ['Best for', 'Stable, high-volume steps with structured data', 'Reading, sorting, extracting and drafting'],
      ],
    },
    {
      type: 'p',
      content: [
        'In practice the two work together: AI reads and drafts, rules check the result and route the exceptions, integration code or RPA writes to your systems, and people approve the risky steps.',
      ],
    },
    {
      type: 'h2',
      id: 'where-eu-and-lithuanian-companies-stand-december-2026',
      text: 'Where EU and Lithuanian companies stand in 2026',
    },
    {
      type: 'p',
      content: [
        "According to Eurostat, 32.5% of EU enterprises with 10 or more employees (non-financial business sectors) used at least one AI technology in 2026, up from 19.9% in 2025. Lithuania reached 34.7%, up from 21.3%: a rise of 13.4 percentage points in one year. It ranks 11th of the 27 EU countries, and its lead over the EU figure is at the edge of the survey's margin of error.",
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'By size:' },
          ' 28.8% of small EU companies (10 to 49 employees), 46.4% of medium-sized ones (50 to 249) and 70.8% of large ones (250 or more) used AI. In Lithuania the figures were 30.8%, 46.7% and 71.6%.',
        ],
        [
          { strong: 'By use:' },
          ' the most common AI technology was analysing written language, used by 20.7% of EU enterprises. Among EU companies using AI, the most common purposes were marketing or sales (41.2%) and organising business administration processes or management (40.0%).',
        ],
        [
          { strong: 'Barriers:' },
          ' among EU companies that considered AI but did not use it, 67.4% cited a lack of relevant expertise, 55.0% data protection or privacy concerns and 54.4% unclear legal consequences.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Analysing text is the most common use, and skills, legal clarity and data protection are the main blockers. A small first project with clear rules for data and approvals lets a team build skills and settle the legal and data questions on one process before it scales.',
      ],
    },
    {
      type: 'p',
      content: [
        "The figures in this section are from Eurostat's tables isoc_e_aits, isoc_e_aips and isoc_e_airnus, published on 15 December 2026. The questions on purposes and barriers were optional, so those EU figures cover only the countries that reported on them. Eurostat's news release shows two of these EU figures 0.1 point higher: 20.0% for 2025 and 20.8% for analysing written language in 2026. For more on Lithuania, see our article on ",
        { link: 'AI adoption in Lithuania', href: '/blog/ai-adoption-lithuania' },
        '.',
      ],
    },
    {
      type: 'h2',
      id: 'which-processes-to-automate-with-ai-first',
      text: 'Which processes to automate with AI first',
    },
    {
      type: 'p',
      content: [
        'These five areas tend to work well as first projects because the work is frequent, text-heavy and easy to check.',
      ],
    },
    { type: 'h3', id: 'documents-and-data-extraction', text: 'Documents and data extraction' },
    {
      type: 'p',
      content: [
        'AI reads invoices, purchase orders, contracts and forms and returns the fields you need (supplier, dates, totals, line items, contract terms) in a fixed format. It can also check documents against your rules, for example whether an invoice matches its purchase order. Validation rules, such as totals that must add up or a supplier that must exist in your records, catch obvious extraction errors, and anything uncertain goes to a person. We build this as a service: ',
        { link: 'AI document checking and data extraction', href: '/services/document-checking' },
        '.',
      ],
    },
    { type: 'h3', id: 'email-and-request-triage', text: 'Email and request triage' },
    {
      type: 'p',
      content: [
        "AI reads each message in a shared inbox, labels it (order, complaint, invoice question, spam), extracts details such as customer, order number and urgency, and routes it to the right queue. Treat incoming mail as untrusted. OWASP describes indirect prompt injection, where instructions hidden in outside content such as web pages or files steer the model, and prompt injection is still first in OWASP's LLM Top 10 for 2026.",
      ],
    },
    {
      type: 'p',
      content: [
        'Meta\'s "Agents Rule of Two", which uses an inbox assistant as its example, says that until prompt injection can be reliably detected, an agent should not combine all three of these in one session without supervision such as human approval: untrusted input, access to sensitive systems or private data, and the ability to change things or communicate externally. So let the triage step read, label and route, and put sending, paying and changing records behind separate checks or a person\'s approval.',
      ],
    },
    { type: 'h3', id: 'data-entry-between-systems', text: 'Data entry between systems' },
    {
      type: 'p',
      content: [
        'AI turns emails, PDFs and spreadsheets into structured records for your ERP, CRM or accounting system. Where both systems have an API, plain integration code is simpler and more predictable, so use the model only for messy input. Validate each record before it is written, and log every change so you can trace and undo it.',
      ],
    },
    { type: 'h3', id: 'customer-service-drafts', text: 'Customer service drafts' },
    {
      type: 'p',
      content: [
        'AI drafts replies from your help articles, policies and order data, summarises long ticket histories and translates. A person edits and sends. In a peer-reviewed study of 5,172 customer-support agents, access to an AI assistant raised issues resolved per hour by 15% on average. The largest gains went to less experienced agents, while the most experienced saw small quality declines, one more reason to keep a person in charge of what is sent.',
      ],
    },
    { type: 'h3', id: 'reporting', text: 'Reporting' },
    {
      type: 'p',
      content: [
        'AI turns figures and notes into weekly summaries and management reports that explain what changed. Pull the numbers from your database with ordinary queries and let the model write only the text around them, so it does not calculate or invent figures. The report owner reviews it before it is shared.',
      ],
    },
    { type: 'h3', id: 'examples-by-department', text: 'AI business process automation examples by department' },
    {
      type: 'p',
      content: [
        'The same pattern works across teams. In each case AI prepares the work and a person approves what matters:',
      ],
    },
    {
      type: 'table',
      head: ['Team', 'Process', 'What AI does', 'What a person approves'],
      rows: [
        [
          'Finance and accounting',
          'Supplier invoices',
          'Extracts the fields and matches them with orders and delivery notes',
          'Payments and exceptions',
        ],
        [
          'Purchasing',
          'Order confirmations',
          'Compares confirmed prices, quantities and dates with the order',
          'Changes to the order',
        ],
        [
          'Sales and customer service',
          'Incoming requests',
          'Labels and routes them and drafts replies',
          'Every reply sent to a customer',
        ],
        [
          'Logistics',
          'Delivery notes and CMR',
          'Reads them, also in other languages, and checks them against the order',
          'Discrepancies before goods are booked',
        ],
        [
          'Quality control',
          'Certificates',
          'Checks that each certificate matches the order and its specification',
          'Any mismatch',
        ],
        [
          'Management',
          'Weekly reports',
          'Writes the text around figures taken from your database',
          'The report before it is shared',
        ],
        [
          'IT and back office',
          'Internal requests',
          'Sorts tickets and suggests answers from internal documents',
          'Changes to access rights',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'example-automating-supplier-invoices-with-ai',
      text: 'Example: automating supplier invoices with AI',
    },
    {
      type: 'p',
      content: [
        'Here is how the pieces fit together for supplier invoices, a typical first candidate. Only two steps use AI; the rest is ordinary software and people.',
      ],
    },
    {
      type: 'ol',
      items: [
        [{ strong: 'Capture:' }, ' invoices arrive by email or upload and are stored with a unique ID.'],
        [
          { strong: 'Extract (AI):' },
          ' the model returns supplier, invoice number, dates, totals, VAT and line items in a fixed format. It is told to leave a field empty rather than guess, so gaps fail validation.',
        ],
        [
          { strong: 'Match (AI and rules):' },
          ' the system finds the supplier and purchase order, and the model helps match line items that are worded differently.',
        ],
        [
          { strong: 'Validate (rules):' },
          ' totals add up, the invoice is not a duplicate, and amounts match the order within your tolerance.',
        ],
        [
          { strong: 'Route:' },
          ' invoices that pass every check go to the accounting system as drafts; the rest go to an exception queue with the reason shown.',
        ],
        [{ strong: 'Approve (person):' }, ' a named person approves payment, as before.'],
        [
          { strong: 'Log:' },
          ' every extraction, correction and approval is recorded, which gives you the numbers for measuring the pilot.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'How we build this for your invoices is on our ',
        { link: 'AI invoice processing and checking', href: '/services/invoice-checking' },
        ' page.',
      ],
    },
    { type: 'h2', id: 'how-to-pick-your-first-process', text: 'How to pick your first process' },
    { type: 'p', content: ['Pick a process that scores well on most of these:'] },
    {
      type: 'ul',
      items: [
        [{ strong: 'Volume:' }, ' it runs daily or weekly, so saved minutes add up.'],
        [{ strong: 'A clear right answer:' }, ' two trained people would mostly agree on the result.'],
        [
          { strong: 'Easy to check and fix:' },
          ' a person can verify the output quickly, and mistakes are easy to undo.',
        ],
        [{ strong: 'An owner:' }, ' someone who runs the process today and wants it improved.'],
        [
          { strong: 'A settled process:' },
          ' people already do it the same way; if not, agree on the process before you automate it.',
        ],
        [{ strong: 'Little personal data:' }, ' fewer GDPR questions for a first project.'],
      ],
    },
    {
      type: 'p',
      content: [
        'Avoid starting with decisions about people. AI used for recruitment and other employment decisions, such as software that sorts CVs, is listed as high-risk in Annex III of the EU AI Act. After the July 2026 amendment (Regulation (EU) 2026/1744), the high-risk rules for Annex III systems apply from 2 December 2027 (as of December 2026).',
      ],
    },
    {
      type: 'p',
      content: [
        'Then build the smallest version that works. Anthropic advises "finding the simplest solution possible, and only increasing complexity when needed", and OpenAI\'s agent guide says: "Start small, validate with real users, and grow capabilities over time."',
      ],
    },
    {
      type: 'h2',
      id: 'tools-for-ai-business-process-automation',
      text: 'Tools for AI business process automation',
    },
    {
      type: 'p',
      content: [
        "Four kinds of tools cover most cases, and many projects combine them. The products named below are examples, checked in each vendor's documentation on 18 December 2026; the list is not complete and is not a recommendation.",
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Workflow platforms with AI steps.' },
          ' ',
          { link: 'Microsoft Power Automate', href: 'https://learn.microsoft.com/en-us/ai-builder/prebuilt-invoice-processing' },
          " can use AI Builder's prebuilt invoice model, which lists Lithuanian among its supported languages. ",
          {
            link: 'Zapier',
            href: 'https://help.zapier.com/hc/en-us/articles/45863491098893-Add-tools-to-your-AI-by-Zapier-step',
          },
          ' has an AI by Zapier step whose tools can be set to wait for your approval. ',
          {
            link: 'n8n',
            href: 'https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent',
          },
          ' has an AI Agent node, and you can ',
          { link: 'host it on your own infrastructure', href: 'https://docs.n8n.io/deploy/host-n8n' },
          '. These platforms suit processes whose systems already have ready-made connectors and whose logic is simple.',
        ],
        [
          { strong: 'RPA platforms with document AI.' },
          ' ',
          {
            link: 'UiPath',
            href: 'https://docs.uipath.com/ixp/automation-cloud/latest/overview/faq-capabilities-and-vision',
          },
          ' turns documents and messages into structured data with its IXP service, and ',
          { link: 'Automation Anywhere', href: 'https://docs.automationanywhere.com/r/automation-360/da-introduction' },
          ' extracts data from invoices and other documents with Document Automation and hands exceptions to people. They suit work that runs through older desktop applications without an API.',
        ],
        [
          { strong: 'Document AI services.' },
          ' ',
          {
            link: 'Azure Document Intelligence',
            href: 'https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/prebuilt/invoice?view=doc-intel-4.0.0',
          },
          ' has an invoice model for 27 languages, the Invoice Parser in ',
          { link: 'Google Cloud Document AI', href: 'https://docs.cloud.google.com/document-ai/docs/processors-list' },
          ' lists Lithuanian, Latvian and Estonian among its languages, and ',
          { link: 'Amazon Textract', href: 'https://docs.aws.amazon.com/textract/latest/dg/invoices-receipts.html' },
          ' analyses invoices and receipts. All three return fields and line items as structured data; you still build the workflow, the checks and the approvals around them.',
        ],
        [
          { strong: 'A custom build.' },
          ' Ordinary code runs the fixed steps, a language model reads and drafts, and your own rules check the result. It suits processes that cross several systems, depend on your own business rules or must keep data on your own infrastructure, where open models can run. This is what we build: see ',
          { link: 'how we automate business processes with AI', href: '/services/process-automation' },
          '.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Whichever you choose, check three things first: where the data is processed and whether the vendor offers a data processing agreement (GDPR Article 28), whether every step and decision is logged, and whether approval steps are enforced by the tool itself rather than by an instruction to the model.',
      ],
    },
    { type: 'h2', id: 'how-to-measure-the-results', text: 'How to measure the results' },
    {
      type: 'p',
      content: ['Record a baseline before you change anything, then compare the same numbers after a pilot:'],
    },
    {
      type: 'ul',
      items: [
        [{ strong: 'Human time per item,' }, ' including time spent checking AI output.'],
        [{ strong: 'Turnaround time' }, ' from arrival to done.'],
        [
          { strong: 'Correction rate:' },
          ' how often people change the AI result, plus errors that still slip through.',
        ],
        [{ strong: 'Exception rate:' }, ' the share of items sent to a person.'],
      ],
    },
    {
      type: 'p',
      content: [
        'Google\'s DORA research team gives software teams similar advice in its 2026 report on the return on AI: know your baseline, expect a "J-curve" (a temporary productivity dip and period of instability early in adoption) and count the "verification tax", the time developers spend reviewing AI output. We apply the same logic to business processes: count checking time as a cost, and run the pilot long enough to get past the early adjustment period.',
      ],
    },
    {
      type: 'p',
      content: [
        "Set business targets before the pilot, such as hours saved per month or a shorter turnaround, because time saved by individuals does not automatically show up in company results. In McKinsey's 2026 State of AI survey, 80% of respondents said AI had improved their individual productivity, but only 37% said it had contributed to their organisation's EBIT (earnings before interest and taxes), about the same share as a year earlier.",
      ],
    },
    { type: 'h2', id: 'where-people-stay-in-control', text: 'Where people stay in control' },
    {
      type: 'p',
      content: [
        'Let AI read, sort and draft. A named person approves every step that is hard to undo or that touches money, customers, contracts or personal data.',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Approve the risky steps.' },
          " OpenAI's agent guide says actions that are sensitive, irreversible or high-stakes, such as cancelling orders, authorising large refunds or making payments, should trigger human oversight until confidence in the agent's reliability grows. It also advises handing a case to a person when the system exceeds set limits, for example after repeated failed attempts.",
        ],
        [
          { strong: 'Keep approvals few and meaningful.' },
          " After a year of testing deployed agentic systems, Microsoft's AI Red Team found that getting past the human approval step, for example through consent fatigue, was the most consistently exploited failure mode. It recommends approval requirements that scale with how reversible an action is and how much damage it could do. Ask only where a mistake would matter, log the rest, and send uncertain cases to an exception queue instead of letting the system guess.",
        ],
        [
          { strong: 'Handle personal data properly.' },
          ' Invoices and emails often contain personal data, so the GDPR applies: you need a lawful basis, should use only the data the task needs, and may need a ',
          { link: 'data protection impact assessment (DPIA)', href: '/ai-glossary#dpia' },
          ' before processing that is likely to be high risk. See ',
          { link: 'data security for AI', href: '/blog/data-security-for-ai' },
          '.',
        ],
        [
          { strong: 'Train the people who use it.' },
          ' In a late-2024 OECD survey of more than 5,000 SMEs in seven OECD countries, a third or fewer of generative AI users trained staff or set internal guidelines. In Lithuania, the National Cyber Security Centre (NKSC) has published practical recommendations on using AI safely in organisations (November 2025, in Lithuanian). See ',
          { link: 'working with AI', href: '/blog/working-with-ai' },
          '.',
        ],
        [
          { strong: 'Meet the AI literacy duty.' },
          ' Under the EU AI Act, as amended in July 2026, providers and deployers of AI systems must take measures to support the AI literacy of their staff. The duty has applied since 2 February 2025, and the European Commission confirms it also covers companies whose staff only use AI tools, for example ChatGPT for advertising text or translation. No certificate or specific level is required, and you can keep an internal record of the training you provide.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'how-to-automate-business-processes-with-ai-step-by-step',
      text: 'How to automate business processes with AI, step by step',
    },
    {
      type: 'ol',
      items: [
        [{ strong: 'List repetitive tasks' }, ' with their volume and time per item.'],
        [{ strong: 'Score them' }, ' against the criteria above and pick one process with one owner.'],
        [{ strong: 'Map the process' }, ' as it runs today, including exceptions and approvals.'],
        [{ strong: 'Record a baseline' }, ' for a few weeks.'],
        [
          { strong: 'Set data rules:' },
          ' approved tool, allowed data, processing location and whether a DPIA is needed.',
        ],
        [
          { strong: 'Build a workflow:' },
          ' fixed steps, AI only where needed, validation rules and an exception queue.',
        ],
        [
          { strong: 'Test in shadow mode:' },
          ' the system suggests, people work as usual, and you compare the results.',
        ],
        [{ strong: 'Pilot on live cases' }, ' with approvals in place, then scale, adjust or stop.'],
      ],
    },
    { type: 'h2', id: 'how-we-can-help', text: 'How we can help' },
    {
      type: 'p',
      content: [
        'Maxwell Software Solutions builds custom AI solutions for companies in Lithuania and the EU: business process automation, AI agents and automation, document checking and data extraction, AI adoption and strategy, and AI products. We also offer software engineering services such as code audits, fractional CTO support and development. See our ',
        { link: 'AI business process automation services', href: '/services/process-automation' },
        ', or ',
        { link: 'contact us', href: '/contact' },
        ' to talk through your first process. The first call and a written note on one sample set are free; the pilot is paid.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Key points',
    items: [
      'A good first AI automation process runs often, has a clear right answer and an owner, is easy to check and involves little personal data.',
      'A fixed workflow usually suits a first AI automation project better than an agent, because every step is known, testable and easy to log.',
      'A supplier invoice workflow can use AI in only two steps (extracting fields and matching line items), with ordinary software and people doing the rest.',
      "Set business targets before an AI pilot: in McKinsey's 2026 survey, 80% said AI improved individual productivity, but only 37% said it contributed to EBIT.",
      'Avoid starting AI automation with decisions about people: EU AI Act high-risk rules, for example for CV sorting, apply from 2 December 2027.',
    ],
  },
  faq: {
    heading: 'FAQ',
    items: [
      {
        question: 'Which business processes should we automate with AI first?',
        answer: 'Start with a frequent, text-heavy process where a person can check the result quickly and a mistake is cheap to fix. Good candidates are extracting data from invoices, sorting incoming emails and requests, copying data between systems, drafting customer service replies and writing recurring reports.',
      },
      {
        question: 'What is the difference between AI business process automation and RPA?',
        answer: 'RPA repeats fixed steps, such as the clicks and keystrokes a person makes in an application, so it suits stable, structured work and stops when a layout or wording changes. AI business process automation uses a model for the steps that need reading or writing, such as emails, PDFs and scans, while rules still check the result and people approve the risky steps. Many processes use both.',
      },
      {
        question: 'Should we use an AI agent or a fixed workflow?',
        answer: 'For a first project, usually a fixed workflow: ordinary software runs the known steps and AI handles only the reading and writing. Anthropic describes agents, which direct their own steps and tool use, as suited to open-ended problems where the number of steps is hard to predict.',
      },
      {
        question: 'Which tools are used for AI business process automation?',
        answer: 'Workflow platforms with AI steps, such as Microsoft Power Automate, Zapier or n8n; RPA platforms with document AI, such as UiPath or Automation Anywhere; document AI services from Microsoft, Google or Amazon; or a custom build when the process crosses several systems or the data must stay in-house. Choose by the systems you use, where your data may be processed and how many steps need AI.',
      },
      {
        question: 'How do we measure whether AI automation works?',
        answer: 'Record a baseline before you start: human time per item, turnaround time, correction rate and exception rate. Run a pilot on real cases, compare the same numbers and count the time people spend checking AI output. Plan for a temporary dip in productivity while the team adjusts.',
      },
      {
        question: 'Which steps should people still approve?',
        answer: 'Any step that is hard to undo or that affects money, customers, contracts or personal data, such as payments, refunds, order cancellations and customer messages. Let AI read, sort and draft, and send uncertain cases to a person.',
      },
      {
        question: 'How many companies in the EU and Lithuania use AI?',
        answer: "According to Eurostat, 32.5% of EU enterprises with 10 or more employees used at least one AI technology in 2026, up from 19.9% in 2025. Lithuania was at 34.7%, up from 21.3%. Its lead over the EU is at the edge of the survey's margin of error.",
      },
    ],
  },
  sources: {
    heading: 'Sources',
    items: [
      {
        title: '1 in 3 EU businesses used AI in 2026, Eurostat, 15 December 2026',
        url: 'https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261215-2',
      },
      {
        title: 'Enterprises using AI technologies, by type of AI technology and size class (isoc_e_aits), Eurostat, updated 15 December 2026',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/isoc_e_aits/default/table',
      },
      {
        title: 'Enterprises using AI technologies, by purpose and size class (isoc_e_aips), Eurostat, updated 15 December 2026',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/isoc_e_aips/default/table',
      },
      {
        title: 'Enterprises that have ever considered using AI, by reason of not using it and size class (isoc_e_airnus), Eurostat, updated 15 December 2026',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/isoc_e_airnus/default/table',
      },
      {
        title: 'Use of artificial intelligence in enterprises, Eurostat Statistics Explained, data extracted December 2026',
        url: 'https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Use_of_artificial_intelligence_in_enterprises',
      },
      {
        title: 'Building effective agents, Anthropic, 19 December 2024',
        url: 'https://www.anthropic.com/engineering/building-effective-agents',
      },
      {
        title: 'A practical guide to building agents, OpenAI, April 2025',
        url: 'https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf',
      },
      {
        title: 'LLM01:2025 Prompt Injection, OWASP GenAI Security Project, accessed December 2026',
        url: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/',
      },
      {
        title: 'OWASP GenAI LLM Top 10 2026, OWASP GenAI Security Project, August 2026',
        url: 'https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/',
      },
      {
        title: 'GenAI LLM Top 10 repository (2026 ranking), OWASP GenAI Security Project, GitHub',
        url: 'https://github.com/GenAI-Security-Project/GenAI-LLM-Top10',
      },
      {
        title: 'Agents Rule of Two: A Practical Approach to AI Agent Security, Meta AI, 31 October 2025',
        url: 'https://ai.meta.com/blog/practical-ai-agent-security/',
      },
      {
        title: 'Generative AI at Work, Brynjolfsson, Li and Raymond, Quarterly Journal of Economics, 2025',
        url: 'https://doi.org/10.1093/qje/qjae044',
      },
      {
        title: 'Invoice processing prebuilt AI model, AI Builder, Microsoft Learn, updated 14 January 2026',
        url: 'https://learn.microsoft.com/en-us/ai-builder/prebuilt-invoice-processing',
      },
      {
        title: 'Add tools to your AI by Zapier step, Zapier Help Center, updated 28 October 2026',
        url: 'https://help.zapier.com/hc/en-us/articles/45863491098893-Add-tools-to-your-AI-by-Zapier-step',
      },
      {
        title: 'AI Agent node, n8n Docs, accessed 18 December 2026',
        url: 'https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent',
      },
      {
        title: 'Host n8n, n8n Docs, accessed 18 December 2026',
        url: 'https://docs.n8n.io/deploy/host-n8n',
      },
      {
        title: 'IXP: Capabilities and vision, UiPath Documentation, accessed 18 December 2026',
        url: 'https://docs.uipath.com/ixp/automation-cloud/latest/overview/faq-capabilities-and-vision',
      },
      {
        title: 'Document Automation, Automation 360 documentation, Automation Anywhere, accessed 18 December 2026',
        url: 'https://docs.automationanywhere.com/r/automation-360/da-introduction',
      },
      {
        title: 'Invoice data extraction, Document Intelligence, Microsoft Learn, updated 15 August 2026',
        url: 'https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/prebuilt/invoice?view=doc-intel-4.0.0',
      },
      {
        title: 'Processor list, Document AI, Google Cloud documentation, accessed 18 December 2026',
        url: 'https://docs.cloud.google.com/document-ai/docs/processors-list',
      },
      {
        title: 'Analyzing invoices and receipts, Amazon Textract Developer Guide, AWS, accessed 18 December 2026',
        url: 'https://docs.aws.amazon.com/textract/latest/dg/invoices-receipts.html',
      },
      {
        title: 'ROI of AI-assisted Software Development, DORA (Google Cloud), 2026 (v. 2026.1)',
        url: 'https://services.google.com/fh/files/misc/dora-roi-of-ai-assisted-software-development-2026.pdf',
      },
      {
        title: 'The state of AI in 2026: On the road to ROI, McKinsey & Company, August 2026',
        url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai',
      },
      {
        title: 'Updating the taxonomy of failure modes in agentic AI systems: What a year of red teaming taught us, Microsoft Security Blog, 4 June 2026',
        url: 'https://www.microsoft.com/en-us/security/blog/2026/06/04/updating-taxonomy-failure-modes-agentic-ai-systems-year-red-teaming-taught-us/',
      },
      {
        title: 'Regulation (EU) 2016/679 (GDPR), Official Journal of the European Union, 4 May 2016',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      },
      {
        title: 'AI Act, European Commission, updated 27 November 2026',
        url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
      },
      {
        title: 'Regulation (EU) 2026/1744 (Digital Omnibus on AI), Official Journal of the European Union, 24 July 2026',
        url: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj',
      },
      {
        title: 'AI Literacy: Questions & Answers, European Commission, updated 26 November 2026',
        url: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
      },
      {
        title: 'Generative AI and the SME Workforce, OECD Publishing, 2025',
        url: 'https://www.oecd.org/en/publications/generative-ai-and-the-sme-workforce_2d08b99d-en.html',
      },
      {
        title: 'Rekomendacijos saugiam dirbtinio intelekto (DI) sprendimų naudojimui organizacijoje, NKSC, November 2025 (in Lithuanian)',
        url: 'https://www.nksc.lt/doc/biuleteniai/R7-leidinys.pdf',
      },
    ],
  },
};

export default content;

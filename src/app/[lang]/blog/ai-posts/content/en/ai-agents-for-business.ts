import type { AiPostContent } from '../../types';

/**
 * English text of /blog/ai-agents-for-business, converted word for word on 10 Dec 2026 from the
 * fact-checked, native-reviewed Markdown marketing/seo-2026-12/content/posts/ai-agents-for-business/en.md.
 * One change: the link to /services points at /services/ai-agents, the matching service page.
 * Not in the Markdown: `keyPoints` (added 11 Dec 2026): main answers from this text that "In short" does not give.
 */
const content: AiPostContent = {
  lang: 'en',
  title: 'AI Agents for Business: What They Can Do and How to Start',
  intro: [
    [
      'An AI agent is software that uses a language model to work towards a goal: it decides the next step, uses tools such as your CRM, ERP, email or document system, and checks the result until the task is done or a person must step in. That sets AI agents for business apart from a chatbot, which answers questions, and from a fixed automation, which repeats the same steps every time. The safest way to start is one custom AI agent with a narrow task, minimal permissions and a person approving anything that is hard to undo.',
    ],
  ],
  summary: {
    label: 'In short',
    items: [
      [
        'A chatbot answers, a fixed automation follows a script, and an agent chooses its own steps and acts through tools.',
      ],
      [
        'Use an agent when the steps change from case to case and the input is unstructured; otherwise a fixed automation is usually cheaper and easier to audit.',
      ],
      [
        'Give an agent only the tools and permissions it needs, and have a person approve actions that are hard to undo.',
      ],
      [
        'Benchmarks still show frequent agent failures on multi-step work, so test on real cases and log every action.',
      ],
      [
        'The EU has no separate law for agents: the AI Act covers them like other AI systems, and the GDPR applies when they handle personal data.',
      ],
    ],
  },
  body: [
    { type: 'h2', id: 'what-is-an-ai-agent', text: 'What is an AI agent?' },
    {
      type: 'p',
      content: [
        'OpenAI\'s guide to building agents defines them in one line: "Agents are systems that independently accomplish tasks on your behalf." The guide names three parts: a model that reasons and makes decisions, tools that let it act in other systems, and instructions with guardrails that set how it behaves. It does not count simple chatbots as agents, because there the model does not control how the work gets done.',
      ],
    },
    {
      type: 'p',
      content: [
        'Anthropic draws the line between two designs. In a workflow, models and tools follow code paths that a developer fixed in advance; in an agent, the model directs its own steps and tool use. Anthropic suggests agents for open-ended problems where the number of steps is hard or impossible to predict, and workflows for well-defined tasks that need predictability.',
      ],
    },
    {
      type: 'p',
      content: [
        'The EU\'s terminology database, IATE, defines an AI agent along the same lines: software with predefined rules and tasks that perceives and interacts with its virtual environment and operates autonomously, with minimal direct human control. It keeps "agentic AI" for the wider field and for whole agentic AI systems, in which an agent is one component.',
      ],
    },
    {
      type: 'table',
      head: ['Aspect', 'Chatbot', 'Fixed automation', 'AI agent'],
      rows: [
        ['Main job', 'Answers questions', 'Runs predefined steps', 'Works towards a goal'],
        [
          'Who decides the steps',
          'The user, message by message',
          'A developer, in advance',
          'The model, case by case',
        ],
        ['Acts in your systems', 'Rarely', 'Yes, the same way every time', 'Yes, through the tools you allow'],
        [
          'Typical failure',
          'A wrong answer',
          'Stops when the input changes',
          'A wrong action that carries into later steps',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'The lines blur: a chatbot that can issue refunds already behaves like an agent, and good systems often mix fixed steps with model decisions only where they are needed.',
      ],
    },
    {
      type: 'h2',
      id: 'what-ai-agents-for-business-can-do-with-your-systems',
      text: 'What AI agents for business can do with your systems',
    },
    {
      type: 'p',
      content: [
        "An agent acts through tools: defined actions such as searching orders, reading a PDF or creating a draft email. OpenAI's guide distinguishes data tools, which fetch context (querying a CRM, reading PDF documents, searching the web), from action tools, which change something (sending emails, updating a CRM record, handing a ticket to a person). Each tool connects to one of your systems through an API or through the ",
        { link: 'Model Context Protocol (MCP)', href: '/ai-glossary#mcp' },
        ', an open standard for connecting AI applications to the systems that hold your data. Typical tasks:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Email:' },
          ' sort customer or supplier emails, look up the order, and draft a reply for a person to send.',
        ],
        [
          { strong: 'CRM:' },
          ' update the contact record after a call, log the activity and suggest a next step.',
        ],
        [
          { strong: 'ERP and orders:' },
          ' check stock, delivery dates or order status, or prepare a draft order for approval.',
        ],
        [
          { strong: 'Documents:' },
          ' extract fields from invoices, contracts or delivery notes, compare them with the purchase order, and flag mismatches.',
        ],
        [
          { strong: 'Internal requests:' },
          ' answer staff questions from company policies or open a ticket with the right details.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Each task needs the right context: clear instructions, examples of good output and current data. Our guide to ',
        { link: 'giving AI the right context', href: '/blog/ai-context-engineering' },
        ' explains how, including how MCP connects AI to company systems.',
      ],
    },
    { type: 'h2', id: 'when-an-agent-is-the-right-choice', text: 'When an agent is the right choice' },
    {
      type: 'p',
      content: [
        "OpenAI's guide suggests prioritising workflows that have resisted conventional automation, especially three kinds:",
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Complex decisions:' },
          ' judgement, exceptions or context-sensitive choices, such as approving a refund.',
        ],
        [
          { strong: 'Rules that are hard to maintain:' },
          ' rule sets so large and intricate that updating them is costly or error-prone, such as vendor security reviews.',
        ],
        [
          { strong: 'Unstructured data:' },
          ' understanding natural language, extracting meaning from documents or talking with users, such as processing an insurance claim.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'When a task does not clearly fit, the guide says a deterministic solution may be enough. Anthropic adds the cost side: agentic systems often accept more latency and cost in exchange for better results, their autonomy can let errors compound, and the best design is the simplest one that works, with complexity added only when needed.',
      ],
    },
    { type: 'p', content: ['In practice, a good first agent meets three conditions:'] },
    {
      type: 'ul',
      items: [
        [
          'The input is unstructured (emails, PDFs, free text) and the steps vary with it, but the set of possible actions is small.',
        ],
        ['You can check whether a result is right, ideally against past cases.'],
        ['Mistakes can be caught before they do harm, or are cheap to undo.'],
      ],
    },
    {
      type: 'p',
      content: [
        'If the steps never change, a fixed automation is cheaper, faster and easier to audit (see our guide to ',
        { link: 'AI business process automation', href: '/blog/ai-business-process-automation' },
        ').',
      ],
    },
    {
      type: 'p',
      content: [
        'Choose vendors with care. In June 2025 Gartner predicted that over 40% of agentic AI projects will be cancelled by the end of 2027 because of escalating costs, unclear business value or inadequate risk controls. It also warned of "agent washing", the rebranding of existing products such as AI assistants, robotic process automation (RPA) tools and chatbots without substantial agent capabilities, and estimated that only about 130 of the thousands of agentic AI vendors are real. Ask any vendor, us included, to show the agent working on your own cases.',
      ],
    },
    {
      type: 'h2',
      id: 'human-in-the-loop-what-the-agent-may-do-alone',
      text: 'Human in the loop: what the agent may do alone',
    },
    {
      type: 'p',
      content: [
        "Human in the loop means a person approves certain agent actions before they take effect. OpenAI's guide names two triggers for handing control to a person: the agent exceeds failure limits, such as repeated retries, or it is about to take a high-risk action. Sensitive, irreversible or high-stakes actions, such as cancelling orders, authorising large refunds or making payments, should trigger human oversight until confidence in the agent grows. The MCP specification (version 2026-07-28, current in December 2026) likewise says a person should always be able to deny an agent's tool calls.",
      ],
    },
    {
      type: 'p',
      content: [
        "To decide which actions need approval, OpenAI suggests rating each tool as low, medium or high risk by whether it only reads or can also write, whether its effects can be reversed, which permissions it needs and its financial impact. Microsoft's AI Red Team recommends approval requirements that scale with how reversible an action is and how far the damage could spread. In practice:",
      ],
    },
    {
      type: 'ul',
      items: [
        [{ strong: 'Read and draft' }, ' (search, summarise, classify, draft): the agent works alone.'],
        [
          { strong: 'Reversible internal changes' },
          ' (update a CRM field, create a draft order): allowed, logged and spot-checked.',
        ],
        [
          { strong: 'Irreversible or external actions' },
          ' (message a customer, refund, pay, delete, change permissions): a person approves each one.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Meta\'s "Agents Rule of Two" adds a simple test. Until ',
        { link: 'prompt injection', href: '/ai-glossary#prompt-injection' },
        ' can be reliably detected, an agent should combine no more than two of these in one session: processing untrusted input, accessing sensitive systems or private data, and changing things or communicating externally. If it needs all three, it should not run autonomously and needs supervision such as human approval. An email agent that reads incoming mail, looks up your CRM and sends replies has all three, which is why its replies should go to a person first.',
      ],
    },
    {
      type: 'p',
      content: [
        "Design the approval step itself with care. In June 2026, after twelve months of testing deployed agent systems, Microsoft's AI Red Team reported that bypassing human approval, through methods such as consent fatigue and step-by-step escalation, was the most consistently exploited failure mode. It recommends splitting compound actions before they are shown for approval, and building approval prompts from the agent's actual tool calls, not from its own description of them. Keep approvals few and specific, so people still read them.",
      ],
    },
    { type: 'h2', id: 'failure-modes-and-current-limits', text: 'Failure modes and current limits' },
    { type: 'p', content: ['As of December 2026, the evidence still argues for supervision:'] },
    {
      type: 'ul',
      items: [
        [
          "On Salesforce's CRMArena-Pro benchmark of sales, service and quoting tasks, leading agents succeeded about 58% of the time in single-turn tasks and about 35% in multi-turn conversations, with near-zero built-in awareness of confidentiality (preprint, May 2025, models of that time).",
        ],
        [
          'On TheAgentCompany, which simulates a small software company, the best agent tested completed 30% of tasks fully on its own (2025 models; newer ones may score higher).',
        ],
        [
          "METR reported in November 2026 that, on its software engineering and AI research tasks, the length of tasks (in a skilled person's working time) that frontier AI agents complete with 50% reliability doubles roughly every 3.6 months, yet agents appear to judge worse than human experts where choices lack clear feedback.",
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Agents are improving quickly, but on multi-step business work they still fail often enough that someone must check their output.',
      ],
    },
    {
      type: 'p',
      content: [
        'The OWASP Top 10 for Agentic Applications (December 2025) lists how agents go wrong, from goal hijacking and tool misuse to memory poisoning and cascading failures. Design a business agent against these:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Hijacked goals:' },
          ' an email or file contains instructions and the agent follows them (prompt injection). See our guide to ',
          { link: 'AI security risks', href: '/blog/ai-security-risks' },
          ' for controls.',
        ],
        [
          { strong: 'Too much power:' },
          " OWASP's guidance on excessive agency is to give the agent only the tools and permissions it needs, and to run its actions in the context of the user it serves, with minimum privileges, rather than through one powerful shared account.",
        ],
        [
          { strong: 'Confident mistakes:' },
          ' check outputs against rules and source data before they are saved.',
        ],
        [
          { strong: 'Errors that compound:' },
          ' one wrong step feeds the next. Anthropic notes that agents commonly include stopping conditions, such as a maximum number of iterations, to keep control; add a spending cap per task too.',
        ],
        [
          { strong: 'Data crossing boundaries:' },
          ' let the agent retrieve only what the person it serves may see, and enforce that in your own systems rather than relying on the model to decide, as OWASP also advises.',
        ],
      ],
    },
    { type: 'h2', id: 'eu-rules-that-apply-to-ai-agents', text: 'EU rules that apply to AI agents' },
    {
      type: 'p',
      content: ['As of December 2026, the EU has no separate law for AI agents. The general rules apply:'],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'The AI Act.' },
          ' It does not define AI agents. An agent fits its definition of an "AI system": a machine-based system designed to operate with varying levels of autonomy that generates outputs such as content, recommendations or decisions that can influence physical or virtual environments. A company that uses an AI system under its authority is a "deployer".',
        ],
        [
          { strong: 'AI literacy.' },
          ' Since 2 February 2025, providers and deployers have had an AI literacy duty towards their staff. The July 2026 amendment, Regulation (EU) 2026/1744, reworded it: take measures to support the AI literacy of staff and others who operate AI systems on your behalf, without having to guarantee any specific level. The European Commission says no certificate is needed, and national market surveillance authorities supervise and enforce the rule from 2 August 2026. For an agent, make sure the people who supervise it know what it does and where it fails.',
        ],
        [
          { strong: 'High-risk uses.' },
          ' If an agent works in an area the AI Act lists as high risk, such as recruitment (for example, filtering job applications) or education, extra obligations apply. Regulation (EU) 2026/1744 moved their start for these areas from 2 August 2026 to 2 December 2027.',
        ],
        [
          { strong: 'The GDPR.' },
          ' If the agent handles personal data, you need a lawful basis, the data must be limited to what the task needs, and processing likely to be high risk, in particular with new technologies, needs a data protection impact assessment before it starts.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'how-to-start-with-one-well-scoped-custom-ai-agent',
      text: 'How to start with one well-scoped custom AI agent',
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Pick one narrow task.' },
          ' "Draft replies to delivery-date questions" works as a first agent; "run customer service" does not.',
        ],
        [
          { strong: "Measure today's process:" },
          ' time per case, error rate and volume, so you can compare later.',
        ],
        [
          { strong: 'Collect a few dozen real past cases' },
          ' with known correct outcomes, awkward ones included, as your test set.',
        ],
        [
          { strong: 'Start read-only.' },
          ' Add write access one tool at a time, each with the narrowest scope.',
        ],
        [{ strong: 'Set approval tiers and limits' }, ' on steps, retries and spend per task.'],
        [
          { strong: 'Check the rules.' },
          ' If personal data is involved, confirm the lawful basis and whether you need a DPIA; brief the people who will supervise the agent; and get legal advice early if the task touches a high-risk area such as recruitment.',
        ],
        [
          { strong: 'Test in a sandbox, then run in draft mode.' },
          ' Anthropic recommends extensive testing in sandboxed environments. Then let the agent propose while people decide, and compare the results with your baseline.',
        ],
        [
          { strong: 'Widen slowly,' },
          " reviewing logs weekly. OpenAI's guide gives the same advice: begin small, test with real users and add capabilities step by step.",
        ],
      ],
    },
    { type: 'h2', id: 'how-we-can-help', text: 'How we can help' },
    {
      type: 'p',
      content: [
        'Maxwell Software Solutions builds custom AI solutions for companies in Lithuania and the EU: AI agents and automation, business process automation, document checking and data extraction, AI adoption and strategy, and AI products. We also offer software engineering services such as code audits, fractional CTO support and development. For a first agent, we can help you choose the task, connect it to your systems with narrow permissions, and build in approvals and logging from the start. See our ',
        { link: 'custom AI agent services', href: '/services/ai-agents' },
        ' or ',
        { link: 'contact us', href: '/contact' },
        '.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Key points',
    items: [
      "OpenAI's guide defines AI agents as systems that independently accomplish tasks on your behalf, built from a model, tools and instructions with guardrails.",
      'A good first AI agent has few possible actions, results checkable against past cases, and mistakes that are caught early or cheap to undo.',
      'An AI agent may read and draft alone; its reversible internal changes are logged and spot-checked, and a person approves each irreversible or external action.',
      "In Salesforce's CRMArena-Pro preprint (May 2025), leading AI agents succeeded about 58% of the time on single-turn tasks and 35% in multi-turn conversations.",
      "Under the AI Act, as amended in July 2026, a company using an AI agent must take measures to support its staff's AI literacy.",
    ],
  },
  faq: {
    heading: 'FAQ',
    items: [
      {
        question: 'What is the difference between an AI agent and a chatbot?',
        answer: "A chatbot answers questions in a conversation. An AI agent works towards a goal by choosing its own steps and using tools, such as searching your CRM or drafting an email. OpenAI's agent guide does not count simple chatbots as agents, because the model does not control how the work gets done. Many business systems combine the two, with a chat window in front of an agent.",
      },
      {
        question: 'What tasks are AI agents for business good at?',
        answer: 'Tasks whose steps change from case to case and whose input is unstructured, such as answering emails, updating CRM records or checking documents against orders. If the steps never change, a fixed automation is usually cheaper and easier to audit.',
      },
      {
        question: 'Do AI agents need human approval?',
        answer: "For sensitive or hard-to-undo actions, yes. OpenAI's agent guide recommends human oversight for actions such as cancelling orders, authorising large refunds or making payments until confidence in the agent grows. Low-risk steps such as searching and drafting can run alone, with logging and spot checks.",
      },
      {
        question: 'Are AI agents regulated in the EU?',
        answer: "There is no separate EU law for AI agents, as of December 2026. An agent fits the AI Act's definition of an AI system, so a company using one must take measures to support its staff's AI literacy, and stricter rules apply in high-risk areas such as recruitment from 2 December 2027. If the agent handles personal data, the GDPR applies too.",
      },
      {
        question: 'How should a small company start with AI agents?',
        answer: 'Pick one narrow task with clear volume and a clear definition of done, and measure how it is handled today. Then give the agent read-only access, test it on real past cases, and let people approve its output before you widen its permissions.',
      },
    ],
  },
  sources: {
    heading: 'Sources',
    items: [
      {
        title: 'A practical guide to building agents, OpenAI, Apr 2025',
        url: 'https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf',
      },
      {
        title: 'Building effective agents, Anthropic, 19 Dec 2024',
        url: 'https://www.anthropic.com/engineering/building-effective-agents',
      },
      {
        title: 'AI agent (entry 3650758), IATE, EU terminology database, accessed 9 Dec 2026',
        url: 'https://iate.europa.eu/entry/result/3650758/en-lt',
      },
      {
        title: 'Agentic AI (entry 3651376), IATE, EU terminology database, accessed 9 Dec 2026',
        url: 'https://iate.europa.eu/entry/result/3651376/en-lt',
      },
      {
        title: 'Introducing the Model Context Protocol, Anthropic, 25 Nov 2024',
        url: 'https://www.anthropic.com/news/model-context-protocol',
      },
      {
        title: 'Gartner Predicts Over 40% of Agentic AI Projects Will Be Canceled by End of 2027, Gartner, 25 Jun 2025',
        url: 'https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027',
      },
      {
        title: 'Tools, Model Context Protocol specification (version 2026-07-28), accessed 9 Dec 2026',
        url: 'https://modelcontextprotocol.io/specification/2026-07-28/server/tools',
      },
      {
        title: 'Updating the taxonomy of failure modes in agentic AI systems: What a year of red teaming taught us, Microsoft AI Red Team, Microsoft Security Blog, 4 Jun 2026',
        url: 'https://www.microsoft.com/en-us/security/blog/2026/06/04/updating-taxonomy-failure-modes-agentic-ai-systems-year-red-teaming-taught-us/',
      },
      {
        title: 'Agents Rule of Two: A Practical Approach to AI Agent Security, Meta AI, 31 Oct 2025',
        url: 'https://ai.meta.com/blog/practical-ai-agent-security/',
      },
      {
        title: 'CRMArena-Pro: Holistic Assessment of LLM Agents Across Diverse Business Scenarios and Interactions, arXiv preprint, 24 May 2025',
        url: 'https://arxiv.org/abs/2505.18878',
      },
      {
        title: 'TheAgentCompany: Benchmarking LLM Agents on Consequential Real World Tasks, arXiv preprint (v3), 10 Sep 2025',
        url: 'https://arxiv.org/abs/2412.14161',
      },
      {
        title: 'AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure, METR, 20 Nov 2026',
        url: 'https://metr.org/blog/2026-11-20-q4-2026-capability-update/',
      },
      {
        title: 'OWASP Top 10 for Agentic Applications, OWASP GenAI Security Project, 9 Dec 2025',
        url: 'https://genai.owasp.org/2025/12/09/owasp-top-10-for-agentic-applications-the-benchmark-for-agentic-security-in-the-age-of-autonomous-ai/',
      },
      {
        title: 'LLM06:2025 Excessive Agency, OWASP GenAI Security Project, accessed 9 Dec 2026',
        url: 'https://genai.owasp.org/llmrisk/llm062025-excessive-agency/',
      },
      {
        title: 'Regulation (EU) 2024/1689 (AI Act), Art. 3, Official Journal of the EU, 12 Jul 2024',
        url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
      },
      {
        title: 'Regulation (EU) 2026/1744 (Digital Omnibus on AI), Official Journal of the EU, 24 Jul 2026',
        url: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj',
      },
      {
        title: 'AI Literacy: Questions & Answers, European Commission, updated 26 Nov 2026',
        url: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
      },
      {
        title: 'AI Act, European Commission, updated 27 Nov 2026',
        url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
      },
      {
        title: 'Regulation (EU) 2016/679 (GDPR), Art. 5, 6 and 35, Official Journal of the EU, 4 May 2016',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      },
    ],
  },
};

export default content;

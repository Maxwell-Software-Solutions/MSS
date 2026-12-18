import type { AiPostContent } from '../../types';

/**
 * English text of /blog/ai-context-engineering, converted word for word on 10 Dec 2026 from the
 * fact-checked, native-reviewed Markdown marketing/seo-2026-12/content/posts/ai-context-engineering/en.md.
 * 11 Dec 2026: the link to /services points at /services/custom-ai-solutions, the matching service page, and the
 * "In short" label has no colon, as in the other posts.
 * The Markdown holds the same text as this file, `keyPoints` included (added 11 Dec 2026: main answers from this text
 * that "In short" does not give); it was brought up to date with the later site changes on 18 Dec 2026.
 * 18 Dec 2026: where the term comes from, the comparison with prompt engineering, tools and memory, four techniques
 * for long agent tasks, one FAQ item and a link to the AI security risks post.
 */
const content: AiPostContent = {
  lang: 'en',
  title: 'Context Engineering: A Practical Guide to AI Context for Business',
  intro: [
    [
      "Context engineering is the practice of deciding what an AI model sees when it does a task: clear instructions, a few good examples, the right company documents and current data from your systems, and nothing it does not need. It matters because a model works only from what it learned in training and what is in front of it at that moment. It does not know your products, your internal rules or yesterday's orders unless you supply them, and when that context is missing, it fills the gap with a guess.",
    ],
  ],
  summary: {
    label: 'In short',
    items: [
      [
        'Focused context beats more context: accuracy tends to drop as inputs grow, even in very large context windows.',
      ],
      [
        'Retrieval (RAG) brings in the relevant parts of your documents, and MCP connects AI to your systems. Both need access controls.',
      ],
      [
        'Assume nothing in the context stays secret, and enforce permissions in your systems, not in the prompt.',
      ],
      ['Treat context like code: write it down, version it and test it.'],
    ],
  },
  body: [
    { type: 'h2', id: 'what-is-context-engineering', text: 'What is context engineering?' },
    {
      type: 'p',
      content: [
        'Context engineering is the work of deciding what an AI model sees when it does a task, and in what form. Anthropic\'s engineers describe it as curating and maintaining the best set of tokens (the small pieces of text a model reads) while the model works, and set the goal as finding "the smallest possible set of high-signal tokens" that make the desired outcome most likely. They treat context as a finite resource with diminishing returns, because a model has only a limited "attention budget" for reading it.',
      ],
    },
    {
      type: 'p',
      content: [
        'Everything in a request counts toward the ',
        { link: 'context window', href: '/ai-glossary#context-window' },
        ", the model's working memory for that request. Anthropic's documentation lists the system prompt, the messages (including documents and tool results) and the tool definitions.",
      ],
    },
    {
      type: 'p',
      content: [
        'The term took hold in 2025 with the rise of AI agents: LangChain and Anthropic published guides to it in July and September 2025. In April 2026 Thoughtworks moved context engineering to Adopt, its strongest recommendation, on its Technology Radar, calling it "a foundational architectural concern for modern AI systems".',
      ],
    },
    {
      type: 'h3',
      id: 'context-engineering-vs-prompt-engineering',
      text: 'Context engineering vs prompt engineering',
    },
    {
      type: 'p',
      content: [
        'Prompt engineering, wording the request well, is one part of context engineering. For a one-off question it is often enough. For an assistant that answers customers from your policies, or an ',
        { link: 'AI agent', href: '/blog/ai-agents-for-business' },
        ' working through several steps with tools, the request is a small part of what the model sees, and designing the rest of the context is most of the work.',
      ],
    },
    {
      type: 'p',
      content: [
        'Anthropic calls context engineering "the natural progression of prompt engineering". The difference in practice:',
      ],
    },
    {
      type: 'table',
      head: ['What differs', 'Prompt engineering', 'Context engineering'],
      rows: [
        [
          'The question',
          'How should we word this request?',
          'What should the model see for this task, and when?',
        ],
        [
          'Scope',
          'The instruction text and a few examples',
          'Instructions, examples, documents, live data, tool definitions, conversation history and memory',
        ],
        [
          'Typical work',
          'Rewording, adding examples, setting the output format',
          'Choosing sources, retrieval, tool design, trimming and summarising, access rules and tests',
        ],
        [
          'Suited to',
          'One-off questions and simple tasks that need no extra context',
          'Assistants and agents that use company data over many steps',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'what-good-ai-context-for-business-contains',
      text: 'What good AI context for business contains',
    },
    { type: 'p', content: ['Good context combines five ingredients.'] },
    { type: 'h3', id: 'instructions', text: 'Instructions' },
    {
      type: 'p',
      content: [
        'Say who the output is for, what a good result looks like, what to do when information is missing and what is off limits. ',
        { em: 'Answer only from the attached policy, and say so if it does not cover the question' },
        ' is far clearer than ',
        { em: 'be accurate' },
        '. Anthropic calls the target the "right altitude": specific enough to guide the model, without turning into a brittle list of hard-coded rules or vague, high-level advice. OpenAI\'s prompt engineering guide suggests Markdown headings or XML tags to mark where each part of a prompt, such as a reference document, begins and ends.',
      ],
    },
    { type: 'h3', id: 'examples', text: 'Examples' },
    {
      type: 'p',
      content: [
        "A few real input and output pairs show tone, format and level of detail better than a page of rules. OpenAI's guide recommends examples that cover a diverse range of inputs, and Anthropic suggests diverse, typical examples rather than a long list of edge cases. Add one or two awkward cases that matter to you, such as a complaint that is also a cancellation.",
      ],
    },
    { type: 'h3', id: 'company-documents', text: 'Company documents' },
    {
      type: 'p',
      content: [
        'Policies, contracts, product information and process descriptions give the model your rules. Keep one maintained version of each, with an owner, instead of pasting copies by hand: an outdated copy gives the model a second, wrong answer to choose from.',
      ],
    },
    { type: 'h3', id: 'data-from-your-systems', text: 'Data from your systems' },
    {
      type: 'p',
      content: [
        'Order status, stock levels and customer history make an answer specific to this customer today. Fetch them when they are needed through a tool or integration rather than loading everything up front, the "just in time" approach Anthropic describes for agents.',
      ],
    },
    { type: 'h3', id: 'tools-and-memory', text: 'Tools and memory' },
    {
      type: 'p',
      content: [
        "Tool definitions tell the model what it can look up or do, and they take up context too. Anthropic names bloated tool sets among the most common failure modes: \"If a human engineer can't definitively say which tool should be used in a given situation, an AI agent can't be expected to do better.\" Give each tool one clear job. Treat memory, such as decisions made earlier in a task or a customer's stated preferences, with the same care as documents: keep what the next step needs and correct what has gone out of date.",
      ],
    },
    { type: 'h3', id: 'putting-it-together', text: 'Putting it together' },
    { type: 'p', content: ["A simple, sensible order for a business assistant's context:"] },
    {
      type: 'ol',
      items: [
        ['Role and goal: who the assistant serves and what a good result looks like.'],
        ['Rules: what it may and may not do, and what to do when information is missing.'],
        ['Reference documents, each in its own clearly labelled section.'],
        ['Two or three examples of good outputs.'],
        ['Live data for this case, fetched by a tool.'],
        ['The task or question itself, at the end.'],
      ],
    },
    { type: 'p', content: ['What that looks like for typical tasks:'] },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Replying to a customer email:' },
          ' the thread, order history, the relevant policy, a few approved replies and tone rules.',
        ],
        [
          { strong: 'Checking an invoice against an order:' },
          ' the invoice, the purchase order, the agreed terms and which mismatches matter.',
        ],
        [
          { strong: 'Summarising a contract for a manager:' },
          ' the contract, the clauses your company cares about and the output format.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'context-window-limits-and-retrieval-rag',
      text: 'Context window limits and retrieval (RAG)',
    },
    { type: 'h3', id: 'why-more-context-is-not-always-better', text: 'Why more context is not always better' },
    {
      type: 'p',
      content: [
        "Models tend to get less accurate as inputs grow, even within today's large context windows (as of December 2026, up to 1 million tokens depending on the Claude model, and 1 million or more for many Gemini models).",
      ],
    },
    {
      type: 'ul',
      items: [
        [
          "Anthropic's documentation says accuracy and recall degrade as the token count grows, an effect it calls context rot.",
        ],
        [
          'A 2025 technical report by Chroma (vendor research, not peer reviewed) tested 18 models and found performance less reliable as inputs grew, even on simple tasks. A single related but irrelevant passage lowered accuracy.',
        ],
        [
          "Google's Gemini documentation notes that accuracy drops when many separate facts must be found in one long input, and that results improve when the question comes at the end.",
        ],
        [
          'A peer-reviewed study of 2023-era models found they often did best when the relevant information sat at the start or end of a long input, and significantly worse when it sat in the middle.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'So keep context focused, remove outdated and duplicate documents, put the most important material near the start or end, and put the question last.',
      ],
    },
    { type: 'h3', id: 'four-techniques-for-long-agent-tasks', text: 'Four techniques for long agent tasks' },
    {
      type: 'p',
      content: [
        'Agents that work through many steps fill their context window as they go. LangChain groups the remedies into four strategies, and Anthropic describes the same techniques in its own guide:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Write:' },
          ' keep notes, plans and decisions outside the context window and read them back when needed. Anthropic calls this structured note-taking.',
        ],
        [
          { strong: 'Select:' },
          ' bring in only what the current step needs, when it needs it. In November 2026 Thoughtworks moved progressive context disclosure, a technique for loading context on demand, to Adopt because the practice is "nearly universal in serious applications".',
        ],
        [
          { strong: 'Compress:' },
          ' when the context nears its limit, summarise it and continue from the summary (compaction), and clear old tool results the agent no longer needs.',
        ],
        [
          { strong: 'Isolate:' },
          ' hand focused sub-tasks to sub-agents with clean context windows, which return only a short result.',
        ],
      ],
    },
    {
      type: 'h3',
      id: 'retrieval-rag-fetch-only-what-is-relevant',
      text: 'Retrieval (RAG): fetch only what is relevant',
    },
    {
      type: 'p',
      content: [
        { link: 'Retrieval-augmented generation (RAG)', href: '/ai-glossary#rag' },
        ' gives AI your documents without overloading it: a search step finds the most relevant passages and places only those in the context. The approach was introduced in a 2020 research paper.',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Small, stable knowledge base:' },
          ' you may not need RAG. In 2024, Anthropic suggested putting a knowledge base under about 200,000 tokens (roughly 500 pages) into the prompt in full. The accuracy limits above still apply, so test both ways.',
        ],
        [
          { strong: 'Large or frequently changing documents:' },
          ' use retrieval, so each request sees current passages.',
        ],
        [
          { strong: 'Documents with access rules,' },
          ' such as HR files: retrieval must check who is asking before anything reaches the model.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        "How documents are split and labelled matters. In Anthropic's 2024 tests (a vendor benchmark), adding a short explanatory context to each chunk before indexing cut failed retrievals by 49%, and by 67% with reranking. Test retrieval on its own with real questions: if the right passage is not found, the model cannot use it.",
      ],
    },
    {
      type: 'h2',
      id: 'how-mcp-connects-ai-to-company-systems',
      text: 'How MCP connects AI to company systems',
    },
    {
      type: 'p',
      content: [
        'The ',
        { link: 'Model Context Protocol (MCP)', href: '/ai-glossary#mcp' },
        ' is an open standard for connecting AI applications to the systems that hold your data, such as a CRM, ERP, ticket tracker or code repository. Anthropic released it as open source in November 2024 and in December 2025 donated it to the new Agentic AI Foundation under the Linux Foundation. At that point the Linux Foundation reported more than 10,000 published MCP servers and support in ChatGPT, Gemini, Microsoft Copilot, VS Code, Claude and Cursor. An MCP server typically sits in front of one system and offers tools, such as ',
        { em: 'find an order' },
        ', that MCP-compatible AI applications can use.',
      ],
    },
    {
      type: 'p',
      content: [
        'Because these tools read data and can act, the current MCP specification (version 2026-07-28, as of December 2026) says a human should be able to deny tool calls, servers must validate inputs and enforce access controls, and the AI application should confirm sensitive operations and log tool use.',
      ],
    },
    {
      type: 'p',
      content: [
        'A useful test for any connection is Meta\'s "Agents Rule of Two" (2025). Until prompt injection can be reliably detected, an agent should combine no more than two of these three in one session: processing untrusted input (such as emails, web pages or uploaded files), accessing private data or sensitive systems, and changing things or communicating externally. If a task needs all three, Meta advises supervision, such as human approval.',
      ],
    },
    { type: 'p', content: ['Our rules of thumb:'] },
    {
      type: 'ul',
      items: [
        ["Start read-only, with the narrowest permissions (ideally the user's own)."],
        ['Require human approval for anything that sends, pays, deletes or changes records.'],
        [
          "Keep credentials and permission checks in code and in the connected systems, not in the prompt. OWASP's 2026 guidance says critical controls such as authorisation checks must not be delegated to the model.",
        ],
      ],
    },
    {
      type: 'h2',
      id: 'context-engineering-for-software-teams',
      text: 'Context engineering for software teams',
    },
    {
      type: 'p',
      content: [
        'A coding assistant that sees only the open file has to guess your architecture and conventions. Give it what a new developer would need:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'A project instruction file' },
          ' with build and test commands, a short architecture summary and conventions. The Open Source Security Foundation (OpenSSF) recommends adding concise security rules there too. Review changes to this file like code, because it shapes what the assistant writes.',
        ],
        [
          { strong: 'The relevant code, not the whole repository:' },
          ' the interfaces involved, a similar feature as an example, and the tests.',
        ],
        [{ strong: 'A definition of done,' }, ' ideally a test command that proves it.'],
        [
          { strong: 'Progress notes' },
          ' on longer agent tasks, so a fresh session can pick up where the last one stopped.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'More on this in ',
        { link: 'AI in software development', href: '/blog/ai-in-software-development' },
        '.',
      ],
    },
    { type: 'h2', id: 'common-pitfalls', text: 'Common pitfalls' },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Dumping everything in.' },
          ' Unfocused context lowers accuracy and makes requests slower and more expensive.',
        ],
        [
          { strong: 'Trusting retrieved content.' },
          " Web pages, documents, emails and tool responses can carry hidden instructions for the model (indirect prompt injection), and OWASP's 2025 guidance notes that RAG does not fully mitigate this. Prompt injection is number one in OWASP's 2026 Top 10 for LLM applications, which says there is no reliable way to prevent it yet. Its advice: pass external content through a separate channel labelled with its source, grant least privilege for each operation, and require explicit human confirmation before privileged, irreversible or externally visible actions. More in ",
          { link: 'AI security risks', href: '/blog/ai-security-risks' },
          '.',
        ],
        [
          { strong: 'Treating the context as secret.' },
          ' OWASP\'s 2026 entry on hidden context exposure says the contents of the context should not be considered secret, and that credentials, connection strings and tokens should not be embedded in it. Leave out personal data the task does not need, too: the GDPR requires personal data to be "adequate, relevant and limited to what is necessary" for the purpose.',
        ],
        [
          { strong: 'No measurement.' },
          ' Without a small test set of real inputs and expected outputs, you cannot tell whether a change helped.',
        ],
      ],
    },
    { type: 'h2', id: 'a-practical-checklist-to-get-started', text: 'A practical checklist to get started' },
    {
      type: 'ol',
      items: [
        ['Pick one task with a clear owner and a clear picture of a good result.'],
        ['Write down what a capable new colleague would need to know to do it.'],
        ['Collect the documents, remove outdated versions and name an owner for each.'],
        ['Write the instructions and add a few real examples, including one or two hard cases.'],
        ['Decide how each piece arrives: in the prompt, retrieved per request, or fetched through a tool.'],
        ['Build a small test set from real cases and run it after every change to the context.'],
        ['Connect systems read-only first, with logging and human approval for actions.'],
      ],
    },
    { type: 'h2', id: 'how-we-can-help', text: 'How we can help' },
    {
      type: 'p',
      content: [
        'We build custom AI solutions for businesses in Lithuania and the EU (AI agents and automation, business process automation, document checking and data extraction, AI adoption and strategy, and AI products) and offer software engineering services such as code audits, fractional CTO support and development. Getting the context right, including retrieval and safe system connections, is a core part of that work. See our ',
        { link: 'custom AI solutions', href: '/services/custom-ai-solutions' },
        ' or ',
        { link: 'tell us about your task', href: '/contact' },
        '.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Key points',
    items: [
      'Context engineering means choosing what an AI model sees when it does a task: instructions, examples, documents, data from your systems and tool results.',
      'Prompt engineering is one part of context engineering; when building AI assistants and agents, designing the rest of the context is most of the work.',
      'Retrieval (RAG) suits large, changing or access-controlled documents; in 2024 Anthropic suggested putting a knowledge base under about 200,000 tokens in the prompt in full.',
      'When connecting AI through MCP, start read-only with the narrowest permissions and require human approval for anything that sends, pays, deletes or changes records.',
      'Give AI one maintained version of each document, with an owner; an outdated copy gives the model a second, wrong answer to choose from.',
    ],
  },
  faq: {
    heading: 'FAQ',
    items: [
      {
        question: 'What is context engineering?',
        answer: 'Context engineering is the practice of choosing what an AI model sees when it does a task: instructions, examples, documents, data from your systems and tool results. The aim is the smallest set of relevant information that makes a good result most likely.',
      },
      {
        question: 'Is context engineering the same as prompt engineering?',
        answer: 'No. Prompt engineering is about wording the request, while context engineering covers everything the model sees at that moment, including retrieved documents, conversation history, tool definitions and live data. A good prompt is one part of good context.',
      },
      {
        question: 'Does a bigger context window remove the need for context engineering?',
        answer: "No. As of December 2026 some models accept 1 million tokens or more, but Anthropic's documentation says accuracy and recall degrade as the token count grows, and Google notes that accuracy drops when many separate facts must be found in one long input. A large window gives you room; it does not decide what matters.",
      },
      {
        question: 'What are the main context engineering techniques?',
        answer: 'For long agent tasks, the main techniques are writing notes outside the context window, selecting only what each step needs, compressing the context by summarising it, and isolating sub-tasks in sub-agents with their own context windows. For everyday business tasks, the basics come first: clear instructions, a few good examples and one maintained version of each document.',
      },
      {
        question: 'When does a business need RAG?',
        answer: 'A business needs retrieval-augmented generation (RAG) when its knowledge base is too large to include in full, changes often, or has access rules. For small, stable collections, Anthropic suggested in 2024 that a knowledge base under about 200,000 tokens (roughly 500 pages) can go into the prompt in full instead.',
      },
      {
        question: 'Is it safe to connect AI to company systems with MCP?',
        answer: 'It can be, with careful setup. The MCP specification says a human should be able to deny tool calls, servers must validate inputs and enforce access controls, and the AI application should confirm sensitive operations and log tool use. Start read-only, with the narrowest permissions, and require human approval for actions.',
      },
    ],
  },
  sources: {
    heading: 'Sources',
    items: [
      {
        title: 'Effective context engineering for AI agents, Anthropic, 29 Sep 2025',
        url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
      },
      {
        title: 'Context windows, Claude Platform documentation, Anthropic, accessed 9 Dec 2026',
        url: 'https://platform.claude.com/docs/en/build-with-claude/context-windows',
      },
      {
        title: 'Prompt engineering, OpenAI API documentation, accessed 9 Dec 2026',
        url: 'https://developers.openai.com/api/docs/guides/prompt-engineering',
      },
      {
        title: 'Long context, Gemini API documentation, Google, accessed 9 Dec 2026',
        url: 'https://aistudio.google.com/docs/long-context',
      },
      {
        title: 'Context Rot: How Increasing Input Tokens Impacts LLM Performance, Chroma (Hong, Troynikov, Huber), 14 Jul 2025',
        url: 'https://www.trychroma.com/research/context-rot',
      },
      {
        title: 'Lost in the Middle: How Language Models Use Long Contexts, Liu et al., Transactions of the ACL, vol. 12, 2024',
        url: 'https://aclanthology.org/2024.tacl-1.9/',
      },
      {
        title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, Lewis et al., NeurIPS 2020',
        url: 'https://arxiv.org/abs/2005.11401',
      },
      {
        title: 'Introducing Contextual Retrieval, Anthropic, 19 Sep 2024',
        url: 'https://www.anthropic.com/news/contextual-retrieval',
      },
      {
        title: 'Introducing the Model Context Protocol, Anthropic, 25 Nov 2024',
        url: 'https://www.anthropic.com/news/model-context-protocol',
      },
      {
        title: 'Linux Foundation Announces the Formation of the Agentic AI Foundation (AAIF), Linux Foundation, 9 Dec 2025',
        url: 'https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation',
      },
      {
        title: 'The 2026-07-28 Specification, Model Context Protocol Blog, 28 Jul 2026',
        url: 'https://blog.modelcontextprotocol.io/posts/2026-07-28/',
      },
      {
        title: 'Tools, Model Context Protocol specification (version 2026-07-28), accessed 9 Dec 2026',
        url: 'https://modelcontextprotocol.io/specification/2026-07-28/server/tools',
      },
      {
        title: 'Agents Rule of Two: A Practical Approach to AI Agent Security, Meta AI, 31 Oct 2025',
        url: 'https://ai.meta.com/blog/practical-ai-agent-security/',
      },
      {
        title: 'Security-Focused Guide for AI Code Assistant Instructions, OpenSSF, 1 Aug 2025',
        url: 'https://best.openssf.org/Security-Focused-Guide-for-AI-Code-Assistant-Instructions',
      },
      {
        title: 'OWASP Top 10 for LLM Applications 2026 (project repository and list), OWASP GenAI Security Project, Aug 2026',
        url: 'https://github.com/GenAI-Security-Project/GenAI-LLM-Top10',
      },
      {
        title: 'LLM01:2026 Prompt Injection, OWASP GenAI Security Project, Aug 2026',
        url: 'https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/blob/main/2026/final/LLM01_PromptInjection.md',
      },
      {
        title: 'LLM08:2026 Hidden Context Exposure, OWASP GenAI Security Project, Aug 2026',
        url: 'https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/blob/main/2026/final/LLM08_HiddenContextExposure.md',
      },
      {
        title: 'LLM01:2025 Prompt Injection, OWASP GenAI Security Project, accessed 9 Dec 2026',
        url: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/',
      },
      {
        title: 'Regulation (EU) 2016/679 (GDPR), Article 5(1)(c), Official Journal of the EU, 4 May 2016',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      },
      {
        title: 'Context Engineering, LangChain, 2 Jul 2025',
        url: 'https://www.langchain.com/blog/context-engineering-for-agents',
      },
      {
        title: 'Context engineering, Technology Radar, Thoughtworks, Apr 2026',
        url: 'https://www.thoughtworks.com/radar/techniques/context-engineering',
      },
      {
        title: 'Progressive context disclosure, Technology Radar, Thoughtworks, Nov 2026',
        url: 'https://www.thoughtworks.com/radar/techniques/progressive-context-disclosure',
      },
    ],
  },
};

export default content;

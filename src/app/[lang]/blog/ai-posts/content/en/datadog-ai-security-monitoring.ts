import type { AiPostContent } from '../../types';

/**
 * English text of /blog/datadog-ai-security-monitoring. Source: the fact-checked, native-reviewed Markdown
 * marketing/seo-2026-12/content/posts/datadog-ai-security-monitoring/en.md, which since 18 Dec 2026 holds the whole
 * page text, key points and links included; keep the two identical.
 * `keyPoints` (added 11 Dec 2026): main answers from this text that "In short" does not give.
 */
const content: AiPostContent = {
  lang: 'en',
  title: 'Datadog AI Security: AI Guard, Agent Observability and How Users Rate It',
  intro: [
    [
      "Datadog's AI security features come in four parts. Agent Observability traces every prompt, response and tool call of your LLM apps and AI agents. Evaluations and Sensitive Data Scanner flag risky output and redact sensitive data. AI Guard, generally available since 2 November 2026, checks prompts, responses and tool calls at runtime and can block them. Cloud SIEM rules flag signs that someone is abusing your Amazon Bedrock account. Datadog reports that Gartner and Forrester place its platform among the leaders, and PeerSpot reviewers value its single view of metrics, logs and traces but want more predictable pricing. Before AI Guard sees personal data, note that it processes all evaluations in the US, whichever Datadog site you use. Datadog suits teams that already use it; self-hostable tools built on OpenTelemetry cover much of the same ground.",
    ],
  ],
  summary: {
    label: 'In short',
    items: [
      ['Trace every request end to end: prompts, responses, tool calls, errors, latency and cost.'],
      [
        'Score outputs automatically, review samples by hand and redact personal data before it leaves your network.',
      ],
      [
        "Run runtime checks in monitor-only mode on your own traffic first, in your users' languages, then block the clearest threats.",
      ],
      [
        'Alert on behaviour as well as uptime: blocked requests, data leaks, unapproved tool calls, cost spikes.',
      ],
      [
        "Check where each feature processes data. As of December 2026, AI Guard processes its evaluations in the US even if you use Datadog's EU site.",
      ],
      ['Use the OpenTelemetry GenAI conventions so you can change tools later.'],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'why-monitoring-ai-in-production-is-a-security-job',
      text: 'Why monitoring AI in production is a security job',
    },
    {
      type: 'p',
      content: [
        'Monitoring AI in production means the same jobs in any tool: record what the AI saw and did, judge whether it was safe and correct, block the clearest threats and alert a person when something goes wrong.',
      ],
    },
    {
      type: 'p',
      content: [
        "Classic monitoring tells you whether a service is up and fast. With an LLM app or agent you also need to see what it said and did, because its main risks show up in content and actions. The 2026 edition of OWASP's Top 10 for LLM Applications, published in August 2026, ranks prompt injection first, sensitive information disclosure second and excessive agency third. All three show up in prompts, responses and tool calls, which uptime checks never look at (our guide to ",
        { link: 'AI security risks', href: '/blog/ai-security-risks' },
        ' explains the full list).',
      ],
    },
    {
      type: 'p',
      content: [
        'Prevention alone is not enough. OpenAI wrote in December 2025 that prompt injection is "unlikely to ever be fully \'solved\'". Plan for some attacks to get through, and make sure you see them when they do.',
      ],
    },
    {
      type: 'h2',
      id: 'datadog-ai-security-what-the-platform-covers',
      text: 'Datadog AI security: what the platform covers',
    },
    {
      type: 'p',
      content: [
        'Datadog covers AI security in four layers: tracing, evaluations, runtime protection and cloud security signals. Product names and availability below are as of December 2026.',
      ],
    },
    {
      type: 'h3',
      id: 'agent-observability-a-trace-for-every-request',
      text: 'Agent Observability: a trace for every request',
    },
    {
      type: 'p',
      content: [
        "Agent Observability (called LLM Observability when it became generally available in June 2024) records each request to your AI application as a trace. Each step becomes a span: a call to a model, a tool call, a retrieval or an agent's chain of decisions. A trace can hold inputs and outputs, latency, errors and privacy issues, and out-of-the-box dashboards show cost, latency and usage. For security, the step-by-step view matters most, because agents cause damage through the tools they call.",
      ],
    },
    {
      type: 'h3',
      id: 'evaluations-and-sensitive-data-scanning',
      text: 'Evaluations and sensitive data scanning',
    },
    { type: 'p', content: ['Traces show what happened; evaluations judge it. Datadog supports:'] },
    {
      type: 'ul',
      items: [
        [
          { strong: 'LLM-as-a-judge evaluators' },
          ' that you define in plain language; a model then grades the answers.',
        ],
        [{ strong: 'Code evaluators' }, ': checks you write as code.'],
        [
          { strong: 'Managed evaluators' },
          " such as Sensitive Data Scanning and Language Mismatch (a reply in a different language from the user's).",
        ],
        [{ strong: 'End-user feedback' }, ' and results from your own evaluation system.'],
        [{ strong: 'Annotation queues' }, ' for structured human review of traces.'],
      ],
    },
    {
      type: 'p',
      content: [
        'A Sensitive Data Scanner integration identifies and redacts sensitive information, such as personal data or financial details, in any step of the application.',
      ],
    },
    {
      type: 'h3',
      id: 'ai-guard-runtime-protection-for-agents',
      text: 'AI Guard: runtime protection for agents',
    },
    {
      type: 'p',
      content: [
        'AI Guard is a runtime security layer. It evaluates prompts, model responses and tool calls in real time against the full conversation, including the system prompt, and returns ALLOW or DENY with a reason. Its attack categories include policy evasion, such as jailbreak attempts, indirect prompt injection (instructions hidden in documents, emails, web pages or tool output the AI reads), credential access, data exfiltration, privilege escalation, destructive actions such as deleting critical data, and poisoning of memory or RAG documents. With SDK calls or the HTTP API, it can also redact sensitive data it detects in prompts and responses.',
      ],
    },
    {
      type: 'p',
      content: [
        'Monitor-only is the default mode: AI Guard reports its verdict without blocking, so you can tune it before you switch on blocking. SDKs cover Python, Node.js, Java and Ruby; other languages call an HTTP API. Automatic integrations include LangChain, the OpenAI and Anthropic SDKs and the AI SDK. It handles text and images only, so documents such as PDFs need converting first. Datadog says evaluations typically complete in under 100 ms.',
      ],
    },
    {
      type: 'p',
      content: [
        "Two details matter for security. AI Guard evaluates up to 14 million tokens and 700 requests a minute for each Datadog organisation; above that, automatic and manual integrations let the model or tool call proceed without an evaluation, while direct SDK calls raise an error your code can use to stop the call, so check your peak traffic against these limits and ask Datadog for higher ones if needed. And Datadog says AI Guard supports most languages but lists only those in which it has verified detection, among them English, German, French and Polish; Lithuanian is not on the list (checked 18 December 2026), so test AI Guard on prompts in your users' languages.",
      ],
    },
    {
      type: 'p',
      content: [
        "Datadog announced general availability on 2 November 2026. As of December 2026, AI Guard is generally available for protecting custom agents, while protection for coding agents such as Claude Code, Cursor and Codex is in preview. Datadog's documentation also says AI Guard processes all evaluations in the US, regardless of your Datadog site. For EU companies, settle that with whoever owns data protection before AI Guard sees personal data (see step 3 below).",
      ],
    },
    { type: 'h3', id: 'security-signals-around-ai-workloads', text: 'Security signals around AI workloads' },
    {
      type: 'p',
      content: [
        "Some attacks never touch a prompt. With stolen cloud keys, an attacker can run models at your expense. Datadog Cloud SIEM ships out-of-the-box rules for Amazon Bedrock abuse, such as denied attempts to discover Bedrock models or training jobs with long-term access keys, and InvokeModel calls across multiple regions. The rule description notes that attackers target Bedrock to host their own LLM service using the victim's resources.",
      ],
    },
    {
      type: 'h2',
      id: 'what-users-and-analysts-say-about-datadogs-ai-features',
      text: "What users and analysts say about Datadog's AI features",
    },
    {
      type: 'p',
      content: [
        "Independent views of Datadog's AI features on their own are few, and we found none yet for AI Guard, which only became generally available on 2 November 2026. Most published ratings cover the platform as a whole. As of 22 December 2026:",
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Independent assessment:' },
          ' the ',
          { link: 'Thoughtworks Technology Radar', href: 'https://www.thoughtworks.com/radar/platforms/datadog-llm-observability' },
          ' placed Datadog LLM Observability, now Agent Observability, in its "Trial" ring (worth trying on a project) in November 2025. For organisations already using Datadog, it said the feature may be "a straightforward way to gain visibility into AI workloads, assuming those workloads can be instrumented", and that configuring and using LLM instrumentation "requires care".',
        ],
        [
          { strong: 'Analysts:' },
          ' Datadog reports that Gartner named it a Leader in the ',
          { link: 'Magic Quadrant for Observability Platforms', href: 'https://www.datadoghq.com/newsroom/press-releases/datadog-named-a-leader-in-the-2026-gartner-magic-quadrant-for-observability-platforms/' },
          ' for the sixth year in a row (July 2026) and "the Company to Beat for observability platforms" in its ',
          { link: 'AI Vendor Race research', href: 'https://www.datadoghq.com/blog/datadog-observability-platforms-gartner-ai-vendor-race-2026/' },
          ' (August 2026). Datadog also reports that Forrester named it a Leader in its ',
          { link: 'Wave on AIOps platforms', href: 'https://www.datadoghq.com/newsroom/press-releases/datadog-named-a-leader-in-the-forrester-wave-aiops-platforms-q4-2026/' },
          ' (Q4 2026) and described its roadmap as committed to "the continued delivery of advanced AI features". These are Datadog\'s summaries of the reports, not our own assessment.',
        ],
        [
          { strong: 'Users:' },
          ' on the business software review site ',
          { link: 'PeerSpot', href: 'https://www.peerspot.com/products/datadog-reviews' },
          ', Datadog averages 4.3 out of 5 from 213 reviews, and 97% of reviewers would recommend it (page updated 20 December 2026). PeerSpot also ranks Datadog first in its AI Observability and AIOps categories, drawing on the same 213 reviews of the whole platform. PeerSpot\'s summary says teams value Datadog\'s "unified visibility across metrics, logs, traces" and want "more predictable pricing, clearer billing, stronger spending controls".',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'What this means for you: the ratings describe a strong monitoring platform, but they say little about how well AI Guard catches attacks on your traffic. Run it in monitor-only mode on real requests, compare its verdicts with your own review and check the cost at your expected volume before you rely on it.',
      ],
    },
    { type: 'h2', id: 'what-to-monitor-and-alert-on', text: 'What to monitor and alert on' },
    {
      type: 'p',
      content: [
        "We suggest starting with attack and leakage signals, then adding cost and quality. The table maps the core signals to risks in OWASP's 2026 list.",
      ],
    },
    {
      type: 'table',
      head: ['Risk (OWASP 2026)', 'Alert on', 'Datadog feature'],
      rows: [
        ['Prompt injection (LLM01)', 'Blocked or flagged requests per user, API key and feature', 'AI Guard'],
        [
          'Sensitive information disclosure (LLM02)',
          "Secrets, ID numbers or another customer's details in responses",
          'Sensitive Data Scanner and evaluations',
        ],
        [
          'Excessive agency (LLM03)',
          'High-impact tool calls (payments, deletions, outbound messages, permission changes) without an approval record',
          'Tool spans in Agent Observability; AI Guard',
        ],
        [
          'Unbounded consumption (LLM06)',
          'Spikes in tokens, spend or steps per agent run',
          'Agent Observability cost and usage dashboards',
        ],
      ],
    },
    { type: 'p', content: ['Then add these signals and habits:'] },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Read flags in context.' },
          ' A sudden rise in blocked requests from one user or key can mean probing; flags on ordinary traffic mean false positives to tune.',
        ],
        [
          { strong: 'Set hard limits as well as alerts' },
          ' on tokens, spend and steps per run. A looping agent burns money and repeats its mistakes.',
        ],
        [
          { strong: 'Watch the approvals themselves.' },
          " Microsoft's AI Red Team reported in June 2026, after twelve months of testing deployed agents, that bypassing the human approval step was the most consistently exploited failure mode, through methods such as consent fatigue and step-by-step escalation. It recommends scaling approval requirements to how reversible an action is and how much damage it could do, and splitting compound actions before they are approved. Alert on approvers who accept almost everything and on long chains of small approved steps. Our guide to ",
          { link: 'AI agents for business', href: '/blog/ai-agents-for-business' },
          ' covers approval tiers.',
        ],
        [{ strong: 'Watch cloud AI activity' }, ' from unexpected keys, accounts or regions.'],
        [
          { strong: 'Track quality and reliability' },
          ': ',
          { link: 'evaluation scores', href: '/ai-glossary#evaluation' },
          ' and user feedback around each model, prompt or data change, plus errors and latency.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        "For example, picture a support agent that reads customer emails, looks up orders and proposes refunds for a person to approve. Useful alerts: an email flagged as prompt injection, a reply that contains another customer's details, a refund without an approval record, an approver who accepts every refund within seconds, and one sender who triggers unusually many runs.",
      ],
    },
    {
      type: 'h2',
      id: 'how-to-set-it-up-a-step-by-step-checklist',
      text: 'How to set it up: a step-by-step checklist',
    },
    {
      type: 'ol',
      items: [
        [{ strong: 'List every AI feature and agent' }, ' with its model, tools, data, users and owner.'],
        [
          { strong: 'Instrument tracing' },
          ', ideally with the OpenTelemetry GenAI semantic conventions. Datadog accepts such traces (v1.37 and later) directly, through the Datadog Agent or through an OpenTelemetry Collector. The conventions are still marked "Development", so expect changes.',
        ],
        [
          { strong: 'Decide what may be stored, and where.' },
          ' The GDPR requires personal data to be "adequate, relevant and limited to what is necessary", and that includes personal data in prompts and traces. Redact personal data and secrets in an OpenTelemetry Collector before traces leave your network, use Sensitive Data Scanner as a second layer and set retention periods. Datadog\'s EU1 site is hosted in Germany, and Datadog notes that its sites can support different features. Check each AI feature you plan to use, including where it processes data (for AI Guard, the US). See ',
          { link: 'data security for AI', href: '/blog/data-security-for-ai' },
          ' for the GDPR side.',
        ],
        [
          { strong: 'Add a few evaluations' },
          ': sensitive data, a judge for your costliest failure (such as answers that ignore the source documents) and regular human review of a sample.',
        ],
        [
          { strong: 'Run runtime checks in monitor-only mode' },
          ' for a trial period, review what they would have blocked, then block clear cases such as destructive tool calls and data exfiltration.',
        ],
        [
          { strong: 'Write alerts with owners' },
          ' and a short runbook: who looks, what they check, how to switch off a tool or an agent.',
        ],
        [
          { strong: 'Re-test after every change' },
          ' to a model, prompt, tool or data source, using known attack prompts, and confirm the alerts fire.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'alternatives-to-datadog-for-monitoring-ai',
      text: 'Alternatives to Datadog for monitoring AI',
    },
    {
      type: 'p',
      content: [
        'OpenTelemetry is the common layer: traces that follow its GenAI conventions can go to more than one tool, so the choice you make now is easier to change later.',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Langfuse' },
          ': open-source LLM observability and evaluation built on OpenTelemetry (MIT licence outside its enterprise folders, which have their own licence). Self-host it or use Langfuse Cloud, whose EU region is in Ireland. ClickHouse acquired Langfuse on 16 January 2026, and Langfuse said no licensing changes are planned.',
        ],
        [
          { strong: 'Arize Phoenix' },
          ': AI observability and evaluation built on OpenTelemetry, free to self-host under the Elastic License 2.0, a source-available licence that is not OSI-approved.',
        ],
        [
          { strong: 'OpenLLMetry by Traceloop' },
          ': Apache 2.0 extensions built on OpenTelemetry that send LLM traces to tools you already run, Datadog included.',
        ],
        [
          { strong: 'NVIDIA NeMo Guardrails' },
          ': an Apache 2.0 library for programmable safety and security controls in LLM and agent apps. It adds checks, so pair it with one of the tools above for monitoring.',
        ],
      ],
    },
    { type: 'h3', id: 'how-to-choose', text: 'How to choose' },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Already on Datadog?' },
          ' Its AI features sit next to the logs, traces and security signals you already have.',
        ],
        [
          { strong: 'Traces must stay in-house?' },
          ' Self-hosted Langfuse or Phoenix keeps them on your servers, but you run, patch and back up the tool.',
        ],
        [
          { strong: 'Need to block as well as watch?' },
          ' Compare AI Guard with a ',
          { link: 'guardrails', href: '/ai-glossary#guardrails' },
          ' library such as NeMo Guardrails: language and framework support, where the checks run and how much latency they add.',
        ],
        [{ strong: 'Small team?' }, ' A simple setup someone watches beats a complete one nobody checks.'],
        [{ strong: 'Cost:' }, ' compare at your expected trace volume, including staff time.'],
      ],
    },
    { type: 'h2', id: 'common-pitfalls', text: 'Common pitfalls' },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Logging everything.' },
          ' Full prompts in a third-party tool create a new store of personal data.',
        ],
        [
          { strong: 'Treating dashboards as protection.' },
          ' Monitoring shows what happened; permissions, approvals and runtime checks limit what can happen.',
        ],
        [{ strong: 'Blocking on day one.' }, ' An untested check that blocks real users gets switched off.'],
        [
          { strong: 'Forgetting staff AI tools.' },
          ' Coding agents touch code, data and credentials too. Datadog announced Agent Console in June 2026 for monitoring AI agents and agentic developer tools such as Claude Code, Cursor and GitHub Copilot.',
        ],
      ],
    },
    { type: 'h2', id: 'how-we-can-help', text: 'How we can help' },
    {
      type: 'p',
      content: [
        "We build custom AI solutions for companies in Lithuania and the EU: AI agents and automation, business process automation, document checking and data extraction, AI adoption and strategy, and AI products, with logging, monitoring and security designed in from the start. We also offer software engineering services such as code audits, fractional CTO support and development, and a code audit can include a review of an existing AI feature's logging, alerts and controls. See our ",
        { link: 'AI product development service', href: '/services/ai-product-development' },
        ', which includes monitoring of quality, latency and cost, or ',
        { link: 'contact us', href: '/contact' },
        '.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Key points',
    items: [
      'Monitoring AI in production means recording what it saw and did, judging if it was safe and correct, blocking clear threats and alerting a person.',
      'Datadog covers AI security in four layers: Agent Observability tracing, evaluations with Sensitive Data Scanner, AI Guard runtime checks and Cloud SIEM rules.',
      "Microsoft's AI Red Team found bypassing approval was the most consistently exploited failure mode in deployed agents, so alert on approvers who accept almost everything.",
      "Gartner and Forrester rank Datadog's platform among the leaders, Datadog reports; PeerSpot reviewers rate it 4.3 out of 5 and want more predictable pricing.",
      'Self-hosted Langfuse and Arize Phoenix, alternatives to Datadog, keep AI traces on your servers, but you run, patch and back them up.',
    ],
  },
  faq: {
    heading: 'FAQ',
    items: [
      {
        question: 'What does Datadog offer for AI security?',
        answer: "Datadog's Agent Observability (formerly LLM Observability) traces every step of an LLM app or agent. Evaluations and Sensitive Data Scanner flag risky output and redact sensitive data, AI Guard checks prompts, responses and tool calls at runtime and returns ALLOW or DENY, and Cloud SIEM rules flag abuse of Amazon Bedrock.",
      },
      {
        question: "How do users and analysts rate Datadog's AI features?",
        answer: 'Few independent reviews rate them on their own. The Thoughtworks Technology Radar placed Datadog LLM Observability, now Agent Observability, in its "Trial" ring in November 2025; we found no independent rating of AI Guard as of December 2026. For the platform as a whole, PeerSpot reviewers give Datadog 4.3 out of 5 from 213 reviews and want more predictable pricing; PeerSpot\'s first place for Datadog in its AI Observability category draws on the same reviews. Datadog reports Leader placements from Gartner and Forrester in 2026. Test AI Guard on your own traffic before you rely on it.',
      },
      {
        question: 'What should you alert on when monitoring AI in production?',
        answer: 'Start with signs of attack or leakage: blocked or flagged requests, sensitive data in responses and high-impact tool calls without an approval record. Then add cost and quality signals, such as token spikes, agent runs hitting their step limit and falling evaluation scores. Give every alert an owner.',
      },
      {
        question: 'Is Datadog AI Guard generally available?',
        answer: 'Yes, for custom agents: Datadog announced general availability on 2 November 2026. Protection for coding agents such as Claude Code, Cursor and Codex is in preview as of December 2026. Monitor-only is the default mode, so you can review its verdicts before it blocks anything.',
      },
      {
        question: 'Do you need Datadog to monitor AI agents?',
        answer: 'No. Datadog suits teams that already use it, because AI traces then sit next to their other monitoring. Langfuse and Arize Phoenix cover tracing and evaluation, OpenLLMetry sends traces to tools you already run, and NVIDIA NeMo Guardrails adds runtime checks.',
      },
      {
        question: 'How do you keep AI monitoring data in line with the GDPR?',
        answer: "Treat prompts, responses and traces as personal data whenever they contain it. Store only what you need, redact before data leaves your network and set retention periods. Datadog's EU1 site is hosted in Germany, but check each feature: as of December 2026, AI Guard processes its evaluations in the US whatever Datadog site you use.",
      },
    ],
  },
  sources: {
    heading: 'Sources',
    items: [
      {
        title: 'Agent Observability, Datadog documentation, accessed 18 Dec 2026',
        url: 'https://docs.datadoghq.com/llm_observability/',
      },
      {
        title: 'Terms and concepts, Agent Observability, Datadog documentation, accessed 9 Dec 2026',
        url: 'https://docs.datadoghq.com/llm_observability/terms/',
      },
      {
        title: 'Datadog LLM Observability Is Now Generally Available to Help Businesses Monitor, Improve and Secure Generative AI Applications, Datadog press release, 26 Jun 2024',
        url: 'https://www.datadoghq.com/newsroom/press-releases/datadog-llm-observability-is-now-generally-available-to-help-businesses-monitor-improve-and-secure-generative-ai-applications/',
      },
      {
        title: 'Evaluations, Datadog documentation, accessed 18 Dec 2026',
        url: 'https://docs.datadoghq.com/llm_observability/investigate/evaluations/',
      },
      {
        title: 'Managed evaluations, Datadog documentation, accessed 18 Dec 2026',
        url: 'https://docs.datadoghq.com/llm_observability/investigate/evaluations/managed_evaluations/',
      },
      {
        title: 'Data security and RBAC, Agent Observability, Datadog documentation, accessed 9 Dec 2026',
        url: 'https://docs.datadoghq.com/llm_observability/data_security_and_rbac/',
      },
      {
        title: 'AI Guard, Datadog documentation, accessed 18 Dec 2026',
        url: 'https://docs.datadoghq.com/security/ai_guard/',
      },
      {
        title: 'AI Guard, Datadog blog, 3 Feb 2026 (updated 2 Nov 2026)',
        url: 'https://www.datadoghq.com/blog/ai-guard/',
      },
      {
        title: 'Agents make decisions at runtime: your security controls should too, Datadog blog, 2 Nov 2026',
        url: 'https://www.datadoghq.com/blog/runtime-security-for-ai-agents/',
      },
      {
        title: 'AI Guard for Security, Datadog product page, accessed 18 Dec 2026',
        url: 'https://www.datadoghq.com/products/security/ai-guard/',
      },
      {
        title: 'Datadog Launches 100+ Capabilities to Help Customers Drive Autonomy and Manage Growing AI and Security Complexity, Datadog press release, 9 Jun 2026',
        url: 'https://www.datadoghq.com/newsroom/press-releases/datadog-launches-100-plus-capabilities-to-help-customers-drive-autonomy-and-manage-growing-ai-and-security-complexity/',
      },
      {
        title: 'Amazon Bedrock discovery attempt by long term access key, Datadog detection rule, accessed 9 Dec 2026',
        url: 'https://docs.datadoghq.com/security/default_rules/def-000-an8/',
      },
      {
        title: 'Amazon Bedrock activity InvokeModel multiple regions, Datadog detection rule, accessed 9 Dec 2026',
        url: 'https://docs.datadoghq.com/security/default_rules/def-000-ynk/',
      },
      {
        title: 'Datadog Named a Leader in the 2026 Gartner Magic Quadrant For Observability Platforms For Sixth Consecutive Year, Datadog press release, 15 Jul 2026',
        url: 'https://www.datadoghq.com/newsroom/press-releases/datadog-named-a-leader-in-the-2026-gartner-magic-quadrant-for-observability-platforms/',
      },
      {
        title: 'Datadog named the Company to Beat for observability platforms in 2026 Gartner AI Vendor Race report, Datadog blog, 14 Sep 2026',
        url: 'https://www.datadoghq.com/blog/datadog-observability-platforms-gartner-ai-vendor-race-2026/',
      },
      {
        title: 'Datadog Named a Leader in AIOps Platforms Research, Datadog press release, 29 Oct 2026',
        url: 'https://www.datadoghq.com/newsroom/press-releases/datadog-named-a-leader-in-the-forrester-wave-aiops-platforms-q4-2026/',
      },
      {
        title: 'Datadog Reviews, PeerSpot, updated 20 Dec 2026, accessed 22 Dec 2026',
        url: 'https://www.peerspot.com/products/datadog-reviews',
      },
      {
        title: 'Datadog LLM Observability, Technology Radar (Trial), Thoughtworks, 5 Nov 2025',
        url: 'https://www.thoughtworks.com/radar/platforms/datadog-llm-observability',
      },
      {
        title: 'Datadog sites, Datadog documentation, accessed 18 Dec 2026',
        url: 'https://docs.datadoghq.com/getting_started/site/',
      },
      {
        title: 'Datadog Agent Observability natively supports OpenTelemetry GenAI Semantic Conventions, Datadog blog, 1 Dec 2025',
        url: 'https://www.datadoghq.com/blog/llm-otel-semantic-convention/',
      },
      {
        title: 'GenAI semantic conventions (status: Development), OpenTelemetry (GitHub), accessed 9 Dec 2026',
        url: 'https://github.com/open-telemetry/semantic-conventions-genai/tree/main/docs/gen-ai',
      },
      {
        title: 'Langfuse repository, Langfuse (GitHub), accessed 9 Dec 2026',
        url: 'https://github.com/langfuse/langfuse',
      },
      {
        title: 'Langfuse licence file, Langfuse (GitHub), accessed 9 Dec 2026',
        url: 'https://github.com/langfuse/langfuse/blob/main/LICENSE',
      },
      {
        title: 'Data Regions & Availability, Langfuse documentation, accessed 9 Dec 2026',
        url: 'https://langfuse.com/security/data-regions',
      },
      {
        title: 'Langfuse joins ClickHouse, Langfuse blog, 16 Jan 2026',
        url: 'https://langfuse.com/blog/joining-clickhouse',
      },
      {
        title: 'Arize Phoenix repository, Arize AI (GitHub), accessed 9 Dec 2026',
        url: 'https://github.com/Arize-ai/phoenix',
      },
      {
        title: 'Licensing FAQ, Elastic, accessed 9 Dec 2026',
        url: 'https://www.elastic.co/pricing/faq/licensing',
      },
      {
        title: 'OpenLLMetry repository, Traceloop (GitHub), accessed 9 Dec 2026',
        url: 'https://github.com/traceloop/openllmetry',
      },
      {
        title: 'NeMo Guardrails repository, NVIDIA (GitHub), accessed 9 Dec 2026',
        url: 'https://github.com/NVIDIA-NeMo/Guardrails',
      },
      {
        title: 'OWASP GenAI LLM Top 10 2026, OWASP GenAI Security Project (GitHub), accessed 9 Dec 2026',
        url: 'https://github.com/GenAI-Security-Project/GenAI-LLM-Top10',
      },
      {
        title: 'Continuously hardening ChatGPT Atlas against prompt injection attacks, OpenAI, 22 Dec 2025',
        url: 'https://openai.com/index/hardening-atlas-against-prompt-injection',
      },
      {
        title: 'Updating the taxonomy of failure modes in agentic AI systems: What a year of red teaming taught us, Microsoft Security Blog, 4 Jun 2026',
        url: 'https://www.microsoft.com/en-us/security/blog/2026/06/04/updating-taxonomy-failure-modes-agentic-ai-systems-year-red-teaming-taught-us/',
      },
      {
        title: 'Regulation (EU) 2016/679 (GDPR), Art. 5(1)(c), EUR-Lex',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      },
    ],
  },
};

export default content;

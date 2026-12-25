import type { GlossaryContent } from '../types';

/**
 * English text of /ai-glossary, written on 11 Dec 2026 (marketing/seo-2026-12/innov/glossary). Facts follow the
 * sources listed at the end; the legal and regulatory entries follow the official texts (AI Act as amended by
 * Regulation (EU) 2026/1744, GDPR). Definitions are 30 to 70 words, the intro 60 to 100 (glossary.test.tsx).
 */
const content: GlossaryContent = {
  lang: 'en',
  eyebrow: 'Glossary',
  h1: 'AI Glossary for Business: Key Terms in Plain Words',
  intro: [
    'This glossary explains, in plain words, the AI terms business owners meet when they buy or use AI. Each entry gives a short definition, one question worth asking a vendor or your own team, and links to the service page or article where we cover the topic in depth.',
    'Legal and regulatory entries follow the official texts as they stand in December 2026. Terms are grouped by topic, and the A to Z list takes you straight to any term.',
  ],
  labels: {
    by: 'By',
    updated: 'Updated',
    contents: 'Sections',
    allTerms: 'All terms, A to Z',
    ask: 'Question to ask:',
    more: 'More on this:',
    service: 'service',
    article: 'article',
    newTab: '(opens in a new tab)',
  },
  sections: {
    'ai-basics': {
      heading: 'AI basics',
      intro: 'The core words you will meet in almost every AI proposal.',
    },
    'prompts-context-and-knowledge': {
      heading: 'Prompts, context and company knowledge',
      intro: 'How a model gets the instructions and company information it needs for a task.',
    },
    'agents-and-safeguards': {
      heading: 'AI agents and safeguards',
      intro: 'How AI takes actions in your systems, and the controls that keep those actions in check.',
    },
    'automation-and-documents': {
      heading: 'Automation and documents',
      intro: 'Terms for automating office work and for reading documents with AI.',
    },
    'from-idea-to-production': {
      heading: 'From idea to production',
      intro: 'The stages of an AI project, and how to check that it works before and after go-live.',
    },
    'data-protection-and-eu-rules': {
      heading: 'Data protection and EU rules',
      intro:
        'Plain summaries of the EU rules buyers meet most often, checked against the official texts in December 2026. Your lawyer or data protection officer owns the legal assessment.',
    },
  },
  terms: {
    'artificial-intelligence': {
      term: 'Artificial intelligence (AI)',
      alternateNames: ['AI', 'AI system'],
      definition:
        "Software that does tasks we usually associate with human intelligence, such as understanding language, recognising images or making predictions. Most of today's AI learns patterns from data rather than following only rules written by people. The EU AI Act calls such software an AI system: a machine-based system that infers from its input how to generate outputs such as predictions, content, recommendations or decisions.",
      ask: 'Which part of this solution is AI, and which parts are ordinary software rules?',
    },
    'generative-ai': {
      term: 'Generative AI',
      definition:
        'AI that creates new content, such as text, images, audio, video or code, from a prompt and the patterns it learned from large amounts of training data. Chat assistants, writing tools and image generators are typical examples. The output can sound convincing and still be wrong, so business use needs review steps that match the risk of each task.',
      ask: 'Who reviews AI-generated content before it reaches customers, and how is that review recorded?',
    },
    'large-language-model': {
      term: 'Large language model (LLM)',
      alternateNames: ['LLM'],
      definition:
        'An AI model trained on very large amounts of text, first to predict the next piece of text and then to follow instructions. It can answer questions, summarise, translate, classify and draft. LLMs sit behind most chat assistants and AI agents. On its own, a model answers from what it learned in training; for current or company facts, connect it to your documents or systems.',
      ask: 'Which model and version does the solution use, where does it run, and how will model updates be handled?',
    },
    token: {
      term: 'Token',
      definition:
        'The unit of text a language model reads and writes, often a word or part of a word. Providers count usage and set context limits in tokens, so the number of tokens drives both cost and how much fits into one request. OpenAI gives a rule of thumb of about four characters per token in English; counts differ by model and language.',
      ask: 'How many tokens will a typical task use, and how will usage be monitored?',
    },
    hallucination: {
      term: 'Hallucination',
      alternateNames: ['confabulation'],
      definition:
        'A confident answer from an AI model that is false or made up, such as an invented figure, source or contract clause. NIST calls it confabulation. OpenAI researchers link it partly to training and evaluation that reward guessing over admitting uncertainty. Good context, answers tied to cited sources, tests on real cases and human review reduce the risk; none removes it completely.',
      ask: 'How does the system show where each answer came from, and what happens when it does not know?',
    },
    'open-weight-model': {
      term: 'Open-weight model',
      definition:
        'A model whose trained parameters, called weights, are published, so you can run it on your own servers or with a cloud provider you choose. That can help when data must stay in-house. The licence decides how you may use it, and open weights do not always mean the training data or code are open too. Running it yourself means you handle updates, security and capacity.',
      ask: 'What licence covers the model, and who will run, update and secure it?',
    },
    prompt: {
      term: 'Prompt',
      definition:
        'The instructions and input you give an AI model for one task: the request itself, plus any role, rules, examples or documents sent with it. Fixed instructions set by the builder are often called a system prompt. Clear prompts state the goal, what good output looks like and what to do when information is missing.',
      ask: 'Can we see the instructions the system uses, track their versions and control who may change them?',
    },
    context: {
      term: 'Context',
      definition:
        'Everything a model sees when it handles a task: instructions, examples, retrieved documents, conversation history, tool results and data from your systems. The model knows only its training and this context, so missing context leads to guesses. Context engineering is the work of choosing that information: enough to do the job well, and nothing it does not need.',
      ask: 'What information will the model see for each task, and who keeps that information up to date?',
    },
    'context-window': {
      term: 'Context window',
      definition:
        'The maximum amount of text, measured in tokens, that a model can take into account in one request, including instructions, documents, conversation and its own answer. Some current models accept a million tokens or more, but research and vendor documentation show that accuracy usually drops as input grows, so a larger window does not replace choosing the right content.',
      ask: 'How large are the documents in a typical task, and how do you choose what goes into each request?',
    },
    rag: {
      term: 'Retrieval-augmented generation (RAG)',
      alternateNames: ['RAG'],
      definition:
        'A method in which the system first searches your documents or data for the passages relevant to a question, then gives only those passages to the model to answer from. Answers stay tied to current company sources without retraining the model. Quality depends on the search, so test retrieval on its own and enforce access rights in the search layer.',
      ask: 'How do you check that the right passages are found and that users only see documents they are allowed to see?',
    },
    'embeddings-and-vector-search': {
      term: 'Embeddings and vector search',
      alternateNames: ['embeddings', 'vector search'],
      definition:
        'An embedding turns a piece of text or an image into a list of numbers (a vector) that captures its meaning, so similar content gets similar numbers. Vector search compares these vectors to find passages that mean the same thing even in different words. It is a common search layer behind RAG, and the stored vectors need the same access controls as the source documents.',
      ask: 'Where are the vectors stored, and are they deleted when the source document is deleted?',
    },
    'fine-tuning': {
      term: 'Fine-tuning',
      definition:
        'Further training of an existing model on your own examples, so it follows a format, style or narrow task, such as classification, more reliably. Set up evaluations first, so you can tell whether it helps. For facts that change, retrieval (RAG) is usually the better tool, since a tuned model learns nothing new until it is trained again. Personal data in the examples falls under the GDPR.',
      ask: 'What would fine-tuning improve here that better prompts or retrieval cannot, and how will you measure it?',
    },
    'ai-agent': {
      term: 'AI agent',
      definition:
        'Software that uses a language model to work towards a goal: it decides the next step, uses tools such as your CRM, ERP, email or document system, and checks the result until the task is done or a person must step in. A chatbot answers; a fixed automation repeats set steps; an agent chooses its own steps. Agentic AI is the wider field of such systems.',
      ask: 'Which actions can the agent take without approval, and how is every action logged?',
    },
    'tool-use': {
      term: 'Tool use (function calling)',
      alternateNames: ['function calling'],
      definition:
        'The way a model acts outside the conversation. The application describes the available tools, such as finding an order or creating a ticket; the model asks to use one with specific inputs; the application runs it and returns the result. The model itself executes nothing, so permissions, input checks and approvals belong in the application, not in the prompt.',
      ask: "Which tools can the model call, with whose permissions, and which calls need a person's approval?",
    },
    mcp: {
      term: 'Model Context Protocol (MCP)',
      alternateNames: ['MCP'],
      definition:
        "An open standard for connecting AI applications to the systems where your data and tools live, such as a CRM, a ticketing tool or a code repository. Anthropic released it in November 2024 and in December 2025 donated it to the Linux Foundation's new Agentic AI Foundation. An MCP server offers tools; safety still depends on the permissions and approvals you set.",
      ask: 'Which MCP servers will the system use, who maintains them, and will they start as read-only?',
    },
    'human-in-the-loop': {
      term: 'Human in the loop',
      definition:
        'A design in which a person reviews or approves certain AI outputs or actions before they take effect, such as payments, refunds, messages to customers or decisions about people. Good set-ups send only uncertain or high-impact cases to a named person, show the evidence and record each decision, so approval does not become a rubber stamp. The EU AI Act will separately require human oversight for high-risk systems.',
      ask: 'Which steps need approval, who gives it, and what does that person see before deciding?',
    },
    guardrails: {
      term: 'Guardrails',
      definition:
        'Controls around an AI system that keep it within set limits: checks on what goes in, such as blocking personal data or suspicious instructions; checks on what comes out, such as format, tone or banned topics; and limits on actions, such as amount limits or read-only access. They reduce risk rather than remove it, so they work best in layers with monitoring and human approval.',
      ask: 'Which inputs, outputs and actions do your guardrails block, and how do you test that they work?',
    },
    'prompt-injection': {
      term: 'Prompt injection',
      definition:
        'An attack in which instructions, typed by a user or hidden in content the AI reads, such as an email, web page or file, make it ignore its rules, leak data or misuse its tools. OWASP ranks it first among LLM application risks in 2026; OpenAI says it is unlikely ever to be fully solved. Limit what the AI can reach and do, and require approval for risky actions.',
      ask: 'What could an attacker achieve if a document or email the system reads contained hidden instructions?',
    },
    'business-process-automation': {
      term: 'Business process automation',
      definition:
        'Using software to run repeatable business work, such as handling orders, invoices, requests or reports, with fewer manual steps. With AI, models handle the steps that need reading or writing, like understanding an email or drafting a reply, while ordinary software applies fixed rules, updates systems and asks for approvals. Start with a process that is frequent, well understood and easy to measure.',
      ask: 'How much time does this process take today, and how will we measure the change after automation?',
    },
    rpa: {
      term: 'Robotic process automation (RPA)',
      alternateNames: ['RPA'],
      definition:
        'Software robots that repeat rule-based steps a person would do on screen, such as copying data between systems, filling in forms or downloading reports. RPA works well when inputs and screens stay the same, but it tends to break when a layout or document format changes. AI can help with varied inputs, such as free-text emails, that rule-based bots struggle with.',
      ask: 'Which steps here are truly fixed rules, and which change from case to case?',
    },
    'workflow-orchestration': {
      term: 'Workflow orchestration',
      definition:
        'Coordinating the steps of an automated process across models, tools and systems: what runs in which order, what runs in parallel, how failed steps are retried and where a person approves. In a workflow the steps are fixed in code; in an agent the model picks them. For most first projects a workflow is easier to test and log, with model decisions only where they are needed.',
      ask: 'What happens when a step fails halfway, and can the process resume without repeating work?',
    },
    ocr: {
      term: 'Optical character recognition (OCR)',
      alternateNames: ['OCR'],
      definition:
        'Technology that turns images of text, such as scanned pages, photos or image-only PDFs, into machine-readable text. Classic OCR reads characters but not meaning; modern AI models can also read layout, tables and handwriting, with varying accuracy. Scan quality still matters, so check results on your own documents, including poor scans and Lithuanian letters such as ą, č and ž.',
      ask: 'How accurately does it read our worst real scans, and what happens to pages it cannot read?',
    },
    'document-data-extraction': {
      term: 'Document data extraction',
      definition:
        'Pulling specific fields out of documents, such as supplier, invoice number, dates, quantities and amounts, into a spreadsheet or business system. AI models read varied layouts that fixed templates miss, and structured output formats keep the results in a predictable shape. Validation rules, such as totals that must add up, decide which documents go straight through and which a person reviews.',
      ask: 'Which fields matter to us, and what accuracy per field do you measure on our own documents?',
    },
    'document-cross-checking': {
      term: 'Document cross-checking',
      definition:
        'Comparing related documents line by line to find differences, for example an order, a delivery note and an invoice (often called three-way matching), or a certificate against a specification. AI reads the documents and flags mismatches in codes, quantities, prices or dates; a named person approves or rejects each flag, so the decision and the responsibility stay with your team.',
      ask: 'Who approves each flagged difference, and how are approvals recorded for audits?',
    },
    'use-case': {
      term: 'Use case',
      definition:
        'One specific task where AI would help, described in business terms: who does the work today, what goes in, what good output looks like, how often it happens and what an error costs. A clear use case makes it possible to judge value, data needs and risk before anyone builds anything. Start with one, not a list of ten.',
      ask: 'Which single task would you start with, and how will we know after the pilot whether it worked?',
    },
    'proof-of-concept': {
      term: 'Proof of concept (PoC)',
      alternateNames: ['PoC'],
      definition:
        'A small, quick build that tests whether an idea can work at all, usually on a sample of your real data and with a few users, before you commit to a full build. It shows whether the approach works and is good enough, not how the system will run every day. Agree the success criteria before it starts.',
      ask: 'What exactly will the proof of concept show, on which data, and what result would make us stop?',
    },
    pilot: {
      term: 'Pilot',
      definition:
        'A limited run of a working solution in real daily work, with a small group, real cases and agreed measures, before a wider rollout. Measure a baseline first, run it long enough to get past the early adjustment period, and count the time people spend checking AI output. A pilot should end with a clear decision: expand, change or stop.',
      ask: 'Which numbers will we compare before and after the pilot, and who makes the decision at the end?',
    },
    evaluation: {
      term: 'Evaluation (evals)',
      alternateNames: ['evals'],
      definition:
        'Testing an AI system against a fixed set of real examples with known good answers, scored by rules, by people or by another model acting as a judge. Run the same set after every change to prompts, models or data to see whether quality went up or down. A model judge should itself be checked against human ratings. Without evaluations, nobody can tell whether a change helped.',
      ask: 'How many real cases are in your test set, and can we see the scores before and after each change?',
    },
    'model-monitoring': {
      term: 'Model monitoring',
      definition:
        'Watching an AI system in production: tracing each request and tool call, tracking quality scores, errors, latency and cost, and alerting on unusual behaviour, such as leaked personal data or a spike in blocked requests. Changes to models or data can lower quality without any error message, so monitoring should include regular evaluation on fresh cases. Logs may hold personal data too.',
      ask: 'What will you monitor after go-live, who receives the alerts, and how long are logs kept?',
    },
    gdpr: {
      term: 'General Data Protection Regulation (GDPR)',
      alternateNames: ['GDPR'],
      definition:
        "The EU's data protection law, Regulation (EU) 2016/679, which has applied since 25 May 2018. Its general rules apply when an AI tool processes personal data, such as names, emails or CVs: you need a lawful basis, may process only the data the purpose needs (data minimisation), must tell people how their data is used and must keep it secure.",
      ask: 'Which personal data will the system process, on what lawful basis, and where is that recorded?',
    },
    'data-processing-agreement': {
      term: 'Data processing agreement (DPA)',
      alternateNames: ['DPA'],
      definition:
        'The contract the GDPR requires when a vendor, such as an AI provider or a developer, processes personal data on your behalf (Article 28). It says the vendor acts only on your documented instructions and covers confidentiality, security, the use of sub-processors, help with requests from the people concerned, deletion or return of the data when the service ends, and audits.',
      ask: 'Will you sign a data processing agreement, and which sub-processors, model providers included, receive our data?',
    },
    dpia: {
      term: 'Data protection impact assessment (DPIA)',
      alternateNames: ['DPIA'],
      definition:
        "An assessment the GDPR requires before processing that is likely to result in a high risk to people's rights and freedoms, in particular when using new technologies (Article 35). It describes the processing, checks that it is necessary and proportionate, assesses the risks to people and sets measures to reduce them. Systematic automated evaluation of people with significant effects is a typical trigger.",
      ask: 'Does this use need a DPIA, and if not, where do we record why?',
    },
    'data-residency': {
      term: 'Data residency',
      definition:
        'Where your data is stored and processed. Some AI providers let eligible customers choose an EU or EEA region, sometimes fixed when a project is created; others process data globally. The GDPR does not require processing inside the EU, but personal data may leave the EEA only under its Chapter V conditions, such as an adequacy decision or standard contractual clauses.',
      ask: 'Where exactly are our prompts, files, logs and backups stored and processed, sub-processors included?',
    },
    'eu-ai-act': {
      term: 'EU AI Act',
      alternateNames: ['AI Act'],
      definition:
        'Regulation (EU) 2024/1689, the EU law on AI, in force since 1 August 2024 and applied in stages. It bans some practices, sets strict rules for high-risk AI and adds transparency duties for systems such as chatbots; minimal-risk AI, such as spam filters, gets no specific rules beyond AI literacy. After a July 2026 amendment, high-risk rules for Annex III uses apply from 2 December 2027.',
      ask: 'Which risk category does this use fall into under the AI Act, and are we the provider or the deployer of the AI system?',
    },
    'provider-and-deployer': {
      term: 'Provider and deployer',
      definition:
        'The two main roles in the EU AI Act. The provider develops an AI system or general-purpose AI model, or has one developed, and puts it on the market or into service under its own name. The deployer uses an AI system under its authority in professional work. A company using AI is usually a deployer but can be the provider of its own system. Most obligations fall on providers.',
      ask: 'If you build a custom AI system for us, who will be its provider under the AI Act?',
    },
    'high-risk-ai-system': {
      term: 'High-risk AI system',
      definition:
        'Under the EU AI Act, mainly AI used for purposes listed in Annex III, such as recruitment, exam grading or credit scoring, and AI that is a safety component of Annex I products needing third-party conformity assessment. Providers must manage risk, data quality, documentation, record-keeping, human oversight, accuracy and security; deployers have duties too. The rules apply from 2 December 2027 (Annex III) and 2 August 2028 (Annex I).',
      ask: 'Could this use fall under Annex III, for example by assessing job applicants or creditworthiness?',
    },
    'ai-literacy': {
      term: 'AI literacy',
      definition:
        'The skills people need to use AI sensibly and understand its risks. Since 2 February 2025, the EU AI Act has required providers and deployers to take AI literacy measures for their staff. Since a July 2026 amendment, they must support its development, but no specific level or certificate is required. A short session on which data may go into which tool is a good start.',
      ask: "What will our staff learn about this tool's limits and data rules, and how will we record it?",
    },
    'transparency-obligations': {
      term: 'Transparency obligations',
      definition:
        'AI Act duties under Article 50, applying since 2 August 2026. People must be told when they interact with an AI system, such as a chatbot, unless it is obvious. Providers of generative AI must mark its output as AI-generated in a machine-readable way, and deployers must disclose deepfakes and, in some cases, AI-generated or manipulated text published to inform the public.',
      ask: 'Where will users see that they are dealing with AI, and is the generated content marked?',
    },
  },
  links: {
    '/services/custom-ai-solutions': 'Custom AI solutions',
    '/services/ai-agents': 'AI agents and automation',
    '/services/process-automation': 'Business process automation with AI',
    '/services/document-checking': 'AI document checking and data extraction',
    '/services/invoice-checking': 'AI invoice processing and checking',
    '/services/ai-strategy': 'AI adoption and strategy',
    '/services/ai-product-development': 'AI product development',
    '/services/ai-training': 'AI training for companies',
    '/blog/ai-act-for-companies': 'EU AI Act for companies',
    '/blog/choosing-ai-tools-for-business': 'Choosing an AI tool for your company',
    '/blog/ai-context-engineering': 'Context engineering: AI context for business',
    '/blog/working-with-ai': 'Working with AI',
    '/blog/ai-security-risks': 'AI security risks: the OWASP LLM Top 10',
    '/blog/data-security-for-ai': 'Data security for AI: GDPR and AI Act checklist',
    '/blog/datadog-ai-security-monitoring': 'Monitoring AI in production',
    '/blog/ai-business-process-automation': 'Which processes to automate first',
    '/blog/ai-agents-for-business': 'AI agents for business',
    '/blog/ai-in-software-development': 'AI in software development',
  },
  sources: {
    heading: 'Sources',
    note: 'Checked on 11 December 2026. Legal and regulatory statements follow the official texts.',
    items: [
      {
        title:
          'Regulation (EU) 2024/1689 (Artificial Intelligence Act), Articles 3, 4, 6, 14, 26 and 50 and Annexes I and III, Official Journal of the European Union, 12 July 2024',
        url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
      },
      {
        title:
          'Regulation (EU) 2024/1689 (Artificial Intelligence Act), consolidated text as amended by Regulation (EU) 2026/1744, version of 27 July 2026, EUR-Lex',
        url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27',
      },
      {
        title:
          'Regulation (EU) 2026/1744 of 8 July 2026 (Digital Omnibus on AI), amending the AI Act (cited here: Articles 4, 111 and 113), Official Journal of the European Union, 24 July 2026',
        url: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj',
      },
      {
        title: 'AI Act, European Commission, updated 27 November 2026',
        url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
      },
      {
        title: 'AI Literacy: Questions & Answers, European Commission, updated 26 November 2026',
        url: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
      },
      {
        title:
          'Regulation (EU) 2016/679 (General Data Protection Regulation), Articles 5, 6, 28, 35 and 99 and Chapter V, Official Journal of the European Union, 4 May 2016',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      },
      {
        title:
          'Guidelines 07/2020 on the concepts of controller and processor in the GDPR, European Data Protection Board, version 2.0, 7 July 2021',
        url: 'https://www.edpb.europa.eu/documents/guideline/guidelines-072020-on-the-concepts-of-controller-and-processor-in-the-gdpr_en',
      },
      {
        title: 'International dimension of data protection, European Commission, accessed 11 December 2026',
        url: 'https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection_en',
      },
      {
        title: 'Data residency, OpenAI API documentation, accessed 11 December 2026',
        url: 'https://developers.openai.com/api/docs/guides/data-residency',
      },
      {
        title:
          'Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1), NIST, July 2024',
        url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf',
      },
      {
        title: 'Why language models hallucinate, OpenAI, 5 September 2025',
        url: 'https://openai.com/index/why-language-models-hallucinate/',
      },
      {
        title: 'Understanding and counting tokens, OpenAI Help Center, accessed 11 December 2026',
        url: 'https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens',
      },
      {
        title: 'Context windows, Claude Platform documentation (Anthropic), accessed 11 December 2026',
        url: 'https://platform.claude.com/docs/en/build-with-claude/context-windows',
      },
      {
        title:
          'Context Rot: How Increasing Input Tokens Impacts LLM Performance, Chroma (Hong, Troynikov, Huber), 14 July 2025',
        url: 'https://www.trychroma.com/research/context-rot',
      },
      {
        title: 'Effective context engineering for AI agents, Anthropic, 29 September 2025',
        url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
      },
      {
        title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, Lewis et al., NeurIPS 2020',
        url: 'https://arxiv.org/abs/2005.11401',
      },
      {
        title: 'Embeddings, OpenAI API documentation, accessed 11 December 2026',
        url: 'https://developers.openai.com/api/docs/guides/embeddings',
      },
      {
        title: 'Supervised fine-tuning, OpenAI API documentation, accessed 11 December 2026',
        url: 'https://developers.openai.com/api/docs/guides/supervised-fine-tuning',
      },
      {
        title: 'Function calling, OpenAI API documentation, accessed 11 December 2026',
        url: 'https://developers.openai.com/api/docs/guides/function-calling',
      },
      {
        title: 'Structured outputs, OpenAI API documentation, accessed 11 December 2026',
        url: 'https://developers.openai.com/api/docs/guides/structured-outputs',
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
        title: 'Introducing the Model Context Protocol, Anthropic, 25 November 2024',
        url: 'https://www.anthropic.com/news/model-context-protocol',
      },
      {
        title:
          'Linux Foundation Announces the Formation of the Agentic AI Foundation (AAIF), Linux Foundation, 9 December 2025',
        url: 'https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation',
      },
      {
        title: 'OWASP GenAI LLM Top 10 2026, OWASP GenAI Security Project, August 2026',
        url: 'https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/',
      },
      {
        title: 'Continuously hardening ChatGPT Atlas against prompt injection attacks, OpenAI, 22 December 2025',
        url: 'https://openai.com/index/hardening-atlas-against-prompt-injection',
      },
      {
        title: 'Evaluation best practices, OpenAI API documentation, accessed 11 December 2026',
        url: 'https://developers.openai.com/api/docs/guides/evaluation-best-practices',
      },
      {
        title: 'GenAI semantic conventions, OpenTelemetry, accessed 11 December 2026',
        url: 'https://github.com/open-telemetry/semantic-conventions-genai/tree/main/docs/gen-ai',
      },
      {
        title: 'The ROI of AI-assisted Software Development, DORA (Google Cloud), version 2026.1',
        url: 'https://services.google.com/fh/files/misc/dora-roi-of-ai-assisted-software-development-2026.pdf',
      },
      {
        title: 'The Open Source AI Definition 1.0, Open Source Initiative, accessed 11 December 2026',
        url: 'https://opensource.org/ai/open-source-ai-definition',
      },
    ],
  },
  cta: {
    heading: 'Not sure where to start?',
    text: 'Tell us about the process or product you have in mind, and we will say plainly where AI fits and where it does not. The first call and a written note on one sample set are free; the pilot is paid.',
    button: 'Discuss your AI project',
  },
};

export default content;

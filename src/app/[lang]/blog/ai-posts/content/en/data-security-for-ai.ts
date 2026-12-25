import type { AiPostContent } from '../../types';

/**
 * English text of /blog/data-security-for-ai. Source: the fact-checked, native-reviewed Markdown
 * marketing/seo-2026-12/content/posts/data-security-for-ai/en.md, which since 18 Dec 2026 holds the whole page text,
 * key points and links included; keep the two identical.
 * `keyPoints` (added 11 Dec 2026): main answers from this text that "In short" does not give.
 */
const content: AiPostContent = {
  lang: 'en',
  title: 'Data Security for AI: A GDPR, DPA and AI Act Checklist for EU Companies',
  intro: [
    [
      'Data security for AI means knowing what data enters each AI tool, having a GDPR lawful basis when that data is personal, and sending only what the task needs. It also means a written data processing agreement with every AI vendor that handles personal data for you, and vendor settings that keep your data out of model training, delete it on schedule and process it where you choose. This guide covers GDPR and AI as of December 2026, what that agreement must contain, EU data residency and international transfers, the EU AI Act timeline, what Lithuania has added and a practical checklist.',
    ],
  ],
  summary: {
    label: 'In short',
    items: [
      [
        'Personal data sent to an AI tool falls under the GDPR: have a lawful basis and send only what the task needs.',
      ],
      [
        'Likely high-risk uses, such as automated evaluation of people with significant effects, need a data protection impact assessment (DPIA) first.',
      ],
      [
        'An AI vendor that processes personal data for you needs a written contract with the terms of GDPR Article 28, and data that leaves the EEA needs a transfer tool, such as an adequacy decision or standard contractual clauses.',
      ],
      [
        'OpenAI, Anthropic, Google and Microsoft say data sent to their paid business APIs is not used for training by default; retention and EU options differ.',
      ],
      [
        'EU AI Act high-risk rules now start on 2 Dec 2027 for Annex III areas such as employment, and the AI literacy duty already applies.',
      ],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'gdpr-and-ai-the-rules-that-already-apply',
      text: 'GDPR and AI: the rules that already apply',
    },
    {
      type: 'p',
      content: [
        'The GDPR has no separate chapter for AI, so its general rules apply whenever an AI tool processes personal data, whether it is a chatbot, an agent or a data extraction pipeline. When a prompt, file or document contains personal data, three rules matter most:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Lawful basis:' },
          ' at least one of six (consent, contract, legal obligation, vital interests, public task or legitimate interests), under Article 6(1).',
        ],
        [
          { strong: 'Data minimisation:' },
          ' data must be "adequate, relevant and limited to what is necessary" (Article 5(1)(c)).',
        ],
        [
          { strong: 'DPIA:' },
          ' likely high-risk processing, "in particular using new technologies", needs an impact assessment beforehand (Article 35(1)).',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'For attacks on the AI system itself, such as prompt injection, see our guide to ',
        { link: 'AI security risks', href: '/blog/ai-security-risks' },
        '.',
      ],
    },
    {
      type: 'h2',
      id: 'lawful-basis-and-data-minimisation-in-everyday-ai-tasks',
      text: 'Lawful basis and data minimisation in everyday AI tasks',
    },
    {
      type: 'p',
      content: [
        'Record a lawful basis per purpose, because one assistant can serve very different purposes. If you rely on legitimate interests, the European Data Protection Board (EDPB) said in Opinion 28/2024 (December 2024) that this basis can work for AI models when a three-step test is met, so write the test down.',
      ],
    },
    {
      type: 'p',
      content: [
        'The same opinion matters if you fine-tune a model or pick one from a vendor. A model counts as anonymous only if it is "very unlikely" both that the people whose data was used to build it can be identified and that their data can be extracted through queries. And if a model was developed with unlawfully processed personal data, that could affect the lawfulness of deploying it, unless the model has been properly anonymised.',
      ],
    },
    { type: 'p', content: ['Minimisation in typical tasks:'] },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Summarising customer emails:' },
          ' replace names, email addresses and phone numbers with placeholders and keep the mapping in your own systems. This reduces what the vendor sees, but while you hold the mapping, keep treating the text as personal data.',
        ],
        [{ strong: 'Extracting invoice or contract data:' }, ' store only the fields you need.'],
        [
          { strong: 'Answering questions from company documents:' },
          " index only the folders the task needs, leave out HR and payroll files, and make answers respect each user's existing access rights.",
        ],
        [
          { strong: 'Sorting job applications:' },
          " treat it as high risk from day one. It falls in the employment area of the AI Act's Annex III and is likely to need a DPIA.",
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Prompt logs, chat transcripts, vector indexes and monitoring traces can hold the same personal data, so give them the same minimisation and deletion rules.',
      ],
    },
    {
      type: 'h3',
      id: 'using-ai-for-analytics-on-data-you-already-hold',
      text: 'Using AI for analytics on data you already hold',
    },
    {
      type: 'p',
      content: [
        'Feeding records you already hold, such as sales data or support tickets, into an AI analysis is often a new purpose. Unless you rely on the person\'s consent or on an EU or national law that specifically provides for it, ',
        { link: 'Article 6(4)', href: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02016R0679-20160504#art_6' },
        ' asks you to check that the new purpose is compatible with the original one. You must take into account, among other things, the link between the purposes, the context in which you collected the data, the nature of the data, the possible consequences for people and "the existence of appropriate safeguards, which may include encryption or pseudonymisation". If the new purpose is compatible, you must still tell people about it before the new processing starts (Articles 13(3) and 14(4)).',
      ],
    },
    {
      type: 'p',
      content: [
        'In practice, run the analysis on pseudonymised or aggregated data and keep the mapping or key in your own systems. Truly anonymous data falls outside the GDPR, but Recital 26 says to consider every means reasonably likely to be used to identify someone directly or indirectly, such as singling out, so removing names alone may not make data anonymous.',
      ],
    },
    { type: 'h3', id: 'a-simple-rule-per-data-class', text: 'A simple rule per data class' },
    {
      type: 'table',
      head: ['Data class', 'Examples', 'Rule of thumb'],
      rows: [
        ['Public or non-personal', 'Published texts, product descriptions', 'Any approved tool'],
        [
          'Internal, non-personal',
          'Process documents, code without secrets',
          'Business accounts with training off',
        ],
        [
          'Personal',
          'Customer emails, CVs',
          'Lawful basis recorded, identifiers stripped, vendor with data processing terms',
        ],
        [
          'Special category or confidential',
          'Health data, payroll, trade secrets',
          'Only tools approved after a risk review (a DPIA where required); prefer EU processing',
        ],
      ],
    },
    { type: 'h2', id: 'when-an-ai-tool-needs-a-dpia', text: 'When an AI tool needs a DPIA' },
    { type: 'p', content: ['Article 35(3) makes a DPIA mandatory in particular for:'] },
    {
      type: 'ul',
      items: [
        [
          'systematic and extensive automated evaluation of people, including profiling, that leads to decisions with legal or similarly significant effects;',
        ],
        ['large-scale processing of special category data, such as health data;'],
        ['large-scale systematic monitoring of publicly accessible areas.'],
      ],
    },
    {
      type: 'p',
      content: [
        'So an AI tool that ranks job applicants or reads medical records at scale should get a DPIA, while one that drafts routine supplier emails is unlikely to need one (record why). A useful DPIA covers what data goes in and why, whether all of it is needed, where it is processed and stored, who sees the results, what could go wrong for people and how you will reduce those risks.',
      ],
    },
    {
      type: 'h2',
      id: 'vendor-settings-training-retention-and-data-residency',
      text: 'Vendor settings: training, retention and data residency',
    },
    {
      type: 'p',
      content: [
        'Compare vendors on four points: training use, retention, region and human review. Our reading of their business API terms, checked again on 18 Dec 2026 (re-check before you rely on them, as they change often):',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'OpenAI API:' },
          ' not used for training unless you opt in (since 1 Mar 2023); abuse-monitoring logs kept for up to 30 days by default; zero data retention only after OpenAI approves it. Eligible organisations can create Europe (EEA and Switzerland) projects that store data and run inference in the region for supported models. The region is fixed when the project is created, and "system data" may still be stored and processed outside it.',
        ],
        [
          { strong: 'Anthropic API:' },
          ' never used for training without your express permission; inputs and outputs deleted within 30 days by default (flagged content kept for up to 2 years); zero data retention by agreement, though models Anthropic calls Covered Models require 30-day retention. Its own API offers only "global" or "us" inference. On Amazon Bedrock or Google-managed Claude on Google Cloud, the endpoint sets the region and the cloud provider is the data processor.',
        ],
        [
          { strong: 'Google Gemini API:' },
          ' on paid services, prompts and responses are not used to improve Google\'s products but are logged "for a limited period" for abuse detection. Free-tier data may be used to improve products and read by human reviewers, but for users in the EEA and Switzerland the paid-service data terms apply to all services, including Google AI Studio and the free quota.',
        ],
        [
          { strong: 'Foundry Models sold by Azure (Microsoft, including Azure OpenAI):' },
          ' prompts and outputs are not shared with OpenAI or used to train foundation models without your permission. "DataZone" deployments created in an EU member state keep processing within EU member states, and human abuse reviewers for EEA deployments are in the EEA, with documented exceptions. Check which deployment type you pick. Microsoft also says that modified abuse monitoring, which stops prompts and outputs being stored for human review, will not be offered for models first made available on or after 15 January 2027.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Vendor settings cover only what the vendor keeps. The copies in your own systems are your responsibility. These are the terms of the business APIs; for the chat tools your staff use, see our article ',
        { link: 'Choosing an AI tool for your company', href: '/blog/choosing-ai-tools-for-business' },
        '.',
      ],
    },
    {
      type: 'h2',
      id: 'data-processing-agreement-for-an-ai-tool-what-article-28-requires',
      text: 'Data processing agreement for an AI tool: what Article 28 requires',
    },
    {
      type: 'p',
      content: [
        'If an AI vendor processes personal data on your behalf, it is your processor, and ',
        { link: 'Article 28 of the GDPR', href: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02016R0679-20160504#art_28' },
        ' requires a contract that binds it. Vendors call it a ',
        { link: 'data processing agreement', href: '/ai-glossary#data-processing-agreement' },
        ' or addendum (DPA), sometimes a data protection agreement; Microsoft calls its version a data protection addendum. You may use only processors "providing sufficient guarantees to implement appropriate technical and organisational measures" (Article 28(1)), and the contract must be "in writing, including in electronic form" (Article 28(9)).',
      ],
    },
    {
      type: 'p',
      content: [
        'Article 28(3) says the contract sets out "the subject-matter and duration of the processing, the nature and purpose of the processing, the type of personal data and categories of data subjects and the obligations and rights of the controller". It must also require the vendor to:',
      ],
    },
    {
      type: 'ol',
      items: [
        [
          'process the data "only on documented instructions" from you, including on transfers outside the EEA, unless EU or national law requires otherwise;',
        ],
        [
          'make sure the people who process the data are bound to confidentiality;',
        ],
        [
          'take the security measures required by Article 32;',
        ],
        [
          'use other processors only with your prior written authorisation, and pass the same duties on to them (Article 28(2) and (4));',
        ],
        [
          'help you answer requests from people who exercise their rights;',
        ],
        [
          'help you meet your duties on security, breach notification, DPIAs and prior consultation (Articles 32 to 36);',
        ],
        [
          'at your choice, delete or return all the personal data when the service ends, and delete existing copies unless the law requires storage;',
        ],
        [
          'give you all the information needed to show compliance, and allow for and contribute to audits, including inspections.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'The European Commission has published standard contractual clauses that meet these requirements (Implementing Decision (EU) 2021/915). You can propose them if the vendor has no agreement of its own, but for transfers outside the European Economic Area they are not enough by themselves (see the next section).',
      ],
    },
    {
      type: 'h3',
      id: 'what-to-check-for-an-ai-tool',
      text: 'What to check for an AI tool',
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Model training:' },
          ' is your data used to train or improve the vendor\'s models? A vendor that uses your data for its own purposes is not acting on your instructions for that use. Article 28(10) says that a processor which infringes the GDPR by determining the purposes and means of processing "shall be considered to be a controller in respect of that processing". Make sure the agreement or the account settings rule training out, unless you have agreed to it after a separate assessment.',
        ],
        [
          { strong: 'Retention and logs:' },
          " how long are prompts, outputs, abuse-monitoring logs and flagged content kept? The vendors above show the range: OpenAI keeps API abuse-monitoring logs for up to 30 days, while content that Anthropic's systems flag can be kept for up to 2 years.",
        ],
        [
          { strong: 'Sub-processors:' },
          ' which model providers, cloud hosts and support teams does the vendor use, and in which countries? With a general authorisation, the vendor must tell you about intended changes, "thereby giving the controller the opportunity to object" (Article 28(2)).',
        ],
        [
          { strong: 'Location and transfers:' },
          ' where are data stored and processed, backups and support access included, and which transfer tool covers each country outside the EEA?',
        ],
        [
          { strong: 'Breach notice:' },
          ' the vendor must notify you "without undue delay after becoming aware of a personal data breach" (',
          { link: 'Article 33(2)', href: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02016R0679-20160504#art_33' },
          '). Check that the agreement says how, and within what time.',
        ],
        [
          { strong: 'Scope:' },
          ' does the agreement cover the exact product and plan your staff use? Consumer apps can have other terms.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        "Lithuania's National Cyber Security Centre (NKSC) also lists a data processing agreement and data storage in the EU among its minimum criteria for choosing an AI vendor.",
      ],
    },
    {
      type: 'h2',
      id: 'eu-data-residency-and-international-transfers',
      text: 'EU data residency and international transfers',
    },
    {
      type: 'p',
      content: [
        { link: 'Data residency', href: '/ai-glossary#data-residency' },
        ", meaning where a vendor stores and processes your data, matters but does not decide the question alone: the GDPR's transfer rules apply when personal data is sent to, or made accessible to, another organisation in a country outside the EEA. The GDPR does not require processing inside the EU, but under ",
        { link: 'Article 44', href: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02016R0679-20160504#art_44' },
        ' a transfer of personal data to a country outside the EEA (the GDPR calls it a third country) may take place "only if" the conditions of Chapter V "are complied with by the controller and processor", onward transfers included. Each transfer needs a basis under Chapter V; the main ones are:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'An adequacy decision' },
          ' (',
          { link: 'Article 45', href: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02016R0679-20160504#art_45' },
          '): the Commission has decided that the country "ensures an adequate level of protection", and such a transfer "shall not require any specific authorisation". For the United States, the decision on the EU-US Data Privacy Framework (Implementing Decision (EU) 2023/1795) covers only organisations on the Data Privacy Framework List kept by the US Department of Commerce, so check that your vendor is listed. The EU General Court dismissed an action to annul the decision on 3 September 2025 (Case T-553/23); an appeal is pending before the Court of Justice (Case C-703/25 P), with no judgment as of 18 December 2026.',
        ],
        [
          { strong: 'Standard contractual clauses' },
          ' (',
          { link: 'Article 46(2)(c)', href: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02016R0679-20160504#art_46' },
          '): the Commission\'s clauses for transfers (Implementing Decision (EU) 2021/914). Under their Clause 14, you and the vendor warrant that you have "no reason to believe" that the destination country\'s laws and practices prevent the vendor from meeting the clauses, and you must document that assessment and make it available to the supervisory authority on request.',
        ],
        [
          { strong: 'A derogation' },
          ' (',
          { link: 'Article 49', href: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02016R0679-20160504#art_49' },
          ") only when there is no adequacy decision or other safeguard, such as standard contractual clauses or binding corporate rules, and only in specific situations, such as a person's explicit consent after being told the possible risks.",
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'An EU region reduces transfers but does not settle the question on its own:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Carve-outs.' },
          ' OpenAI says its data residency "does not apply to system data, which may be stored and processed outside the selected region", and Datadog says AI Guard "processes all evaluations in the US, regardless of your Datadog site". Read the documentation of each feature you use.',
        ],
        [
          { strong: 'Remote access.' },
          ' The EDPB treats remote access from a country outside the EEA as a transfer when its criteria are met, "even if it takes place only by means of displaying personal data on a screen, for example in support situations" (Guidelines 05/2021).',
        ],
        [
          { strong: 'Foreign law.' },
          ' An EU-based vendor can be subject to the law of a country outside the EEA. The EDPB says a processor\'s reliability "may be in doubt if the processor is subject to third country legislation which may prevent it from fulfilling its obligations as a processor", and reliability is part of the sufficient guarantees Article 28(1) requires.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'For each AI tool, record where data is stored and processed, support access and sub-processors included, which transfer tool covers each country outside the EEA, and where its documentation is kept.',
      ],
    },
    {
      type: 'h2',
      id: 'the-eu-ai-act-timeline-as-of-december-2026',
      text: 'The EU AI Act timeline as of December 2026',
    },
    {
      type: 'p',
      content: [
        { link: 'The AI Act', href: '/ai-glossary#eu-ai-act' },
        ' entered into force on 1 Aug 2024. Regulation (EU) 2026/1744 (the Digital Omnibus on AI), in force since 27 Jul 2026, moved several dates and added new bans:',
      ],
    },
    {
      type: 'table',
      head: ['Date', 'What applies'],
      rows: [
        ['2 Feb 2025', 'Bans on prohibited practices; AI literacy duty'],
        ['2 Aug 2025', 'Rules for general-purpose AI models'],
        ['2 Aug 2026', 'Most other rules, including Article 50 transparency'],
        [
          '2 Dec 2026',
          'New bans on AI that generates non-consensual intimate images, video or audio of identifiable people or child sexual abuse material; deadline for generative AI systems already on the market before 2 Aug 2026 to mark AI-generated content in a machine-readable way (Article 50(2))',
        ],
        [
          '2 Dec 2027',
          'High-risk rules for Annex III uses, in areas such as employment, education, biometrics and critical infrastructure',
        ],
        ['2 Aug 2028', 'High-risk rules for AI built into Annex I products'],
      ],
    },
    {
      type: 'p',
      content: [
        'A company that uses AI systems at work is usually a ',
        { link: 'deployer', href: '/ai-glossary#provider-and-deployer' },
        ' under the AI Act, so the AI literacy duty already applies. As reworded in July 2026, providers and deployers must "take measures to support the development of AI literacy of their staff", without having to guarantee any specific level. Start with a ',
        { link: 'short staff session', href: '/services/ai-training' },
        ' on which data may go into which tool. If you use AI in employment or another Annex III area, prepare before December 2027. What the AI Act means for a company and what to do now is in our article ',
        { link: 'EU AI Act for companies: what you actually need to do', href: '/blog/ai-act-for-companies' },
        '.',
      ],
    },
    {
      type: 'p',
      content: [
        'Plan around the GDPR as it stands: the separate Digital Omnibus proposal to amend it had not been adopted as of 18 Dec 2026. The Council agreed its negotiating mandate on 21 Oct 2026; in Parliament, the proposal was still awaiting a committee vote.',
      ],
    },
    { type: 'h2', id: 'what-lithuania-has-added', text: 'What Lithuania has added' },
    {
      type: 'p',
      content: [
        "The Seimas adopted the Law on the Implementation of the EU Artificial Intelligence Act (No. XV-1250) on 5 Nov 2026, and it has been in force since 1 Dec 2026. In Lithuania's set-up, the Communications Regulatory Authority (RRT) is the contact point and coordinates market surveillance, and the Innovation Agency is the notifying authority. The State Labour Inspectorate (VDI) is the market surveillance authority for high-risk AI in employment. The State Data Protection Inspectorate (VDAI) has the same role in some other Annex III areas, such as biometrics, and is also an advisory body.",
      ],
    },
    {
      type: 'p',
      content: [
        'The National Cyber Security Centre (NKSC) published practical recommendations on the safe use of AI in organisations in November 2025. In Lithuanian policies, write BDAR (GDPR), poveikio duomenų apsaugai vertinimas (DPIA) and DI aktas (AI Act).',
      ],
    },
    {
      type: 'h2',
      id: 'data-security-for-ai-a-practical-checklist',
      text: 'Data security for AI: a practical checklist',
    },
    {
      type: 'ol',
      items: [
        [{ strong: 'List every AI tool in use' }, ', including free accounts staff opened themselves.'],
        [{ strong: 'Map each use:' }, ' data in, vendor, region, what is stored and for how long.'],
        [
          { strong: 'Classify the data' },
          ' (non-personal, personal, special category, confidential) and set a rule per class, such as which tools may receive it.',
        ],
        [
          { strong: 'Record a lawful basis' },
          ' per purpose, with the three-step test written down for legitimate interests.',
        ],
        [{ strong: 'Minimise:' }, ' strip identifiers and send only the fields needed.'],
        [{ strong: 'Decide on a DPIA' }, ' for each use and finish any required one before go-live.'],
        [{ strong: 'Use business accounts or APIs' }, ' with training off and a written data processing agreement that covers Article 28(3).'],
        [{ strong: 'Set retention' }, ' for vendor data and for your own logs, transcripts and indexes.'],
        [{ strong: 'Pick the region at setup' }, ', as some vendors fix it per project, and record the transfer tool for each country outside the EEA.'],
        [
          { strong: 'Limit access' },
          ' with single sign-on, roles and separate API keys per project, and make document search respect existing permissions.',
        ],
        [
          { strong: 'Keep a human in charge' },
          ' of decisions about people, log AI actions and redact personal data from traces (see ',
          {
            link: 'monitoring AI systems with Datadog and similar tools',
            href: '/blog/datadog-ai-security-monitoring',
          },
          ').',
        ],
        [
          { strong: 'Cover the AI Act basics' },
          ' (AI literacy, Article 50 transparency, Annex III flags) and review each use when vendor terms change.',
        ],
      ],
    },
    { type: 'h2', id: 'how-we-can-help', text: 'How we can help' },
    {
      type: 'p',
      content: [
        'We build custom AI solutions for companies in Lithuania and the EU: AI agents and automation, business process automation, document checking and data extraction, AI adoption and strategy, and AI products. We also provide software engineering services such as code audits, fractional CTO support and development. We plan data protection into each design from the start and work alongside your lawyer or data protection officer, who owns the legal assessment. See our ',
        { link: 'AI adoption and strategy services', href: '/services/ai-strategy' },
        ' or ',
        { link: 'contact us', href: '/contact' },
        '.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Key points',
    items: [
      'Start data security for AI with a list of every AI tool in use, including free accounts staff opened themselves.',
      'An AI tool that ranks job applicants should get a data protection impact assessment; one that drafts routine supplier emails is unlikely to need one.',
      'AI prompt logs, chat transcripts, vector indexes and monitoring traces can contain personal data, so apply the same minimisation and deletion rules to them.',
      'An EU region does not rule out transfers: under EDPB guidance, remote access from outside the EEA, even just for support, can be a transfer.',
      "Lithuania's law implementing the EU AI Act has been in force since 1 December 2026; the Communications Regulatory Authority (RRT) coordinates market surveillance.",
    ],
  },
  faq: {
    heading: 'FAQ',
    items: [
      {
        question: 'Do AI vendors train their models on our data?',
        answer: 'As of December 2026, OpenAI, Anthropic and Microsoft say data sent through their business APIs is not used for training without your opt-in or permission, and Google says paid Gemini API data is not used to improve its products. Consumer apps can have different terms, so give staff business accounts.',
      },
      {
        question: 'Can we keep AI processing inside the EU?',
        answer: "With some vendors, yes. OpenAI offers Europe (EEA and Switzerland) projects for eligible organisations, and Microsoft's DataZone deployments created in an EU member state keep processing within EU member states. Anthropic's own API offered only global or US inference as of 18 Dec 2026. Check each vendor's carve-outs and support access too.",
      },
      {
        question: 'Do we need a DPIA for every AI tool?',
        answer: 'No. The GDPR requires one before processing that is likely to be high risk, in particular automated evaluation of people with legal or similarly significant effects, large-scale processing of special category data and large-scale monitoring of publicly accessible areas. For lower-risk uses, record why you decided none was needed.',
      },
      {
        question: 'When do the EU AI Act high-risk rules start?',
        answer: 'After the July 2026 amendment, Regulation (EU) 2026/1744, they start on 2 Dec 2027 for Annex III uses in areas such as employment, and on 2 Aug 2028 for AI built into Annex I products. The bans, the AI literacy duty, the rules for general-purpose AI models and the Article 50 transparency rules already apply.',
      },
      {
        question: 'What should a data processing agreement with an AI vendor cover?',
        answer: "Article 28(3) of the GDPR sets the list: the subject matter, duration, nature and purpose of the processing and the types of data and people; processing only on your documented instructions; confidentiality; the security measures of Article 32; the rules for using other processors; help with people's requests, breaches and DPIAs; deletion or return of the data at the end; and the information and audits that show compliance. Ask separately whether your data trains the vendor's models.",
      },
      {
        question: 'Is an EU data region enough for the GDPR?',
        answer: "Not on its own. Check the vendor's carve-outs, such as system data kept outside the region, and remote support access from outside the EEA, which can be a transfer under EDPB guidance. Each transfer outside the EEA needs a tool such as an adequacy decision, for example the EU-US Data Privacy Framework for listed US companies, or standard contractual clauses.",
      },
    ],
  },
  sources: {
    heading: 'Sources',
    items: [
      {
        title: 'Regulation (EU) 2016/679 (General Data Protection Regulation), Articles 5, 6, 13, 14, 28, 32, 33, 35, 44 to 46 and 49 and Recital 26, Official Journal of the European Union, 4 May 2016',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      },
      {
        title: 'Commission Implementing Decision (EU) 2021/915 on standard contractual clauses between controllers and processors, Official Journal of the European Union, 7 June 2021',
        url: 'https://eur-lex.europa.eu/eli/dec_impl/2021/915/oj',
      },
      {
        title: 'Commission Implementing Decision (EU) 2021/914 on standard contractual clauses for the transfer of personal data to third countries, Clause 14, Official Journal of the European Union, 7 June 2021',
        url: 'https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj',
      },
      {
        title: 'Commission Implementing Decision (EU) 2023/1795 on the adequate level of protection of personal data under the EU-US Data Privacy Framework, Article 1, Official Journal of the European Union, 20 September 2023',
        url: 'https://eur-lex.europa.eu/eli/dec_impl/2023/1795/oj',
      },
      {
        title: 'Judgment of the General Court of 3 September 2025, Latombe v Commission, Case T-553/23, EUR-Lex',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62023TJ0553',
      },
      {
        title: 'Appeal brought on 31 October 2025 by Philippe Latombe, Case C-703/25 P, Official Journal of the European Union, 22 December 2025',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62025CN0703',
      },
      {
        title: 'Guidelines 05/2021 on the interplay between the application of Article 3 and the provisions on international transfers as per Chapter V of the GDPR, version 2.0, European Data Protection Board, 14 February 2023',
        url: 'https://www.edpb.europa.eu/documents/guideline/guidelines-052021-on-the-interplay-between-the-application-of-article-3-and-the_en',
      },
      {
        title: 'EDPB opinion on AI models: GDPR principles support responsible AI (Opinion 28/2024), European Data Protection Board, 18 December 2024',
        url: 'https://www.edpb.europa.eu/news/news/2024/edpb-opinion-ai-models-gdpr-principles-support-responsible-ai_en',
      },
      {
        title: 'Your data, OpenAI API documentation, accessed 18 December 2026',
        url: 'https://developers.openai.com/api/docs/guides/your-data',
      },
      {
        title: 'Data residency, OpenAI API documentation, accessed 18 December 2026',
        url: 'https://developers.openai.com/api/docs/guides/data-residency',
      },
      {
        title: 'API and data retention, Claude Platform documentation (Anthropic), accessed 18 December 2026',
        url: 'https://platform.claude.com/docs/en/manage-claude/api-and-data-retention',
      },
      {
        title: 'Data residency, Claude Platform documentation (Anthropic), accessed 18 December 2026',
        url: 'https://platform.claude.com/docs/en/manage-claude/data-residency',
      },
      {
        title: "How long do you store my organization's data?, Anthropic Privacy Center, 1 July 2026",
        url: 'https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data',
      },
      {
        title: 'Gemini API Additional Terms of Service, Google, effective 23 March 2026',
        url: 'https://aistudio.google.com/docs/terms',
      },
      {
        title: 'Data, privacy, and security for Foundry Models sold by Azure in Microsoft Foundry, Microsoft Learn, updated 15 December 2026, accessed 18 December 2026',
        url: 'https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy',
      },
      {
        title: 'AI Guard, Datadog documentation, accessed 18 December 2026',
        url: 'https://docs.datadoghq.com/security/ai_guard/',
      },
      {
        title: 'AI Act, European Commission, updated 27 November 2026',
        url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
      },
      {
        title: 'Regulation (EU) 2026/1744 of 8 July 2026 (Digital Omnibus on AI), Articles 4, 111 and 113 of the AI Act as amended, Official Journal of the European Union, 24 July 2026',
        url: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj',
      },
      {
        title: 'The Digital Omnibus Regulation Proposal, European Parliament Legislative Train, updated 20 November 2026',
        url: 'https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package',
      },
      {
        title: 'Procedure 2025/0360(COD), Digital Omnibus, Legislative Observatory, European Parliament, accessed 18 December 2026',
        url: 'https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025%2F0360%28COD%29',
      },
      {
        title: 'Lietuvos Respublikos įstatymas dėl Europos Sąjungos Dirbtinio intelekto akto įgyvendinimo (No. XV-1250), Register of Legal Acts (e-TAR), No. 2026-18063, 16 November 2026',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/e2429c72e1c111f1ab45d33e859b1b3f',
      },
      {
        title: 'Seimas patvirtino saugesnę ir aiškesnę aplinką DI sprendimams, LRT (BNS), 5 November 2026',
        url: 'https://www.lrt.lt/naujienos/mokslas-ir-it/11/3105200/seimas-patvirtino-saugesne-ir-aiskesne-aplinka-di-sprendimams',
      },
      {
        title: 'Nacionalinės kompetentingos institucijos, Ministry of the Economy and Innovation of Lithuania, updated 26 November 2026',
        url: 'https://eimin.lrv.lt/lt/veiklos-sritys/skaitmenine-politika/dirbtinis-intelektas/di-akto-igyvendinimas/nacionalines-kompetentingos-institucijos/',
      },
      {
        title: 'Rekomendacijos saugiam dirbtinio intelekto (DI) sprendimų naudojimui organizacijoje, National Cyber Security Centre (NKSC), November 2025',
        url: 'https://www.nksc.lt/doc/biuleteniai/R7-leidinys.pdf',
      },
    ],
  },
};

export default content;

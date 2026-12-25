import type { AiPostContent } from '../../types';

/**
 * English text of /blog/ai-act-for-companies, converted word for word on 22 Dec 2026 from
 * the approved Markdown marketing/seo-2026-12/content/posts/ai-act-for-companies/en.md (checked against its sources
 * and reviewed for law, Lithuanian and editing). Change the Markdown first, then this file.
 */
const content: AiPostContent = {
  lang: 'en',
  title: 'EU AI Act for Companies: What You Actually Need to Do',
  intro: [
    [
      'The ',
      { link: 'EU AI Act', href: 'https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27' },
      " (Regulation (EU) 2024/1689) is an EU regulation that applies directly in every member state and sets rules for AI systems according to the risk they pose. If your staff use ChatGPT, Copilot or another ready-made AI tool, your company is usually a deployer of an AI system under the AI Act. Today you must do three things: take measures to build your staff's AI literacy, stay away from prohibited AI practices, and meet the transparency duties where they apply. A website chatbot that talks to customers is one such case; publishing realistic AI images, audio or video that could pass as real is another. The stricter high-risk rules, which cover uses such as screening job applicants, apply from 2 December 2027. In Lithuania, a national law in force since 1 December 2026 names the authorities that supervise the AI Act.",
    ],
    [
      'Below you will find a short decision flow, a checklist, what to document and what most companies do not need to do. This is a practical overview, not legal advice. The law is stated as of 22 December 2026.',
    ],
  ],
  summary: {
    label: 'In short',
    items: [
      [
        "A company that uses AI at work is usually a deployer. If it builds an AI system, or has one built and puts it into use under its own name, it is also that system's provider.",
      ],
      [
        'The duty to take AI literacy measures has applied since 2 February 2025. No certificate and no specific level of knowledge is required.',
      ],
      [
        'The transparency duties in Article 50 apply from 2 August 2026, and in Lithuania the Communications Regulatory Authority (RRT) supervises them.',
      ],
      [
        'The high-risk rules for the areas in Annex III, such as hiring or assessing the creditworthiness of individuals, apply from 2 December 2027.',
      ],
      [
        'Most companies do not need to register in the EU database, appoint an AI officer or carry out a fundamental rights impact assessment.',
      ],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'a-decision-flow-six-questions-for-each-ai-tool',
      text: 'A decision flow: six questions for each AI tool',
    },
    {
      type: 'p',
      content: ['Ask these questions about each AI tool or use case. A table with one row per tool is enough.'],
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Is it an AI system?' },
          ' The AI Act covers machine-based systems that infer from their input how to generate outputs such as predictions, content, recommendations or decisions (Article 3(1)). ChatGPT, Copilot and other chat assistants are AI systems. Simple rule-based automatic replies, such as a traditional out-of-office email, are not AI systems according to the ',
          {
            link: "European Commission's Article 50 guidelines",
            href: 'https://eur-lex.europa.eu/eli/C/2026/6005/oj',
          },
          '. ',
          { em: 'If it is not an AI system, the AI Act does not apply.' },
        ],
        [
          { strong: 'What is your role?' },
          ' If another company built the tool and you use it at work, you are a deployer. If you built the system, or had it built and put it into use under your own name, you are its provider, and often its deployer too. ',
          { em: 'The section "Provider or deployer: your role" explains when your role changes.' },
        ],
        [
          { strong: 'Is it a prohibited practice?' },
          ' For example, using AI to read how employees or job candidates feel from their face, voice or other biometric data, such as emotion analysis in video job interviews. ',
          { em: 'If so, stop: the bans have applied since 2 February 2025.' },
        ],
        [
          { strong: 'Does the use fall within an Annex III area?' },
          ' For example, screening job applicants, monitoring and evaluating staff performance, allocating tasks based on personality traits, assessing the creditworthiness of individuals, or pricing life and health insurance. ',
          {
            em: 'If so, the high-risk rules usually apply from 2 December 2027 (the high-risk section describes the exception).',
          },
        ],
        [
          {
            strong: 'Does an AI system you offer talk directly to customers or other people (for example a chatbot or voice agent on your website), or do you use AI to make realistic images, audio or video that could pass as real, or text you publish to inform the public on matters of public interest?',
          },
          ' ',
          {
            em: "If so, the transparency duties in Article 50 apply (from 2 August 2026). Using ChatGPT or Copilot inside the company does not by itself create these duties: telling users they are dealing with AI is the tool provider's duty. According to the Commission, ordinary advertising and product descriptions are not public-interest texts unless they make claims about matters such as health, consumer safety or sustainability.",
          },
        ],
        [
          { strong: 'Do the people who use the tool know its limits and your rules?' },
          ' ',
          { em: 'The AI literacy duty applies in every case (from 2 February 2025).' },
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'If you answered no to questions 3, 4 and 5, the AI literacy duty is what remains. The GDPR still applies to personal data, as before.',
      ],
    },
    { type: 'p', content: ['Three common cases would look like this in such a table:'] },
    {
      type: 'table',
      head: ['AI tool and purpose', 'Role', 'What applies'],
      rows: [
        [
          'ChatGPT for writing and translating advertising text',
          'Deployer',
          'AI literacy: staff know the specific risks, such as hallucination',
        ],
        [
          'A website chatbot that developers built for you and that runs under your name',
          'Most likely provider and deployer',
          'Transparency: tell people they are dealing with AI unless that is obvious (Article 50(1)), and mark the generated text in a machine-readable format (Article 50(2)); AI literacy',
        ],
        [
          'A CV screening tool bought from a vendor',
          'Deployer',
          'High risk (Annex III, point 4): from 2 December 2027 the deployer duties in Article 26, such as human oversight and keeping logs; AI literacy',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        "The European Commission's ",
        {
          link: 'AI Act Compliance Checker',
          href: 'https://ai-act-service-desk.ec.europa.eu/en/eu-ai-act-compliance-checker',
        },
        ' can also help. It is still in beta, and the Commission stresses that its results are for information only and are not legal advice.',
      ],
    },
    { type: 'h2', id: 'checklist-what-to-do-now', text: 'Checklist: what to do now' },
    {
      type: 'ol',
      items: [
        [
          { strong: 'List your AI tools and use cases,' },
          ' including free accounts, browser extensions and AI features inside the software you already use. Our ',
          {
            link: 'AI use policy article',
            href: '/blog/ai-use-policy#the-list-of-approved-ai-tools-how-to-build-and-update-it',
          },
          ' shows how to build this list.',
        ],
        [
          { strong: 'Add to each tool' },
          ' your role (provider or deployer), the risk tier and whether transparency duties apply.',
        ],
        [
          { strong: 'Drop any prohibited practice,' },
          ' for example using AI to read how employees or job candidates feel from their face or voice.',
        ],
        [
          { strong: 'Mark the Annex III cases' },
          " and prepare before 2 December 2027: the provider's instructions for use, the people responsible for oversight, log retention and informing staff.",
        ],
        [
          { strong: 'Put transparency in place:' },
          " a chatbot must tell people it is AI unless that is obvious; if you provide your own system that generates text, images, audio or video, make sure its outputs are marked in a machine-readable format (the model provider's marking can count if it meets Article 50(2)); and deepfakes must be labelled.",
        ],
        [{ strong: 'Set up AI literacy measures' }, ' for each role and record them.'],
        [
          { strong: 'Check how you handle personal data.' },
          ' The AI Act does not affect the GDPR (Article 2(7)). Our article on ',
          { link: 'data security for AI', href: '/blog/data-security-for-ai' },
          ' lists what to check.',
        ],
        [
          { strong: 'If AI monitors, assesses or assigns the work of employees in Lithuania,' },
          ' also take into account the new ',
          {
            link: 'Article 27(4) of the Labour Code',
            href: 'https://www.e-tar.lt/portal/lt/legalAct/3214cc32f53d11f1931cb92cd695db49',
          },
          ' (in Lithuanian), in force from 1 January 2027. Our ',
          {
            link: 'AI use policy article',
            href: '/blog/ai-use-policy#if-ai-monitors-assesses-or-assigns-the-work-of-employees',
          },
          ' explains what it means.',
        ],
        [
          { strong: 'Name a person who will keep the list up to date,' },
          ' and set a review date. This is our recommendation, not an AI Act requirement.',
        ],
      ],
    },
    { type: 'h2', id: 'what-to-document', text: 'What to document' },
    {
      type: 'table',
      head: ['What to record', 'Does the AI Act require it?', 'From when'],
      rows: [
        [
          'A list of AI tools: purpose, role, risk tier, transparency duties, owner',
          'No. It is our recommendation, and it makes it easier to show what you do',
          'Now',
        ],
        [
          'AI literacy measures: date, participants, topics',
          'The duty to take measures exists, but no format is set. The Commission says no certificate is needed and you can keep an internal record',
          'The duty has applied since 2 February 2025',
        ],
        [
          'Where and how people are told about AI',
          'The duty to inform exists (Article 50); documenting it is our recommendation',
          'The duty has applied since 2 August 2026',
        ],
        [
          'Logs of a high-risk system',
          'Yes, for the deployer, for at least 6 months where the logs are under its control (Article 26(6))',
          'From 2 December 2027',
        ],
        [
          'Informing workers and their representatives before using high-risk AI at the workplace',
          'Yes (Article 26(7))',
          'From 2 December 2027',
        ],
        [
          'Fundamental rights impact assessment',
          'Only for the deployers listed in Article 27',
          'From 2 December 2027',
        ],
        [
          "A provider's assessment that its Annex III system is not high-risk",
          'Yes, for the provider, who also registers itself and the system in the EU database (Articles 6(4) and 49(2))',
          'When the Annex III rules apply, that is from 2 December 2027',
        ],
      ],
    },
    { type: 'h2', id: 'what-most-companies-do-not-need-to-do', text: 'What most companies do not need to do' },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Register in the EU database.' },
          ' Deployers register only if they are public authorities, EU institutions or persons acting on their behalf and use high-risk systems listed in Annex III (Article 49(3)).',
        ],
        [
          { strong: 'Get an AI literacy certificate or test staff knowledge.' },
          ' Article 4 does not require any specific level, and the Commission says neither a certificate nor measuring knowledge is required.',
        ],
        [
          { strong: 'Appoint an AI officer or set up an AI committee.' },
          ' According to the Commission, no specific governance structure is mandated for the Article 4 duty.',
        ],
        [
          { strong: 'Carry out a fundamental rights impact assessment,' },
          ' unless you are a body governed by public law or a private entity providing public services, or you use high-risk AI for credit scoring or for pricing life and health insurance (Article 27(1)).',
        ],
        [
          {
            strong: 'Run a conformity assessment, draw up an EU declaration of conformity or affix the CE marking,',
          },
          ' unless you are the provider of a high-risk AI system. These are provider duties (Article 16).',
        ],
        [
          { strong: 'Label every text written with AI help.' },
          " The deployer's duty covers text published to inform the public on matters of public interest, and it does not apply where the text has undergone human review or editorial control and someone holds editorial responsibility (Article 50(4)). A quick spell-check does not count: the Commission expects a review of the substance, including fact-checking.",
        ],
        [
          { strong: 'Take on the duties of a general-purpose AI model provider' },
          ' when you only use a model or connect it to your own system. Those duties fall on the providers of the models (Chapter V). The Article 50 duties for your own system still apply.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'what-changed-in-2026-new-dates-and-a-lithuanian-law',
      text: 'What changed in 2026: new dates and a Lithuanian law',
    },
    {
      type: 'p',
      content: [
        { link: 'Regulation (EU) 2026/1744', href: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng' },
        ', known as the Digital Omnibus on AI, was adopted on 8 July 2026 and amends the AI Act. It was published in the Official Journal of the EU on 24 July 2026 and entered into force on 27 July 2026. Four changes matter most to a company:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'The high-risk rules were postponed.' },
          ' They apply from 2 December 2027 to the areas listed in Annex III and from 2 August 2028 to AI systems related to the products listed in Annex I (Article 113).',
        ],
        [
          { strong: 'The AI literacy duty stays, in new wording.' },
          ' Providers and deployers must take measures to support the AI literacy of their staff, but they do not have to guarantee any specific level for any individual (Article 4).',
        ],
        [
          { strong: 'Two new bans.' },
          " From 2 December 2026, AI systems that create realistic intimate images or recordings of a person without that person's explicit consent are prohibited, as are systems that create child sexual abuse material (Article 5(1), points (ba) and (bb)).",
        ],
        [
          { strong: 'A grace period for marking content.' },
          ' Providers of generative AI systems placed on the market before 2 August 2026 had until 2 December 2026 to meet the machine-readable marking duty in Article 50(2) (Article 111(4)).',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'In Lithuania, the Seimas adopted the ',
        {
          link: 'Law on the Implementation of the EU Artificial Intelligence Act',
          href: 'https://www.e-tar.lt/portal/lt/legalAct/e2429c72e1c111f1ab45d33e859b1b3f',
        },
        ' (No XV-1250; text in Lithuanian) on 5 November 2026, and it entered into force on 1 December 2026. It names the authorities that supervise the AI Act and sets out how complaints are handled, how investigations run and how sanctions are imposed.',
      ],
    },
    {
      type: 'table',
      head: ['From', 'What starts to apply', 'Who it matters to'],
      rows: [
        [
          '2 February 2025',
          'Prohibited AI practices (Article 5) and the AI literacy duty (Article 4)',
          'Every company that builds or uses AI',
        ],
        [
          '2 August 2025',
          'Rules for general-purpose AI models (Chapter V)',
          'Model providers, such as the developers of large language models',
        ],
        [
          '2 August 2026',
          'Transparency duties (Article 50) and most other provisions',
          'Providers of chatbots and generative AI; deployers who publish deepfakes',
        ],
        ['1 December 2026', 'Lithuanian law implementing the AI Act', 'Every operator in Lithuania'],
        [
          '2 December 2026',
          'New bans: intimate images without consent and child sexual abuse material',
          'Everyone',
        ],
        [
          '2 December 2027',
          'High-risk rules for the areas in Annex III',
          'For example, companies using AI for hiring, staff evaluation or credit scoring',
        ],
        [
          '2 August 2028',
          'High-risk rules for products in Annex I',
          'Manufacturers of products such as medical devices or lifts',
        ],
      ],
    },
    { type: 'h2', id: 'provider-or-deployer-your-role', text: 'Provider or deployer: your role' },
    {
      type: 'p',
      content: [
        'The AI Act assigns duties by role. A ',
        { strong: 'provider' },
        ' develops an AI system, or has one developed, and places it on the market or puts it into service under its own name or trademark, whether for payment or free of charge (Article 3(3)). Putting into service includes supplying a system for your own use (Article 3(11)). A ',
        { strong: 'deployer' },
        ' uses an AI system under its authority, except for purely personal, non-professional use (Article 3(4)). Our ',
        { link: 'AI glossary', href: '/ai-glossary#provider-and-deployer' },
        ' explains both terms briefly.',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Your staff use ChatGPT, Copilot or a translation tool.' },
          " Your company is the deployer. The European Commission's guidelines explain that employees acting under the company's instructions and control are not separate deployers.",
        ],
        [
          { strong: 'Developers built a chatbot for your website, and it runs under your name.' },
          " By definition you are most likely its provider, because you had the system built and put it into service under your own name. The Commission's guidelines also give, as an example of a provider, an organisation that built a chatbot in-house and uses it under its own name. You are its deployer as well.",
        ],
        [
          { strong: 'You connect a language model to your own software through an API.' },
          ' You are the provider of your own AI system, which the AI Act calls a downstream provider (Article 3(68)). The duties for general-purpose AI models (Chapter V) fall on the providers of those models, but the Article 50 duties for your system are yours. If it talks to people, it must tell them they are dealing with AI, and if it generates content, its outputs must as a rule be marked in a machine-readable format (see the transparency duties below).',
        ],
        [
          {
            strong: 'You commission an advertisement from an agency and do not decide whether or how it uses AI.',
          },
          " The Commission's guidelines say such a company is not a deployer.",
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Your role can change. From 2 December 2027 (2 August 2028 for products in Annex I), a deployer counts as the provider of a high-risk AI system in three cases (Article 25(1)). First, if it puts its name or trademark on a high-risk system already on the market. Second, if it makes a substantial modification to such a system. Third, if it changes the intended purpose of an AI system, including a general-purpose AI system, so that it becomes high-risk. So if you are thinking of using a general-purpose chat assistant to screen job applicants, discuss this with your lawyer first.',
      ],
    },
    {
      type: 'h2',
      id: 'which-risk-tier-your-ai-use-falls-into',
      text: 'Which risk tier your AI use falls into',
    },
    {
      type: 'p',
      content: [
        'The ',
        {
          link: 'European Commission',
          href: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
        },
        ' describes the AI Act in four risk levels: unacceptable risk (prohibited practices), high risk, transparency risk, and minimal or no risk.',
      ],
    },
    { type: 'h3', id: 'prohibited-ai-practices-article-5', text: 'Prohibited AI practices (Article 5)' },
    {
      type: 'p',
      content: ['The bans have applied since 2 February 2025. These are the ones most relevant to most companies:'],
    },
    {
      type: 'ul',
      items: [
        [
          'using AI to infer the emotions of a person in the workplace or in education from biometric data such as face or voice, except for medical or safety reasons; the ',
          {
            link: "Commission's guidelines on prohibited AI practices",
            href: 'https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-prohibited-artificial-intelligence-ai-practices-defined-ai-act',
          },
          ' say this also covers job candidates during selection and hiring, while inferring emotions from written text is not covered;',
        ],
        [
          'AI that manipulates or deceives people, or exploits their vulnerability due to age, disability or a specific social or economic situation, where this causes or is reasonably likely to cause significant harm;',
        ],
        [
          'social scoring that leads to unfavourable treatment of people in unrelated contexts, or treatment that is unjustified or disproportionate;',
        ],
        [
          'biometric categorisation to deduce or infer race, political opinions, trade union membership, religious or philosophical beliefs, sex life or sexual orientation;',
        ],
        [
          'untargeted scraping of facial images from the internet or CCTV footage to create or expand facial recognition databases.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        "Since 2 December 2026, two more bans apply: AI systems that create realistic intimate images or recordings of a person without that person's explicit consent, and systems that create child sexual abuse material (Article 5(1), points (ba) and (bb)).",
      ],
    },
    {
      type: 'h3',
      id: 'high-risk-ai-systems-article-6-annexes-i-and-iii',
      text: 'High-risk AI systems (Article 6, Annexes I and III)',
    },
    {
      type: 'p',
      content: [
        'High-risk AI comes in two kinds. The first is AI that is a safety component of a product listed in Annex I, such as a medical device, or is itself such a product, where the product must undergo a third-party conformity assessment. The second is AI used in the areas listed in Annex III. The Annex III cases most relevant to most companies are:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: "Employment and workers' management (point 4):" },
          ' AI for recruitment or selection, in particular to place targeted job ads, analyse and filter applications and evaluate candidates; and AI used to make decisions on terms of work, promotion or termination, to allocate tasks based on individual behaviour or personal traits, or to monitor and evaluate the performance and behaviour of workers.',
        ],
        [
          { strong: 'Creditworthiness (point 5(b)):' },
          ' AI to evaluate the creditworthiness of individuals or set their credit score, except for detecting financial fraud.',
        ],
        [
          { strong: 'Life and health insurance (point 5(c)):' },
          ' AI for risk assessment and pricing for individuals.',
        ],
        [
          { strong: 'Biometrics (point 1):' },
          ' remote biometric identification, biometric categorisation by sensitive attributes, and emotion recognition. Biometric verification that only confirms a person is who they claim to be is not included.',
        ],
        [
          { strong: 'Other areas:' },
          ' critical infrastructure, education and vocational training, essential public services and benefits, law enforcement, migration, and the administration of justice and democratic processes.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Not every system in an Annex III area is high-risk. A system is not high-risk if it does not pose a significant risk of harm to health, safety or fundamental rights, for example if it only performs a narrow procedural task or a preparatory task (Article 6(3)). An Annex III system that profiles individuals, however, is always high-risk. A provider that concludes its Annex III system is not high-risk must document that assessment before placing the system on the market or putting it into service (Article 6(4)). The ',
        {
          link: "Commission's guidelines on classifying high-risk systems",
          href: 'https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-high-risk-systems',
        },
        ' are not final yet: its page, updated on 1 December 2026, presents them as a draft.',
      ],
    },
    { type: 'p', content: ['If you deploy a high-risk system, from 2 December 2027 you will have to:'] },
    {
      type: 'ul',
      items: [
        ["use it in line with the provider's instructions for use (Article 26(1));"],
        [
          'assign human oversight to people with the necessary competence, training and authority (Article 26(2));',
        ],
        [
          'where you control the input data, make sure it is relevant and sufficiently representative (Article 26(4));',
        ],
        [
          'monitor how the system works; if it may present a risk, stop using it and inform the provider and the market surveillance authority, and report serious incidents (Article 26(5));',
        ],
        [
          'keep the automatically generated logs for at least six months, where they are under your control (Article 26(6));',
        ],
        [
          "inform workers' representatives and the affected workers before using the system at the workplace (Article 26(7));",
        ],
        [
          'inform people that a high-risk AI system is used in their regard when you use it to make, or help make, decisions about them (Article 26(11));',
        ],
        [
          'carry out a fundamental rights impact assessment if you are a body governed by public law or a private entity providing public services, or if you use the system for credit scoring or for pricing life and health insurance (Article 27).',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Systems already on the market or in use before 2 December 2027 come under these rules only if their design changes significantly from that date (Article 111(2)). Ask your provider how it plans to comply.',
      ],
    },
    { type: 'h3', id: 'transparency-duties-article-50', text: 'Transparency duties (Article 50)' },
    { type: 'p', content: ['These apply from 2 August 2026:'] },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Providers' },
          ' must make sure that people who interact directly with an AI system, such as a chatbot, are told so, unless this is obvious to a reasonably well-informed, observant and circumspect person (Article 50(1)).',
        ],
        [
          { strong: 'Providers of AI systems that generate content' },
          ", including a company whose own chatbot runs on another company's model, must make sure that the audio, image, video or text their system generates is marked in a machine-readable format and detectable as AI-generated. The Commission's guidelines allow them to rely on the model provider's marking where it meets this duty, but the responsibility stays with them. This does not apply where the system performs an assistive function for standard editing or does not substantially alter the input data provided by the deployer or its meaning (Article 50(2)).",
        ],
        [
          { strong: 'Deployers' },
          ' whose AI system generates or manipulates images, audio or video that amount to a deepfake must disclose that the content is artificially generated or manipulated (Article 50(4)).',
        ],
        [
          { strong: 'Deployers' },
          ' who publish AI-generated text to inform the public on matters of public interest must disclose it, unless the text has undergone human review or editorial control and someone holds editorial responsibility for publishing it (Article 50(4)).',
        ],
        [
          { strong: 'Deployers' },
          ' of an emotion recognition or biometric categorisation system must inform the people exposed to it (Article 50(3)).',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        "The information must be clear and distinguishable and given at the latest at the first interaction or exposure (Article 50(5)). Article 50(1) also covers AI agents that write to or call people: the Commission's guidelines say they must disclose that they are AI and on whose behalf they act. The EU has created ",
        {
          link: 'three optional icons',
          href: 'https://digital-strategy.ec.europa.eu/en/factpages/quick-facts-transparency-rules-ai-systems',
        },
        " for labelling AI-generated content. The Commission's Article 50 guidelines explain that when customer service staff use AI assistance tools to communicate with people, this is not a direct interaction with an AI system. The mere possibility for a human to review the AI's outputs, however, should not be used to get around the duty to inform. Our ",
        { link: 'AI use policy article', href: '/blog/ai-use-policy#why-each-rule-is-there' },
        ' shows how to tell customers and staff that they are dealing with AI, and our ',
        { link: 'glossary', href: '/ai-glossary#transparency-obligations' },
        ' summarises the duties.',
      ],
    },
    { type: 'h3', id: 'everything-else', text: 'Everything else' },
    {
      type: 'p',
      content: [
        'The European Commission says the AI Act does not introduce rules for AI that is deemed minimal or no risk, and that the vast majority of AI systems currently used in the EU fall into this category, such as spam filters. A company using such AI still has the AI literacy duty, because it covers all providers and deployers.',
      ],
    },
    {
      type: 'h2',
      id: 'ai-literacy-the-duty-that-already-applies',
      text: 'AI literacy: the duty that already applies',
    },
    {
      type: 'p',
      content: [
        'Under Article 4 of the AI Act, providers and deployers take measures to support the ',
        { link: 'AI literacy', href: '/ai-glossary#ai-literacy' },
        " of their staff and of other persons who operate or use AI systems on their behalf. The measures take into account those people's technical knowledge, experience, education and training and the context in which the AI is used. The duty does not require you to guarantee any specific level of AI literacy for any individual. It has applied since 2 February 2025.",
      ],
    },
    {
      type: 'p',
      content: [
        'What the ',
        {
          link: 'European Commission',
          href: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
        },
        ' says about it:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          'The duty applies to a company whose staff use ChatGPT to write advertising text or to translate: they should be told about specific risks such as ',
          { link: 'hallucination', href: '/ai-glossary#hallucination' },
          '.',
        ],
        [
          '"Other persons" are not necessarily employees: they can be, for example, a contractor or a service provider.',
        ],
        ['No certificate is needed, and you can keep an internal record of training and other measures.'],
        [
          'There is no obligation to measure staff knowledge, and Article 4 does not require an AI officer or any specific governance structure.',
        ],
        ['In many cases, simply asking staff to read the instructions for use may be ineffective.'],
        ['National market surveillance authorities have been responsible for supervising and enforcing the duty since 2 August 2026.'],
      ],
    },
    {
      type: 'p',
      content: [
        "The Commission suggests that AI literacy measures cover at least four things. First, a general understanding of AI in the organisation: what it is, which AI you use, its opportunities and dangers. Second, your role: do you develop AI or use systems built by others. Third, the risks of the systems you use. Fourth, measures adapted to people's knowledge and the context of use.",
      ],
    },
    {
      type: 'p',
      content: [
        "In Lithuania, under the implementing law, AI literacy activities for businesses are organised by the institution implementing the state's technology and innovation policy (",
        {
          link: "RRT's website",
          href: 'https://rrt.lt/veiklos-sritys/skaitmenine-erdve/di-informacija/di-reguliavimas',
        },
        ' names it as Inovacijų agentūra, the Innovation Agency). For state and municipal bodies, the State Digital Solutions Agency does this. The law does not say which of Lithuania\'s market surveillance authorities supervises compliance with the AI literacy duty itself.',
      ],
    },
    {
      type: 'p',
      content: [
        'Our suggestion for a small or mid-sized company: one short session for everyone (what may and may not go into AI tools, how to check answers, who is responsible for the result) and a deeper one for people whose AI use affects customers or decisions about people. Record the training on one page: date, participants and topics. Such sessions are part of our ',
        { link: 'AI training for companies and managers', href: '/services/ai-training' },
        '.',
      ],
    },
    {
      type: 'h2',
      id: 'who-supervises-compliance-with-the-ai-act-in-lithuania',
      text: 'Who supervises compliance with the AI Act in Lithuania',
    },
    {
      type: 'p',
      content: [
        'The Law on the Implementation of the EU Artificial Intelligence Act (No XV-1250) has been in force since 1 December 2026. What matters most to most companies:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Ryšių reguliavimo tarnyba (RRT, the Communications Regulatory Authority)' },
          ' is the single point of contact, coordinates the other market surveillance authorities and supervises the transparency rules in Article 50 of the AI Act (Article 10(5) of the law).',
        ],
        [
          { strong: 'Market surveillance of high-risk AI is split by area' },
          ' (Article 10(1)). According to RRT, 11 institutions carry out market surveillance. Each of them also supervises the bans on prohibited practices within its area (Article 10(2), point 2).',
        ],
        [
          { strong: 'The AI literacy duty.' },
          ' The ',
          { link: 'European Commission', href: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers' },
          ' says national market surveillance authorities have been responsible for supervising and enforcing Article 4 of the AI Act since 2 August 2026. ',
          { link: 'Law No XV-1250', href: 'https://www.e-tar.lt/portal/lt/legalAct/e2429c72e1c111f1ab45d33e859b1b3f' },
          ' does not say which of them does so in Lithuania, but the duty still applies.',
        ],
        [
          { strong: 'Advice.' },
          " Before an AI system is placed on the market or put into use, businesses can get advice from the institution implementing the state's technology and innovation policy (Article 5). Once high-risk systems are on the market or in use, the market surveillance authorities give advice (Article 10(2), point 3).",
        ],
        [
          { strong: 'Complaints.' },
          ' Anyone with grounds to believe the AI Act has been breached can complain to a market surveillance authority (Article 14). An accepted complaint must be decided within 4 months, or, if the deadline is extended, within 6 months of receipt (Article 18). An authority refuses a complaint if the matter is outside the remit of every market surveillance authority (Article 15(6), point 1).',
        ],
      ],
    },
    {
      type: 'table',
      head: ['Annex III area', 'Market surveillance authority named in the law'],
      rows: [
        ['Point 1: biometrics', 'Valstybinė duomenų apsaugos inspekcija (State Data Protection Inspectorate)'],
        [
          'Point 2: critical infrastructure',
          'Lietuvos transporto saugos administracija (Lithuanian Transport Safety Administration) for road traffic; Ryšių reguliavimo tarnyba (RRT) for critical digital infrastructure; Valstybinė energetikos reguliavimo taryba (National Energy Regulatory Council) for water, gas, heating and electricity supply',
        ],
        [
          'Point 3: education and vocational training',
          'Nacionalinė švietimo agentūra (National Agency for Education) for education institutions other than higher education; Studijų kokybės vertinimo centras (Centre for Quality Assessment in Higher Education) for higher education',
        ],
        [
          "Point 4: employment and workers' management",
          'Valstybinė darbo inspekcija prie Socialinės apsaugos ir darbo ministerijos (State Labour Inspectorate)',
        ],
        [
          'Point 5(a): public assistance benefits and services',
          'Socialinių paslaugų priežiūros departamentas prie Socialinės apsaugos ir darbo ministerijos (Department of Supervision of Social Services), in social services and social benefits',
        ],
        [
          'Points 5(b) and 5(c): creditworthiness, life and health insurance',
          'Lietuvos bankas (Bank of Lithuania), where these systems are used by the financial market participants it supervises to provide financial and insurance services',
        ],
        [
          'Point 5(d) and points 6, 7 and 8: emergency calls, law enforcement, migration, administration of justice and democratic processes',
          'Valstybinė duomenų apsaugos inspekcija (State Data Protection Inspectorate)',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'For point 5(b) and 5(c) systems used by companies the Bank of Lithuania does not supervise, the law names no market surveillance authority.',
      ],
    },
    {
      type: 'p',
      content: [
        'High-risk systems related to the products in Annex I are supervised by RRT, the Lithuanian Transport Safety Administration, Valstybinė akreditavimo sveikatos priežiūros veiklai tarnyba prie Sveikatos apsaugos ministerijos (the State Accreditation Service for Healthcare Activities), the State Labour Inspectorate and Valstybinė vartotojų teisių apsaugos tarnyba (the State Consumer Rights Protection Authority), each for specific EU harmonisation legislation (Article 10(1), point 1). The English names in brackets are our translations; the law uses the Lithuanian names.',
      ],
    },
    {
      type: 'h2',
      id: 'fines-what-the-ai-act-and-the-lithuanian-law-say',
      text: 'Fines: what the AI Act and the Lithuanian law say',
    },
    { type: 'p', content: ['Article 99 of the AI Act sets these maximum administrative fines:'] },
    {
      type: 'ul',
      items: [
        [
          'for prohibited AI practices: up to EUR 35,000,000 or, for a company, up to 7% of its total worldwide annual turnover for the preceding financial year, whichever is higher;',
        ],
        [
          'for breaching other listed duties, including those of deployers of high-risk systems (Article 26) and the transparency duties (Article 50): up to EUR 15,000,000 or up to 3% of turnover;',
        ],
        [
          'for supplying incorrect, incomplete or misleading information to notified bodies or national competent authorities in reply to a request: up to EUR 7,500,000 or up to 1% of turnover.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Article 4 (the AI literacy duty) is not listed in these paragraphs of Article 99. For SMEs, including start-ups, the lower of the two amounts applies (Article 99(6)). For small mid-cap enterprises (SMCs), the lower amount applies to the breaches in the second and third points above (Article 99(6a)).',
      ],
    },
    {
      type: 'p',
      content: [
        "The Lithuanian law lets a market surveillance authority impose a fine or a warning (Article 24). Sanctions are imposed for the breaches listed in Article 99(3), (4) and (5) of the AI Act, for failing to provide information or obstructing the authority, and for not complying with its decisions, including binding instructions (Article 23(1)). A warning is given for a minor breach: the operator caused no significant harm to the rights and legitimate interests of others, stopped the breach, removed its consequences, and compliance can be ensured without a fine. A fine is set in two stages: first by how serious the breach is (light, medium or serious) and by the offender's income in the previous financial year, then lowered or raised for mitigating and aggravating circumstances (Article 27). Mitigating circumstances include, for example, stopping the breach voluntarily or helping the authority establish the facts (Article 26). A decision on a sanction can be made up to 5 years after the breach, and a fine must be paid within 3 months of receiving the decision (Articles 23 and 29).",
      ],
    },
    { type: 'h2', id: 'how-we-can-help', text: 'How we can help' },
    {
      type: 'p',
      content: [
        'Rules for using AI are part of our ',
        { link: 'AI adoption and strategy service', href: '/services/ai-strategy' },
        '. With your team we agree who approves new AI tools, which data may go into them and how results are checked, and we ',
        { link: 'train staff and managers to work with AI', href: '/services/ai-training' },
        '. Your lawyer or data protection officer owns the legal assessment.',
      ],
    },
    {
      type: 'p',
      content: [
        'Maxwell Software Solutions builds custom AI solutions for companies in Lithuania and the EU: AI agents and automation, business process automation, document checking and data extraction, AI adoption and strategy, and AI products. We provide software engineering services too. ',
        { link: 'Contact us', href: '/contact' },
        ' and tell us which AI tools you use or plan to use.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Key points',
    items: [
      'First step: list every AI tool, free accounts included, and note for each your role, its risk tier and any transparency duties.',
      "If staff properly review and send AI-drafted replies, the European Commission's guidelines say you need not tell customers that AI helped draft them.",
      'Prohibited AI practices can be fined up to EUR 35 million or 7% of worldwide annual turnover; for SMEs the lower amount applies.',
      'In Lithuania, the State Labour Inspectorate supervises high-risk AI in employment, and the State Data Protection Inspectorate in biometrics.',
    ],
  },
  faq: {
    heading: 'FAQ',
    items: [
      {
        question: 'Does the EU AI Act apply to a small company that only uses ChatGPT or Copilot?',
        answer: 'Yes. A company that uses an AI system at work is a deployer under the AI Act, and there is no exemption by company size. The AI literacy duty and the bans on prohibited practices apply to it, and transparency duties apply in some cases, for example when it publishes realistic AI images, audio or video that could pass as real (deepfakes). The European Commission confirms that the literacy duty applies when staff use ChatGPT to write advertising text or to translate. More duties apply only when AI is used in a high-risk area, such as screening job applicants.',
      },
      {
        question: 'Has the EU AI Act been postponed?',
        answer: 'Partly. Regulation (EU) 2026/1744 moved the high-risk rules to 2 December 2027 for the areas in Annex III and to 2 August 2028 for products in Annex I. The bans and the AI literacy duty have applied since 2 February 2025, and the transparency duties since 2 August 2026.',
      },
      {
        question: 'Is AI training for employees mandatory?',
        answer: 'The AI Act sets no form of training, but taking measures is mandatory: they must support the AI literacy of staff, though no specific level is required. The European Commission says no certificate is needed, you can keep an internal record, and in many cases simply asking staff to read the instructions for use may not work. In our view, short training sessions matched to each role, with a simple record, are a practical way to take the measures the duty asks for.',
      },
      {
        question: 'Is there a fine for not meeting the AI literacy duty?',
        answer: "Article 4 is not among the breaches listed in Article 99(3), (4) and (5) of the AI Act, which set the maximum fines. Under Article 99(1), the member states lay down the rules on penalties for any infringement of the Regulation. The European Commission says national market surveillance authorities have been responsible for supervising and enforcing Article 4 since 2 August 2026 and could impose penalties based on national laws. Lithuania's Law No XV-1250 does not say which authority supervises Article 4. The sanctions it provides are for the breaches listed in Article 99(3), (4) and (5) of the AI Act, for failing to provide information or obstructing an authority, and for not complying with a market surveillance authority's decisions, including binding instructions (Article 23(1)). The duty itself applies, so it is worth recording what you do: the date, participants and topics.",
      },
      {
        question: 'Who supervises the AI Act in Lithuania?',
        answer: 'Under Law No XV-1250, in force since 1 December 2026, Ryšių reguliavimo tarnyba (RRT, the Communications Regulatory Authority) is the single point of contact and supervises the transparency rules in Article 50. Market surveillance of high-risk AI is split by area: for example, the State Labour Inspectorate for employment, the State Data Protection Inspectorate for biometrics, and the Bank of Lithuania for credit scoring and insurance systems used by the financial market participants it supervises. The European Commission says national market surveillance authorities have been responsible for supervising the AI literacy duty (Article 4) since 2 August 2026, but the law does not say which of them does so in Lithuania.',
      },
      {
        question: 'What are the fines under the EU AI Act?',
        answer: "The maximum fines are EUR 35 million or 7% of worldwide annual turnover for prohibited practices, EUR 15 million or 3% for breaching other listed duties such as transparency, and EUR 7.5 million or 1% for incorrect or misleading information given to authorities. For companies the cap is the higher of the two amounts; for SMEs, the lower. Under the Lithuanian law, a minor breach gets a warning, and the size of a fine depends on how serious the breach is and on the company's income.",
      },
      {
        question: 'Do we have to tell customers that AI helped write a reply?',
        answer: "No, if a person properly reviews and sends the AI-drafted reply: then you do not need to tell customers that AI helped draft it. Yes, if the AI itself sends replies to customers: then they must be told they are dealing with AI. This is how the European Commission's Article 50 guidelines explain it: when customer service staff use AI assistance tools to communicate with people, this is not a direct interaction with an AI system, but the mere possibility of a human review does not remove the duty to inform. The guidelines are not binding.",
      },
    ],
  },
  sources: {
    heading: 'Sources',
    note: 'All sources read on 22 December 2026.',
    items: [
      {
        title: 'Regulation (EU) 2024/1689 (Artificial Intelligence Act), Articles 2, 3, 4, 5, 6, 16, 25, 26, 27, 49, 50, 99, 111 and 113 and Annexes I and III, consolidated text with the amendments by Regulation (EU) 2026/1744, version of 27 July 2026, EUR-Lex',
        url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27',
      },
      {
        title: 'Regulation (EU) 2026/1744 (Digital Omnibus on AI), Official Journal of the European Union, 24 July 2026',
        url: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng',
      },
      {
        title: 'Law of the Republic of Lithuania on the Implementation of the European Union Artificial Intelligence Act, No XV-1250, Register of Legal Acts, 16 November 2026, No 2026-18063 (in Lithuanian)',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/e2429c72e1c111f1ab45d33e859b1b3f',
      },
      {
        title: 'Law No XV-1294 amending Articles 27, 32, 148 and 165 and the Annex of the Labour Code and adding Chapter VII-1, Register of Legal Acts, 11 December 2026, No 2026-19684 (in Lithuanian)',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/3214cc32f53d11f1931cb92cd695db49',
      },
      {
        title: 'Communications Regulatory Authority (RRT): DI reguliavimas (AI regulation), in Lithuanian',
        url: 'https://rrt.lt/veiklos-sritys/skaitmenine-erdve/di-informacija/di-reguliavimas',
      },
      {
        title: 'Communications Regulatory Authority (RRT): DI veiklos vykdytojams (for AI operators), in Lithuanian',
        url: 'https://rrt.lt/veiklos-sritys/skaitmenine-erdve/di-informacija/di-veiklos-vykdytojams',
      },
      {
        title: 'Communication from the Commission: Guidelines on the implementation of the transparency obligations for certain AI systems under Article 50 of Regulation (EU) 2024/1689 (C/2026/6005), Official Journal of the European Union, 12 November 2026',
        url: 'https://eur-lex.europa.eu/eli/C/2026/6005/oj',
      },
      {
        title: 'Commission Guidelines on prohibited artificial intelligence practices established by Regulation (EU) 2024/1689 (AI Act), C(2025) 5052 final, European Commission, 29 July 2025',
        url: 'https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-prohibited-artificial-intelligence-ai-practices-defined-ai-act',
      },
      {
        title: 'AI Literacy: Questions & Answers, European Commission, updated 26 November 2026',
        url: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
      },
      {
        title: 'AI Act, European Commission, updated 27 November 2026',
        url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
      },
      {
        title: 'Guidelines for providers and deployers of AI high-risk systems, European Commission, updated 1 December 2026',
        url: 'https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-high-risk-systems',
      },
      {
        title: 'Quick Facts: Transparency rules for AI systems, European Commission, updated 29 July 2026',
        url: 'https://digital-strategy.ec.europa.eu/en/factpages/quick-facts-transparency-rules-ai-systems',
      },
      {
        title: 'EU AI Act Compliance Checker (beta), AI Act Service Desk, European Commission',
        url: 'https://ai-act-service-desk.ec.europa.eu/en/eu-ai-act-compliance-checker',
      },
    ],
  },
};

export default content;

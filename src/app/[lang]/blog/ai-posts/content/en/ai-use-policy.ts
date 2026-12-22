import type { AiPostContent } from '../../types';

/**
 * English text of /blog/ai-use-policy, written on 17 Dec 2026 from the Lithuanian version (content/lt/ai-use-policy.ts),
 * which was written first, and revised the same day after a legal and an editorial review; both say the same. The
 * legal statements were read on 17 Dec 2026 in the official texts listed under `sources`; where the page gives our
 * reading of the law, it says so. The text to copy runs from the H3 to the next H2: numbered paragraphs (the numbers
 * survive a plain-text paste), no links and no references. policy-docx.ts builds the Word file from the same blocks.
 * On 22 Dec 2026: links to the AI Act post ("Training") and the AI tool choice post ("Check the vendor's terms").
 */
const content: AiPostContent = {
  lang: 'en',
  title: 'AI Use Policy for a Company: A Template You Can Adapt',
  intro: [
    [
      'An AI use policy is a short internal document in which a company says which AI tools may be used at work, which data may go into them, who checks the results, what only a person may decide and whom to tell when something goes wrong. One or two pages are usually enough. Below is ',
      { link: 'the full text with examples', href: '/blog/ai-use-policy#policy-on-the-use-of-artificial-intelligence' },
      ' to copy or download and adapt, the reason for each rule, and the steps to take in Lithuania before the policy takes effect.',
    ],
    [
      { strong: 'This is a template, not legal advice.' },
      ' Adapt it to your company and show it to your lawyer or data protection officer before you approve it.',
    ],
  ],
  summary: {
    label: 'In short',
    items: [
      [
        "Lithuania's National Cyber Security Centre (NKSC) suggests covering at least three things in an AI use policy: allowed systems and information, access rights and control measures.",
      ],
      [
        'If your company in Lithuania employs 20 or more people on average, inform the works council about the policy at least 10 working days before you plan to approve it (Labour Code, Article 206).',
      ],
      [
        'The EU AI Act does not say how to train staff, but a company must take measures that support their AI literacy.',
      ],
      [
        'From 1 January 2027, new duties apply to employers in Lithuania that organise work with automated monitoring or decision-making systems.',
      ],
    ],
  },
  body: [
    { type: 'h2', id: 'ai-use-policy-template-the-text-to-copy', text: 'AI use policy template: the text to copy' },
    {
      type: 'p',
      content: [
        'Copy the text into your own document or ',
        { link: 'download it as a Word file', href: '/data/ai-use-policy.docx' },
        ' together with the sample tool list and a signature sheet. Fill in the square brackets and delete what does not fit. Policy, rules or guidelines: the name does not matter, as long as everyone who uses AI at work reads the document.',
      ],
    },
    { type: 'h3', id: 'policy-on-the-use-of-artificial-intelligence', text: 'Policy on the use of artificial intelligence' },
    {
      type: 'p',
      content: ['[Company name]. Approved by the head of the company on [date], order No. [number], in force from [date].'],
    },
    {
      type: 'p',
      content: [
        { strong: '1. Who it covers.' },
        ' This policy covers every employee who uses artificial intelligence (AI) tools at work: chat assistants, translation, meeting notes and image programs, and AI features inside other programs. [Role] is responsible for the policy and answers questions about it. ',
        { em: 'Example:' },
        ' an AI feature appears in the accounting program, and the accountant knows whom to ask before switching it on.',
      ],
    },
    {
      type: 'p',
      content: [
        { strong: '2. Approved tools.' },
        ' For work we use only the AI tools on the list of approved AI tools [link to the list], and only company accounts. We start using a new tool, browser extension or AI feature only after [role] approves it. We connect an AI tool to email, file storage or other company systems only if the list allows it. ',
        { em: 'Example:' },
        ' a sales manager wants an AI program to write meeting notes. It is added to the list only after someone checks where the recordings are stored and decides how employees and guests will be told about the recording.',
      ],
    },
    {
      type: 'p',
      content: [
        { strong: '3. Data.' },
        ' Public information (published texts, product descriptions) may go into any tool on the list. Internal information (process descriptions, instructions), personal data (customer emails, CVs) and confidential information (contracts, payroll and health data, trade secrets) go only into the tools the list allows for them, and only as much as the task needs. Passwords and access keys never go into an AI tool. ',
        { em: 'Example:' },
        " before asking AI to sum up a complaint, an employee deletes the customer's name, phone number and address.",
      ],
    },
    {
      type: 'p',
      content: [
        { strong: '4. Checking results.' },
        ' The employee who uses an AI result is responsible for it. Before sending, publishing or otherwise using it, they check the facts, figures, names and links against the original source. ',
        { em: 'Example:' },
        " an offer drafted by AI promises a 24-month warranty, although the company gives 12 months. Someone compares the offer with the company's warranty terms and catches the mistake.",
      ],
    },
    {
      type: 'p',
      content: [
        { strong: '5. What only a person decides.' },
        ' AI does not make payments, conclude contracts or take decisions about people on its own, for example on hiring or pay. [Role] approves such steps. We use AI to monitor or assess employees, or to assign their tasks, only under a separate decision by the head of the company and only after taking the steps the law requires. We do not use AI to read the emotions of employees or candidates. ',
        { em: 'Example:' },
        ' AI prepares a payment list from invoices, and the finance officer approves the payments in the bank.',
      ],
    },
    {
      type: 'p',
      content: [
        { strong: '6. When we say it is AI.' },
        ' If AI itself writes to or speaks with a customer or anyone else, we say so at the start. If AI only drafted the message and an employee properly reviewed and sent it, no notice is needed. Before an AI tool records or transcribes a meeting or a phone call, we tell everyone taking part. We label realistic images, audio or video made or altered with AI that a person could take for real, whenever we publish them, send them or show them to others, colleagues included. ',
        { em: 'Example:' },
        ' a chat window opens with "Hello, I am the AI assistant of [company name], not a person."',
      ],
    },
    {
      type: 'p',
      content: [
        { strong: '7. Training.' },
        ' Before using AI tools, an employee takes a short training session on this policy, typical AI mistakes and the data rules. [Role] runs the training at least once a year and keeps a record of who attended. ',
        { em: 'Example:' },
        ' a 45-minute session in which the team does one of its own tasks with AI, finds a mistake in the result and goes over the data rules.',
      ],
    },
    {
      type: 'p',
      content: [
        { strong: '8. Mistakes and incidents.' },
        ' If personal data or confidential information has gone into the wrong tool, or a wrong AI result has already reached a customer, we tell [role, contact] at once. ',
        { em: 'Example:' },
        ' an employee uploads a customer list to a personal account by mistake and tells the responsible person within the hour. The file is deleted, the incident is recorded, and the company assesses whether to notify the State Data Protection Inspectorate.',
      ],
    },
    {
      type: 'p',
      content: [
        { strong: '9. Access and control.' },
        ' [Role] grants and removes access to AI tools. To investigate incidents, the company may log who uses AI tools and when. Before logging starts, every employee is informed about it, with a signature or in another way that proves it. ',
        { em: 'Example:' },
        ' when someone leaves the company, their AI accounts are closed on the same day as their email.',
      ],
    },
    {
      type: 'p',
      content: [
        { strong: '10. Review.' },
        " [Role] reviews this policy and the tool list at least every [6] months, and also after an incident or when a tool's terms of use change. ",
        { em: 'Example:' },
        ' after an update, the translation program gains an assistant that reads all open files. The review decides whether to keep that feature.',
      ],
    },
    {
      type: 'p',
      content: [
        'Employees confirm [by signature or email] that they have read this policy, and must follow it. Breaches are handled as the law provides.',
      ],
    },
    { type: 'h2', id: 'why-each-rule-is-there', text: 'Why each rule is there' },
    {
      type: 'p',
      content: ['The reasons are for whoever prepares the policy and do not need to go into the document.'],
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Who it covers.' },
          ' Without one responsible person, questions go unanswered and the policy goes out of date. NKSC also calls it essential to set clearly who is responsible for AI security.',
        ],
        [
          { strong: 'Approved tools.' },
          ' Employees may start using public AI services or browser extensions without the company knowing. NKSC calls this shadow AI and warns that it raises the risk of data leaks.',
        ],
        [
          { strong: 'Data.' },
          ' Personal data may be processed only as far as the purpose requires (GDPR, Article 5), and NKSC warns that non-public information entered into AI may be used to train another version of the model. The examples in the rule follow our ',
          { link: 'table of data classes', href: '/blog/data-security-for-ai#a-simple-rule-per-data-class' },
          '.',
        ],
        [
          { strong: 'Checking results.' },
          ' AI can state an invented fact with confidence (a ',
          { link: 'hallucination', href: '/ai-glossary#hallucination' },
          "). NKSC's memo for users says that whoever publishes or uses the result is responsible for it. How to match the check to the risk: see our article on ",
          { link: 'working with AI', href: '/blog/working-with-ai' },
          '.',
        ],
        [
          { strong: 'What only a person decides.' },
          ' Article 22 of the GDPR gives people the right, with a few exceptions, not to be subject to a solely automated decision with legal or similarly significant effects. AI meant for selecting candidates or assessing employees usually counts as a ',
          { link: 'high-risk system', href: '/ai-glossary#high-risk-ai-system' },
          ' under the AI Act, with stricter rules from 2 December 2027. Using AI to infer the emotions of people at work has been prohibited since 2 February 2025, except for medical or safety reasons (AI Act, Article 5). The Commission\'s guidelines, which are not binding, explain that the ban also covers candidates and applies to emotions read from voice, face or other biometric data.',
        ],
        [
          { strong: 'When we say it is AI.' },
          ' Since 2 August 2026, Article 50 of the AI Act has required that people be told when they are dealing with AI, unless that is obvious. This duty falls on the provider of the AI system, which can also be a company that has a chatbot built and runs it under its own name, so we suggest that every company says it. Companies that use AI must label realistic AI-made or AI-altered images and recordings that could be taken for real, and AI-written text that informs the public on matters of public interest, unless a person has reviewed that text and someone holds editorial responsibility for it (see ',
          { link: 'transparency obligations', href: '/ai-glossary#transparency-obligations' },
          "). The Commission's guidelines, which are not binding, say that no notice is needed when AI only drafts a reply and a person properly reviews and sends it. The mere possibility of a review is not enough.",
        ],
        [
          { strong: 'Training.' },
          ' The AI Act requires measures that support the ',
          { link: 'AI literacy', href: '/ai-glossary#ai-literacy' },
          " of staff, but sets neither a form of training nor a level of knowledge. The European Commission says no certificate is needed and organisations can keep an internal record. Training is good practice: Lithuania's Communications Regulatory Authority (RRT) advises organising it, and NKSC suggests repeating it at least once a year. What else the AI Act asks of a company is in our article ",
          { link: 'EU AI Act for companies: what you actually need to do', href: '/blog/ai-act-for-companies' },
          '.',
        ],
        [
          { strong: 'Mistakes and incidents.' },
          " A personal data breach that may put people's rights and freedoms at risk must be reported to the State Data Protection Inspectorate without undue delay and, where feasible, within 72 hours of the company becoming aware of it (GDPR, Article 33). Every breach must be documented, even one that does not have to be reported. So people should not be afraid to speak up at once.",
        ],
        [
          { strong: 'Access and control.' },
          " Access rights and control measures are among the things NKSC suggests covering. Informing employees in a way you can prove is required by Article 5 of Lithuania's Law on Legal Protection of Personal Data: in our reading, logging who uses AI tools is monitoring of employees.",
        ],
        [{ strong: 'Review.' }, ' Tools and their terms change, and an outdated list protects nobody.'],
      ],
    },
    {
      type: 'h2',
      id: 'the-list-of-approved-ai-tools-how-to-build-and-update-it',
      text: 'The list of approved AI tools: how to build and update it',
    },
    {
      type: 'p',
      content: [
        'The policy works only with a list that is easy to find and understand. Keep it as a separate document, not as an annex to the policy: then, as we understand it, adding a tool does not change the policy itself and needs no new round with the works council, unless the tool is meant to monitor or assess employees or records them. The register in the 2024 NKSC guidelines has three columns: the tool, its owner in the organisation and whether it is meant for confidential information. We suggest adding the allowed data, the purpose, the systems it may be connected to and a review date, for example:',
      ],
    },
    {
      type: 'table',
      caption: 'Example of a list of approved AI tools',
      head: ['Tool', 'Which data may go in', 'Used for', 'What it may be connected to', 'Who is responsible', 'Reviewed'],
      rows: [
        ['Chat assistant (company account)', 'Public and internal', 'Drafts and summaries', 'Not connected', 'IT manager', '[date]'],
        [
          'Translation program',
          'Public, internal, confidential and personal data',
          'Letters and contracts, if confidentiality agreements allow it',
          'Not connected',
          'Office administrator',
          '[date]',
        ],
        [
          'Meeting notes program',
          "Internal data and employees' personal data, no customer data",
          'Internal meetings only',
          'Calendar',
          'Sales manager',
          '[date]',
        ],
      ],
    },
    { type: 'p', content: ['A short checklist:'] },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Write down what is already in use,' },
          ' including free accounts, browser extensions and AI features in ordinary programs.',
        ],
        [
          { strong: 'Give every tool a responsible person' },
          ' and note who may use the tool and which company systems it may be connected to.',
        ],
        [
          { strong: "Check the vendor's terms:" },
          ' whether data is used to train models, how long it is kept and where it is processed. We compare the large vendors in our ',
          { link: 'article on data security', href: '/blog/data-security-for-ai' },
          '. How to choose the tool itself is in our article ',
          { link: 'Choosing an AI tool for your company', href: '/blog/choosing-ai-tools-for-business' },
          '.',
        ],
        [
          { strong: 'Set up the tool.' },
          ' NKSC advises switching off model improvement with the data you enter and turning on multi-factor authentication.',
        ],
        [
          { strong: 'If the tool will hold personal data,' },
          ' sign a ',
          { link: 'data processing agreement', href: '/ai-glossary#data-processing-agreement' },
          ' with the vendor (GDPR, Article 28) and check before you start whether you need a ',
          { link: 'data protection impact assessment', href: '/blog/data-security-for-ai#when-an-ai-tool-needs-a-dpia' },
          ' (Article 35).',
        ],
        [
          { strong: 'Set how many days you take to answer' },
          ' a request to add a new tool. If the answer takes a month, people will use their own accounts.',
        ],
        [
          { strong: 'Remove what you no longer use' },
          ' and withdraw access when someone leaves the company or changes role.',
        ],
      ],
    },
    { type: 'h2', id: 'what-else-to-adapt-to-your-company', text: 'What else to adapt to your company' },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Roles, not names.' },
          ' Name roles in the text, so it does not change every time people do. In a small company one person can cover them all.',
        ],
        [
          { strong: 'Logging.' },
          ' If you do not log the use of AI tools, delete the sentences about logging in rule 9, "Access and control". If you do, we read it as monitoring of employees. You must then inform every employee with a signature or in another way that proves it, and give all the information listed in Article 13 of the GDPR, such as the purpose, the legal basis, who receives the data, how long you keep it and what rights people have (Law on Legal Protection of Personal Data, Article 5). Before you start, carry out a data protection impact assessment: the State Data Protection Inspectorate\'s list requires one when employees\' behaviour is monitored.',
        ],
        [
          { strong: 'Language.' },
          ' An English text alone is not enough in Lithuania (see step 4 below). The same text is available ',
          { link: 'in Lithuanian', href: '/blog/ai-use-policy?lang=lt' },
          '.',
        ],
        [
          { strong: 'Contracts with clients.' },
          " Check whether your confidentiality agreements allow a client's material to go into AI tools. If they do not, write that into rule 3, \"Data\".",
        ],
        [
          { strong: 'Copyright.' },
          " If you produce advertising, design or software, add a rule on checking that AI-made content does not infringe other people's rights.",
        ],
        [
          { strong: 'Contractors.' },
          ' The policy covers employees. If freelancers also work for you, put the same rules into their contracts and include them in the training: the AI literacy duty in the AI Act also covers people who use AI on your behalf.',
        ],
        [
          { strong: 'Your sector.' },
          ' Financial, healthcare and legal services have additional requirements. Discuss them with your lawyer.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'before-it-takes-effect-in-lithuania-works-council-and-publication',
      text: 'Before it takes effect in Lithuania: works council and publication',
    },
    {
      type: 'p',
      content: [
        "Article 206 of Lithuania's Labour Code lists the internal documents on which an employer must inform and consult the works council before approving them. They include rules on using information and communication technologies and on monitoring and control of employees at the workplace. The Code does not mention AI. In our reading, AI tools are such technologies, so an AI use policy falls under this article.",
      ],
    },
    {
      type: 'p',
      content: [
        'The duty applies when the company employs 20 or more people on average. Count everyone employed for longer than three months at all your workplaces in Lithuania, and agency workers who have worked for you for longer than three months (Article 22).',
      ],
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Inform the works council in writing' },
          ' at least 10 working days before the planned approval. Attach the draft policy and the tool list.',
        ],
        [
          { strong: 'Wait for an answer.' },
          ' The council can demand consultations no later than 3 working days after receiving the information.',
        ],
        [
          { strong: 'If the council demands it, consult.' },
          ' Start within 3 working days. Consultations last at least 5 working days, and the council can submit written proposals within 15 working days of the first day of consultations (Article 204), unless you agree otherwise. If the council asks for it in writing and gives reasons, you may not approve the policy during that time. So allow about a month between informing the council and approval.',
        ],
        [
          { strong: 'Approve and publish' },
          ' the policy in the ways usual in the company (Article 3). Have each new employee confirm by signature that they have read it, before they start work (Article 42); the text they sign must be in Lithuanian and, for a foreign employee, also in a language they understand (Article 25). If you log the use of AI tools or record meetings with them, inform every employee about it with a signature or in another way that proves it.',
        ],
        [{ strong: 'When you change the policy, repeat all of this.' }, ' Article 206 also applies to amendments.'],
      ],
    },
    {
      type: 'p',
      content: [
        'While you wait, you can already list the AI tools in use, name the responsible person and remind employees of the confidentiality and data protection duties that already apply.',
      ],
    },
    {
      type: 'p',
      content: [
        "With 20 or more employees on average, a works council must be formed on the employer's initiative, unless a trade union with more than a third of the employees as members performs its functions (Article 169). If there is no council yet, inform the trade union active in the company. If there is no union either, first appoint the commission that runs the works council election: the Code gives two weeks for that from the moment the duty arises, and the election must take place within two months of the commission's appointment (Article 171). Do not skip informing the council: within two months of learning of a breach, the council or the trade union can start a labour dispute, and the body that hears it can annul the employer's decision (Article 209). Article 206 does not apply to smaller companies, but they too must publish the policy.",
      ],
    },
    {
      type: 'h3',
      id: 'if-ai-monitors-assesses-or-assigns-the-work-of-employees',
      text: 'If AI monitors, assesses or assigns the work of employees',
    },
    {
      type: 'p',
      content: [
        "From 1 January 2027, a new Article 27(4) of the Labour Code applies to employers that organise the work of employees with automated monitoring or decision-making systems. The definitions are wide: they also cover systems that only help to monitor, assess or decide, even when a manager makes the final decision. The Government's examples include assessing productivity, recording what employees do in information systems, tracking working time, assigning tasks and drawing up schedules.",
      ],
    },
    {
      type: 'p',
      content: [
        "Some of the rules for digital labour platforms then apply to these employers too, with the necessary changes: inform employees and their representatives in writing, do not process certain data, for example on emotional state or private conversations, carry out a data protection impact assessment, ensure human oversight, explain decisions and review them at the employee's request. The law does not say exactly how each of these duties applies to an ordinary employer. For breaches that concern personal data protection, the State Data Protection Inspectorate can impose fines of the same size as under the GDPR.",
      ],
    },
    {
      type: 'p',
      content: [
        'That is why rule 5 asks for a separate decision on such AI: take it only once you are ready to meet these duties. As we understand it, the provision does not apply to a writing or translation assistant that employees use for their own tasks, as long as data on its use is not used to assess them.',
      ],
    },
    { type: 'h2', id: 'how-we-can-help', text: 'How we can help' },
    {
      type: 'p',
      content: [
        'Rules for using AI are part of our AI adoption and strategy service. With your team we set who approves what, which data may be used and how results are checked, and we ',
        { link: 'train people to work with AI', href: '/services/ai-training' },
        '. Your lawyer or data protection officer owns the legal assessment. We also build custom AI solutions for companies in Lithuania and the EU: AI agents and automation, business process automation, document checking and data extraction, and AI products. We provide software engineering services too. See our ',
        { link: 'AI adoption and strategy service', href: '/services/ai-strategy' },
        ' or ',
        { link: 'contact us', href: '/contact' },
        '.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Key points',
    items: [
      'If the works council demands consultations, allow about a month between informing it and approving the policy. Its consent is not needed.',
      'The employee who uses an AI result is responsible for it, so they check facts and figures against the original source.',
      'If you log the use of AI tools or record meetings with them, inform every employee in a way you can prove.',
      'When AI itself writes to or speaks with a person, say so at the start, unless it is obvious (AI Act, Article 50).',
      'In the list of approved AI tools, note the allowed data, purpose, responsible person and review date of each tool.',
    ],
  },
  faq: {
    heading: 'FAQ',
    items: [
      {
        question: 'Must a company have an AI use policy?',
        answer: 'The EU AI Act does not directly require such a document from a company that only uses AI. It does require measures that support the AI literacy of staff, and the GDPR applies when personal data goes into AI. A written policy helps you show what you do about both, and NKSC recommends that organisations prepare one.',
      },
      {
        question: 'How soon can an AI use policy take effect in Lithuania?',
        answer: 'If the company employs fewer than 20 people on average, Article 206 of the Labour Code does not apply, so you can approve and publish the policy at once. With 20 or more, inform the works council at least 10 working days before approval, and allow about a month if it demands consultations. If there is neither a works council nor a trade union, we suggest holding the works council election first; the Code requires it within two months of appointing the election commission (Article 171).',
      },
      {
        question: 'Does the works council have to agree to the AI use policy?',
        answer: 'No. Article 206 of the Labour Code requires the employer to inform the works council and, if the council demands it, to consult it, but not to obtain its consent. The consultations aim for a solution that suits both sides, and the employer approves the policy.',
      },
      {
        question: 'May employees use a personal ChatGPT or other AI account for work?',
        answer: 'We suggest not allowing it. Personal accounts can have different data terms, and the company cannot see what goes into them or close them when someone leaves. Give people company accounts with model training on your data switched off.',
      },
      {
        question: 'Do employees have to sign that they have read the policy?',
        answer: 'In Lithuania, a new employee confirms by signature that they have read the rules of the workplace before starting work (Labour Code, Article 42). For everyone else it is usually enough to publish the policy in the ways usual in the company (Article 3). The exception is monitoring and audio recording. In our reading, it covers logging who uses AI tools and recording meetings with them: then you must inform every employee with a signature or in another way that proves it, for example by an email they confirm (Law on Legal Protection of Personal Data, Article 5). That is why our text asks every employee to confirm. If you log or record, hand out the information on that processing required by Article 13 of the GDPR together with the text.',
      },
    ],
  },
  sources: {
    heading: 'Sources',
    note: 'All sources were checked on 17 December 2026.',
    items: [
      {
        title: 'Rekomendacijos saugiam dirbtinio intelekto (DI) sprendimų naudojimui organizacijoje, National Cyber Security Centre (NKSC), November 2025',
        url: 'https://www.nksc.lt/doc/biuleteniai/R7-leidinys.pdf',
      },
      {
        title: 'Generatyvinio dirbtinio intelekto (GenDI) saugaus naudojimo organizacijoje gairės, National Cyber Security Centre (NKSC), 2024',
        url: 'https://www.nksc.lt/doc/biuleteniai/2024_Generatyvinio_dirbtinio_intelekto_organizacijoje_naudojimo_gaires.pdf',
      },
      {
        title: 'Labour Code of the Republic of Lithuania, Articles 3, 22, 25, 42, 169, 171, 204, 206 and 209, version in force from 1 November 2026, Register of Legal Acts (TAR), in Lithuanian',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/f6d686707e7011e6b969d7ae07280e89/asr',
      },
      {
        title: 'Law No. XV-1294 amending and supplementing the Labour Code (Article 27 and others), Seimas of the Republic of Lithuania, 1 December 2026, in Lithuanian',
        url: 'https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f8c2fcc0ef2611f19c7ded9c3cba75ff',
      },
      {
        title: 'Better working conditions for people working through digital labour platforms, Government of the Republic of Lithuania, 30 September 2026, in Lithuanian',
        url: 'https://lrv.lt/lt/naujienos/geres-dirbanciuju-per-skaitmenines-darbo-platformas-darbo-salygos-CVDB/',
      },
      {
        title: 'Law on Legal Protection of Personal Data of the Republic of Lithuania, Article 5, version in force from 30 June 2026, Register of Legal Acts (TAR), in Lithuanian',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/TAR.5368B592234C/asr',
      },
      {
        title: 'Law on Legal Protection of Personal Data of the Republic of Lithuania, Article 32¹, version in force from 1 January 2027, Register of Legal Acts (TAR), in Lithuanian',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/TAR.5368B592234C/GipfRKLUSS',
      },
      {
        title: 'Questions and answers: when a data protection impact assessment is needed, State Data Protection Inspectorate, 15 December 2025, in Lithuanian',
        url: 'https://vdai.lrv.lt/public/canonical/1767617060/1214/2025-12-15_DUK%20del%20Pveikio%20duomenu%20apsaugai%20vetinimo_geras.pdf',
      },
      {
        title: 'Regulation (EU) 2024/1689 (Artificial Intelligence Act), Articles 4, 5 and 50 and Annex III, consolidated text as amended by Regulation (EU) 2026/1744, version of 27 July 2026, EUR-Lex',
        url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27',
      },
      {
        title: 'Commission Guidelines on prohibited artificial intelligence practices established by Regulation (EU) 2024/1689 (AI Act), C(2025) 5052, European Commission, 29 July 2025',
        url: 'https://ec.europa.eu/newsroom/dae/redirection/document/112367',
      },
      {
        title: 'Guidelines on the implementation of the transparency obligations for certain AI systems under Article 50 of Regulation (EU) 2024/1689 (C/2026/6005), European Commission, 12 November 2026',
        url: 'https://eur-lex.europa.eu/eli/C/2026/6005/oj',
      },
      {
        title: 'AI Literacy: Questions & Answers, European Commission, updated 26 November 2026',
        url: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
      },
      {
        title: 'Information for AI operators (DI veiklos vykdytojams), Communications Regulatory Authority (RRT), accessed 17 December 2026, in Lithuanian',
        url: 'https://rrt.lt/veiklos-sritys/skaitmenine-erdve/di-informacija/di-veiklos-vykdytojams',
      },
      {
        title: 'Regulation (EU) 2016/679 (General Data Protection Regulation), Articles 5, 13, 22, 28, 33 and 35, Official Journal of the European Union, 4 May 2016',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      },
    ],
  },
};

export default content;

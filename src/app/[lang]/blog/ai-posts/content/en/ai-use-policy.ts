import type { AiPostContent } from '../../types';

/**
 * English text of /blog/ai-use-policy, written on 17 Dec 2026 from the Lithuanian version (content/lt/ai-use-policy.ts),
 * which was written first; both say the same. The legal statements were read on 17 Dec 2026 in the official texts listed
 * under `sources`. The ten rules in the first section are the text a company copies, so they hold no links and no
 * references; the reasons follow them.
 */
const content: AiPostContent = {
  lang: 'en',
  title: 'AI Use Policy for a Company: A Text You Can Adapt',
  intro: [
    [
      'An AI use policy is a short internal document in which a company says which AI tools may be used at work, which data may go into them, who checks the results and whom to tell when something goes wrong. One or two pages are usually enough. Below is the full text to copy and adapt, the reason for each rule with an example, and the steps to take in Lithuania before the policy takes effect.',
    ],
    [
      { strong: 'This is a starting text, not legal advice.' },
      ' Adapt it to your company and show it to your lawyer or data protection officer before you approve it.',
    ],
  ],
  summary: {
    label: 'In short',
    items: [
      [
        'Answer five questions in the policy: which tools are allowed, which data may go into them, who checks the result, what only a person decides and whom to tell about a mistake.',
      ],
      [
        "Lithuania's National Cyber Security Centre (NKSC) suggests covering at least three things in an AI use policy: allowed systems and information, access rights and control measures.",
      ],
      [
        'If your company in Lithuania employs 20 or more people on average, inform the works council at least 10 working days before the planned approval (Labour Code, Article 206).',
      ],
      [
        'The EU AI Act does not say how to train staff, but a company must take measures that support their AI literacy.',
      ],
      [
        'From 1 January 2027, employers in Lithuania that organise work with automated monitoring or decision-making systems have new duties.',
      ],
    ],
  },
  body: [
    { type: 'h2', id: 'ai-use-policy-the-text-to-copy', text: 'AI use policy: the text to copy' },
    {
      type: 'p',
      content: [
        'Copy the text into your own document, fill in the square brackets and delete what does not fit. Policy, rules or guidelines: the name does not matter, as long as everyone who uses AI at work reads it.',
      ],
    },
    { type: 'h3', id: 'policy-on-the-use-of-artificial-intelligence', text: 'Policy on the use of artificial intelligence' },
    {
      type: 'p',
      content: ['[Company name]. Approved by the head of the company on [date], order No. [number], in force from [date].'],
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Who it covers.' },
          ' This policy covers every employee who uses artificial intelligence (AI) tools at work: chat assistants, translation, meeting notes and image programs, and AI features inside other programs. [Role] is responsible for the policy and answers questions about it.',
        ],
        [
          { strong: 'Approved tools.' },
          ' For work we use only the AI tools on the company list, and only company accounts. We start using a new tool, browser extension or AI feature only after [role] approves it. We connect an AI tool to email, file storage or other company systems only if the list allows it.',
        ],
        [
          { strong: 'Data.' },
          ' Public information may go into any tool on the list. Internal information, personal data and confidential information go only into the tools the list allows for them, and only as much as the task needs. Passwords and access keys never go into an AI tool.',
        ],
        [
          { strong: 'Checking results.' },
          ' The employee who uses an AI result is responsible for it. Before sending, publishing or otherwise using it, they check the facts, figures, names and links against the original source.',
        ],
        [
          { strong: 'What stays with people.' },
          ' AI does not make payments, conclude contracts or take decisions about people on its own, for example on hiring or pay. [Role] approves such steps. We use AI to monitor or assess employees, or to assign their tasks, only under a separate decision by the head of the company.',
        ],
        [
          { strong: 'When we say it is AI.' },
          ' If AI itself writes to or speaks with a customer or anyone else, we say so at the start. When we publish realistic images, audio or video made or altered with AI that a person could take for real, we label them.',
        ],
        [
          { strong: 'Training.' },
          ' Before using AI tools, an employee takes a short training session on this policy, typical AI mistakes and the data rules. We repeat the training at least once a year and keep a record of who attended.',
        ],
        [
          { strong: 'Mistakes and incidents.' },
          ' If personal data or confidential information has gone into the wrong tool, or a wrong AI result has already reached a customer, we tell [role, contact] at once.',
        ],
        [
          { strong: 'Access and control.' },
          ' [Role] grants and removes access to AI tools. To investigate incidents, the company may log who uses AI tools and when. Employees are told about such logging in advance.',
        ],
        [
          { strong: 'Review.' },
          " We review this policy and the tool list at least every [6] months, and also after an incident or when a tool's terms of use change.",
        ],
      ],
    },
    {
      type: 'h2',
      id: 'why-each-rule-is-there-reasons-and-examples',
      text: 'Why each rule is there: reasons and examples',
    },
    {
      type: 'p',
      content: [
        'The reasons are for whoever prepares the policy. The examples are worth moving into the document itself: employees understand a concrete case faster than a rule.',
      ],
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Who it covers.' },
          ' Without one responsible person, questions go unanswered and the policy goes out of date. NKSC also calls it essential to set clearly who is responsible for AI security. ',
          { em: 'Example:' },
          ' an AI feature appears in the accounting program, and the accountant knows whom to ask before switching it on.',
        ],
        [
          { strong: 'Approved tools.' },
          ' Employees may start using public AI services or browser extensions without the company knowing. NKSC calls this shadow AI and warns that it raises the risk of data leaks. ',
          { em: 'Example:' },
          ' a sales manager wants an AI program to write meeting notes. It is added to the list only after someone checks where the recordings are stored.',
        ],
        [
          { strong: 'Data.' },
          ' Personal data may be processed only as far as the purpose requires (GDPR, Article 5), and NKSC warns that non-public information entered into AI may be used to train another version of the model. Our ',
          { link: 'table of data classes', href: '/blog/data-security-for-ai#a-simple-rule-per-data-class' },
          ' helps you decide which data may go where. ',
          { em: 'Example:' },
          " before asking AI to summarise a complaint, an employee deletes the customer's name, phone number and address.",
        ],
        [
          { strong: 'Checking results.' },
          ' AI can state an invented fact with confidence (a ',
          { link: 'hallucination', href: '/ai-glossary#hallucination' },
          "). NKSC's memo for users says that whoever publishes or uses the result is responsible for it. How to match the check to the risk: see our article on ",
          { link: 'working with AI', href: '/blog/working-with-ai' },
          '. ',
          { em: 'Example:' },
          ' an offer drafted by AI promises a 24-month warranty, although the company gives 12 months. Someone compares the offer with the contract and catches the mistake.',
        ],
        [
          { strong: 'What stays with people.' },
          ' Article 22 of the GDPR gives people the right, with a few exceptions, not to be subject to a solely automated decision with legal or similarly significant effects. AI meant for selecting candidates or assessing employees usually counts as a ',
          { link: 'high-risk system', href: '/ai-glossary#high-risk-ai-system' },
          ' under the AI Act, with stricter rules from 2 December 2027. ',
          { em: 'Example:' },
          ' AI prepares a payment list from invoices, and the finance officer approves the payments in the bank.',
        ],
        [
          { strong: 'When we say it is AI.' },
          ' Since 2 August 2026, Article 50 of the AI Act has required that people be told when they are dealing with AI, unless that is obvious, and that realistic AI-made images and recordings that could be taken for real be labelled (see ',
          { link: 'transparency obligations', href: '/ai-glossary#transparency-obligations' },
          '). If AI only drafts a reply and a person properly reviews and sends it, no such notice is needed. The mere possibility of a review is not enough. ',
          { em: 'Example:' },
          ' a chat window opens with "Hello, I am the AI assistant of [company name], not a person."',
        ],
        [
          { strong: 'Training.' },
          ' The AI Act requires measures that support the ',
          { link: 'AI literacy', href: '/ai-glossary#ai-literacy' },
          " of staff, but sets neither a form of training nor a level of knowledge. The European Commission says no certificate is needed and organisations can keep an internal record. Training is good practice: Lithuania's Communications Regulatory Authority (RRT) advises organising it, and NKSC suggests repeating it at least once a year. ",
          { em: 'Example:' },
          ' a 45-minute session in which the team tries its own task, finds one AI mistake and goes over the data rules.',
        ],
        [
          { strong: 'Mistakes and incidents.' },
          " A personal data breach that may put people's rights and freedoms at risk must be reported to the data protection authority, where feasible within 72 hours of the company becoming aware of it (GDPR, Article 33). So people should not be afraid to speak up at once. ",
          { em: 'Example:' },
          ' an employee uploads a customer list to a personal account by mistake and tells the responsible person within the hour. The file is deleted, and the company assesses whether to notify the authority.',
        ],
        [
          { strong: 'Access and control.' },
          ' Access rights and control measures are among the things NKSC suggests covering. If you do not log usage, delete the sentences about logging. If you do, you must tell employees the purpose, the legal basis, how long you keep the data and what rights they have (GDPR, Article 13). ',
          { em: 'Example:' },
          ' when someone leaves the company, their AI accounts are closed on the same day as their email.',
        ],
        [
          { strong: 'Review.' },
          ' Tools and their terms change, and an outdated list protects nobody. ',
          { em: 'Example:' },
          ' after an update, the translation program gains an assistant that reads all open files. The review decides whether to keep that feature.',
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
          { strong: 'Contracts with clients.' },
          " Check whether your confidentiality agreements allow a client's material to go into AI tools. If they do not, write that into rule 3.",
        ],
        [
          { strong: 'Copyright.' },
          " If you produce advertising, design or software, add a rule on checking that AI-made content does not infringe other people's rights.",
        ],
        [
          { strong: 'Contractors.' },
          ' The policy covers employees. If freelancers also work for you, put the same rules into their contracts.',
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
        "Article 206 of Lithuania's Labour Code lists the internal documents on which an employer must inform and consult the works council before approving them. They include rules on using information and communication technologies and on monitoring and control of employees at the workplace, and AI tools are such technologies. The duty applies when the company employs 20 or more people on average; only those employed for longer than three months are counted (Article 22).",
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
          ' Start within 3 working days. Consultations last at least 5 working days, and the council can submit written proposals within 15 working days of the first day of consultations (Article 204), unless you agree otherwise. So allow about a month between informing the council and approval.',
        ],
        [
          { strong: 'Approve and publish' },
          ' the policy in the ways usual in the company (Article 3). Have each new employee confirm by signature that they have read it, before they start work (Article 42).',
        ],
        [{ strong: 'When you change the policy, repeat all of this.' }, ' Article 206 also applies to amendments.'],
      ],
    },
    {
      type: 'p',
      content: [
        "With 20 or more employees on average, a works council must be formed on the employer's initiative, unless a trade union with more than a third of the employees as members performs its functions (Article 169). If there is no council yet, inform the trade union active in the company; if there is no union either, first appoint the commission that runs the works council election (Article 171). Do not skip this step: within two months of learning of a breach, the council or the trade union can start a labour dispute, and the body that hears it can annul the employer's decision (Article 209). Article 206 does not apply to smaller companies, but they too must publish the policy.",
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
        "From 1 January 2027, a new Article 27(4) of the Labour Code applies to employers that organise the work of employees with automated monitoring or decision-making systems, for example a program that assigns tasks or assesses performance by itself. The rules for digital labour platforms then apply to them too, with the necessary changes: inform employees and their representatives in writing, do not process data on, for example, emotional state or private conversations, carry out a data protection impact assessment, ensure human oversight, explain decisions and review them at the employee's request. That is why rule 5 asks for a separate decision on such AI. As we understand it, the provision does not apply to a writing or translation assistant that employees use for their own tasks.",
      ],
    },
    {
      type: 'h2',
      id: 'the-list-of-approved-ai-tools-how-to-build-and-keep-it',
      text: 'The list of approved AI tools: how to build and keep it',
    },
    {
      type: 'p',
      content: [
        'The policy works only with a list that is easy to find and understand. The register in the 2024 NKSC guidelines has three columns: the tool, its owner in the organisation and whether it is meant for confidential information. We suggest adding the purpose, the allowed data and a review date, for example:',
      ],
    },
    {
      type: 'table',
      caption: 'Example of a list of approved AI tools',
      head: ['Tool', 'What we use it for', 'Who is responsible', 'Which data may go in', 'Reviewed'],
      rows: [
        ['Chat assistant (company account)', 'Drafts and summaries', 'IT manager', 'Public and internal', '[date]'],
        ['Translation program', 'Letters and contracts', 'Office administrator', 'Public, internal and personal data', '[date]'],
        ['Meeting notes program', 'Internal meetings only', 'Sales manager', 'Internal, without customer data', '[date]'],
        ['Personal and free accounts', 'Not used for work', 'Every employee', 'None', '[date]'],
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
        [{ strong: 'Give every tool a responsible person' }, ' and note who may use it and which company systems it may be connected to.'],
        [
          { strong: "Check the vendor's terms:" },
          ' whether data is used to train models, how long it is kept and where it is processed. We compare the large vendors in our ',
          { link: 'article on data security', href: '/blog/data-security-for-ai' },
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
          ' with the vendor (GDPR, Article 28).',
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
    { type: 'h2', id: 'how-we-can-help', text: 'How we can help' },
    {
      type: 'p',
      content: [
        'Rules for using AI are part of our AI adoption and strategy service. With your team we set who approves what, which data may be used and how results are checked, and we train people to work with AI. Your lawyer or data protection officer owns the legal assessment. We also build custom AI solutions for companies in Lithuania and the EU: AI agents and automation, business process automation, document checking and data extraction, and AI products. We provide software engineering services too. See our ',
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
      'The AI use policy consists of ten rules, from approved tools and data to training, incidents, access and review.',
      'The employee who uses an AI result is responsible for it, so they check facts and figures against the original source.',
      'In Lithuania, the works council can demand consultations within 3 working days; they last at least 5 working days unless both sides agree otherwise.',
      'When AI itself writes to or speaks with a person, say so at the start, unless it is obvious (AI Act, Article 50).',
      'In the list of approved AI tools, note the purpose, responsible person, allowed data and review date of each tool.',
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
        question: 'Does the works council have to agree to the AI use policy?',
        answer: 'No. Article 206 of the Labour Code requires the employer to inform the works council and, if the council demands it, to consult it, but not to obtain its consent. The consultations aim for a solution that suits both sides, and the employer approves the policy.',
      },
      {
        question: 'May employees use a personal ChatGPT or other AI account for work?',
        answer: 'We suggest not allowing it. Personal accounts can have different data terms, and the company cannot see what goes into them or close them when someone leaves. Give people company accounts with model training on your data switched off.',
      },
      {
        question: 'Do employees have to sign that they have read the policy?',
        answer: 'In Lithuania, a new employee confirms by signature that they have read the rules of the workplace before starting work (Labour Code, Article 42). For everyone else, publish the policy in the ways usual in the company (Article 3). A signature or an email confirmation still helps if you later need to show that someone knew the rules.',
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
        title: 'Labour Code of the Republic of Lithuania, Articles 3, 22, 42, 169, 171, 204, 206 and 209, version in force from 1 November 2026, Register of Legal Acts (TAR), in Lithuanian',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/f6d686707e7011e6b969d7ae07280e89/asr',
      },
      {
        title: 'Law No. XV-1294 amending and supplementing the Labour Code (Article 27 and others), Seimas of the Republic of Lithuania, 1 December 2026, in Lithuanian',
        url: 'https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f8c2fcc0ef2611f19c7ded9c3cba75ff',
      },
      {
        title: 'Regulation (EU) 2024/1689 (Artificial Intelligence Act), Articles 4 and 50 and Annex III, consolidated text as amended by Regulation (EU) 2026/1744, version of 27 July 2026, EUR-Lex',
        url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27',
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
        title: 'Regulation (EU) 2016/679 (General Data Protection Regulation), Articles 5, 13, 22, 28 and 33, Official Journal of the European Union, 4 May 2016',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      },
    ],
  },
};

export default content;

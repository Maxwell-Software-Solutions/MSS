import type { AiPostContent } from '../../types';

/**
 * English text of /blog/ai-adoption-lithuania, an original data post written on 11 Dec 2026 from official tables
 * downloaded the same day: Eurostat isoc_eb_ai (updated 15 June 2026) and isoc_eb_ain2 (updated 10 December 2026),
 * Statistics Lithuania S4R178 and S4R179 (updated 14 October 2026). Every figure, with its table code, filters,
 * unit, year and query address, is listed in marketing/seo-2026-12/innov/data-study/SOURCES.md; the raw responses
 * are in data-study/raw/. Figures are rounded to one decimal place, half up. `keyPoints` (11 Dec 2026): main answers
 * from this text that "In short" does not give.
 */
const content: AiPostContent = {
  lang: 'en',
  title: 'AI Adoption in Lithuania: What the Statistics Show',
  intro: [
    [
      'More than a third of Lithuanian companies with 10 or more employees now use AI: in 2026, 34.7% used at least one AI technology, up from 21.3% in 2025 and 8.8% in 2024, according to Statistics Lithuania. In 2025, the latest year with figures for every EU country, Lithuania was slightly above the EU as a whole (21.3% against 20.0%), ahead of Latvia and Poland, just behind Estonia and well behind Finland.',
    ],
    [
      'We downloaded the official tables from Eurostat and Statistics Lithuania to see where Lithuanian companies stand, which companies use AI, what they use it for and what holds the others back. At the end we explain what the numbers suggest for a company deciding where to start, and how we worked with the data.',
    ],
  ],
  summary: {
    label: 'In short',
    items: [
      [
        'In 2026, 34.7% of Lithuanian companies with 10 or more employees used AI, up from 8.8% in 2024, according to Statistics Lithuania.',
      ],
      [
        'In 2025, Lithuania (21.3%) was slightly above the EU (20.0%), close to Estonia (23.4%), ahead of Latvia (12.2%) and Poland (8.4%) and behind Finland (37.8%), according to Eurostat.',
      ],
      [
        'Size matters: in 2026, AI was used by 30.8% of small Lithuanian companies (10 to 49 employees), 46.7% of medium-sized ones and 71.6% of large ones.',
      ],
      [
        'Text comes first: analysing written language was the most used AI technology in 2026 (27.6% of companies). In 2025, Lithuanian companies using AI used it most for marketing or sales, business administration and finance.',
      ],
      [
        'A lack of expertise was the most common reason for not using AI among Lithuanian companies that had considered it (73.6% in 2024), so a first project should build skills as well as results.',
      ],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'lithuania-compared-with-the-eu-and-its-neighbours',
      text: 'Lithuania compared with the EU and its neighbours',
    },
    {
      type: 'p',
      content: [
        "In 2025, 21.3% of Lithuanian companies with 10 or more employees used at least one AI technology, against 20.0% for the EU as a whole. It was the first time in Eurostat's series, which starts in 2021, that Lithuania was above the EU figure. Lithuania's share rose by 12.5 percentage points in one year, the third-largest increase in the EU after Denmark and Finland, and the country moved from 20th to 12th place among the 27 EU countries.",
      ],
    },
    {
      type: 'barChart',
      id: 'chart-ai-use-2025',
      title: 'Companies using AI in 2025: Lithuania, the region and the EU',
      unit: '% of companies with 10 or more employees using at least one AI technology',
      head: ['Country', 'Share of companies (%)'],
      bars: [
        { label: 'Finland', value: 37.8, display: '37.8' },
        { label: 'Estonia', value: 23.4, display: '23.4' },
        { label: 'Lithuania', value: 21.3, display: '21.3', highlight: true },
        { label: 'EU (27 countries)', value: 20.0, display: '20.0' },
        { label: 'Latvia', value: 12.2, display: '12.2' },
        { label: 'Poland', value: 8.4, display: '8.4' },
      ],
      source: 'Source: Eurostat, table isoc_eb_ai (indicator E_AI_TANY, unit PC_ENT), 2025, updated 15 June 2026.',
    },
    {
      type: 'p',
      content: [
        'Among the neighbours, Estonia (23.4%) was slightly ahead of Lithuania, while Latvia (12.2%) and Poland (8.4%) were well behind. Finland (37.8%) was second in the EU after Denmark (42.0%), and the lowest share was in Romania (5.2%). The table shows how quickly the gap closed: the share of companies with 10 or more employees using at least one AI technology, in %.',
      ],
    },
    {
      type: 'table',
      caption: 'Share of companies with 10 or more employees using at least one AI technology, 2023 to 2025 (%)',
      head: ['Country', '2023', '2024', '2025'],
      rows: [
        ['Lithuania', '4.9', '8.8', '21.3'],
        ['EU (27 countries)', '8.1', '13.5', '20.0'],
        ['Estonia', '5.2', '13.9', '23.4'],
        ['Latvia', '4.5', '8.8', '12.2'],
        ['Poland', '3.7', '5.9', '8.4'],
        ['Finland', '15.1', '24.4', '37.8'],
      ],
    },
    {
      type: 'h2',
      id: 'more-than-a-third-of-lithuanian-companies-used-ai-in-2026',
      text: 'More than a third of Lithuanian companies used AI in 2026',
    },
    {
      type: 'p',
      content: [
        "Statistics Lithuania has already published Lithuania's 2026 figures: 34.7% of companies with 10 or more employees used at least one AI technology, and 25.2% used at least two. Eurostat had not yet published 2026 figures for the EU on 11 December 2026, so the comparison above uses 2025.",
      ],
    },
    {
      type: 'p',
      content: [
        'The larger the company, the more likely it is to use AI. The table shows the share of companies in each size class that used at least one AI technology, in %, with the EU for comparison.',
      ],
    },
    {
      type: 'table',
      caption: 'Share of companies using at least one AI technology, by company size: Lithuania 2024 to 2026 and EU 2025 (%)',
      head: ['Company size', '2024', '2025', '2026', 'EU 2025'],
      rows: [
        ['10 to 49 employees', '6.5', '18.1', '30.8', '17.0'],
        ['50 to 249 employees', '15.1', '30.4', '46.7', '30.4'],
        ['250 or more employees', '31.2', '51.8', '71.6', '55.0'],
        ['All companies with 10 or more employees', '8.8', '21.3', '34.7', '20.0'],
      ],
    },
    {
      type: 'p',
      content: [
        'Lithuania: Statistics Lithuania, indicator S4R178. EU: Eurostat, table isoc_eb_ai. In 2025, small Lithuanian companies were slightly ahead of small companies across the EU (18.1% against 17.0%), medium-sized companies were level (30.4%) and large companies were behind (51.8% against 55.0%). In 2026, fewer than one in three small Lithuanian companies used AI (30.8%), against more than seven in ten large ones (71.6%).',
      ],
    },
    { type: 'h2', id: 'which-ai-technologies-companies-use', text: 'Which AI technologies companies use' },
    {
      type: 'p',
      content: [
        'Work with text leads. In 2026, 27.6% of Lithuanian companies used AI to analyse written language (text mining) and 21.8% used it to generate pictures, video or sound. Generating pictures, video or sound was added to the survey in 2025.',
      ],
    },
    {
      type: 'barChart',
      id: 'chart-ai-technologies-2026',
      title: 'AI technologies used by Lithuanian companies in 2026',
      unit: '% of companies with 10 or more employees',
      head: ['AI technology', 'Share of companies (%)'],
      bars: [
        { label: 'Analysing written language (text mining)', value: 27.6, display: '27.6', highlight: true },
        { label: 'Generating pictures, video or sound', value: 21.8, display: '21.8' },
        { label: 'Automating workflows', value: 14.3, display: '14.3' },
        { label: 'Generating written or spoken language', value: 12.4, display: '12.4' },
        { label: 'Recognising objects or people in images', value: 7.0, display: '7.0' },
        { label: 'Speech recognition', value: 6.9, display: '6.9' },
        { label: 'Machine learning for data analysis', value: 6.4, display: '6.4' },
        { label: 'Machines that move on their own (robots, drones)', value: 3.6, display: '3.6' },
      ],
      source: 'Source: Statistics Lithuania (State Data Agency), indicator S4R178, 2026, updated 14 October 2026.',
    },
    {
      type: 'p',
      content: [
        'Compared with the EU in 2025, Lithuanian companies more often used AI to analyse written language (16.0% against 11.8%), automate workflows or assist decisions (8.7% against 5.4%) and recognise images (5.6% against 3.8%). They less often used it to generate written or spoken language (6.7% against 8.8%) or to recognise speech (4.3% against 7.2%).',
      ],
    },
    { type: 'h2', id: 'what-companies-use-ai-for', text: 'What companies use AI for' },
    {
      type: 'p',
      content: [
        'Among Lithuanian companies that used AI in 2025, the most common purposes were marketing or sales, business administration and accounting or finance. Compared with AI users across the EU, they more often used AI for finance, ICT security and logistics. The table shows the share of companies using AI that used it for each purpose in 2025, in %.',
      ],
    },
    {
      type: 'table',
      caption: 'Share of companies using AI that used it for each purpose, 2025 (%)',
      head: ['Purpose', 'Lithuania', 'EU'],
      rows: [
        ['Marketing or sales', '36.8', '34.7'],
        ['Business administration processes or management', '34.3', '31.0'],
        ['Accounting, controlling or finance management', '30.8', '23.1'],
        ['ICT security', '26.4', '19.8'],
        ['Research and development or innovation', '22.2', '19.1'],
        ['Production processes', '17.6', '20.8'],
        ['Logistics', '13.3', '6.1'],
      ],
    },
    { type: 'h2', id: 'ai-use-by-sector', text: 'AI use by sector' },
    {
      type: 'p',
      content: [
        'Information and communication companies use AI the most, in Lithuania as across the EU. Lithuania was clearly above the EU in administrative and support services, transport and storage, and construction, and below it in real estate and in accommodation and food services. The table shows the share of companies with 10 or more employees using AI in 2025, in %.',
      ],
    },
    {
      type: 'table',
      caption: 'Share of companies with 10 or more employees using AI, by sector, 2025 (%)',
      head: ['Sector', 'Lithuania', 'EU'],
      rows: [
        ['Information and communication', '60.2', '62.5'],
        ['Professional, scientific and technical activities', '37.7', '40.4'],
        ['Administrative and support services', '29.8', '19.9'],
        ['Transport and storage', '20.0', '11.2'],
        ['Manufacturing', '19.2', '17.3'],
        ['Wholesale and retail trade', '19.2', '18.6'],
        ['Real estate', '19.0', '24.8'],
        ['Construction', '16.8', '10.8'],
        ['Accommodation and food services', '8.0', '12.0'],
      ],
    },
    {
      type: 'h2',
      id: 'ready-made-tools-or-ai-built-for-the-company',
      text: 'Ready-made tools or AI built for the company',
    },
    {
      type: 'p',
      content: [
        'Buying a ready-made tool is the most common route. Among Lithuanian companies using AI in 2025, 45.7% used ready-to-use commercial software or systems and 30.0% used AI that outside providers had developed or modified. Fewer adapted software with their own staff: 27.5% modified open-source software and 24.5% modified commercial software, while 20.4% used AI developed by their own employees. A company can use more than one route.',
      ],
    },
    {
      type: 'p',
      content: [
        'Statistics Lithuania also gives these routes as a share of all companies with 10 or more employees. In 2026, 16.4% of companies used AI that outside providers had developed or modified for them under contract, and 4.9% used AI developed by their own employees. The 2026 survey asked this question in a new way, with no separate answer for ready-made commercial software. For 2026, Statistics Lithuania published only these two routes, and they are not directly comparable with the 2025 figures (6.4% and 4.4%).',
      ],
    },
    { type: 'h2', id: 'what-holds-companies-back', text: 'What holds companies back' },
    {
      type: 'p',
      content: [
        'The survey also asks companies that considered AI but did not use it why not. The latest Lithuanian figures are for 2024, so the EU figures below are for 2024 too. Lithuanian companies named the same main obstacle as companies across the EU, a lack of relevant expertise, but cited legal uncertainty, fit with existing systems and costs more often:',
      ],
    },
    {
      type: 'ul',
      items: [
        [{ strong: 'Lack of relevant expertise:' }, ' 73.6% in Lithuania, 70.9% in the EU.'],
        [{ strong: 'Unclear legal consequences:' }, ' 60.6% and 52.5%.'],
        [{ strong: 'Incompatibility with existing equipment, software or systems:' }, ' 55.3% and 41.4%.'],
        [{ strong: 'Costs that seemed too high:' }, ' 54.9% and 33.3%.'],
        [{ strong: 'Data protection and privacy concerns:' }, ' 54.4% and 48.8%.'],
        [{ strong: 'Availability or quality of the necessary data:' }, ' 47.6% and 44.4%.'],
      ],
    },
    {
      type: 'p',
      content: [
        'Many of the companies that do not use AI have considered it: in 2025, 20.6% of Lithuanian companies without AI had considered using it, against 14.2% in the EU.',
      ],
    },
    {
      type: 'h2',
      id: 'where-to-start-what-the-numbers-suggest',
      text: 'Where to start: what the numbers suggest',
    },
    {
      type: 'p',
      content: [
        'Statistics describe the market, not your company, but they point to a few practical lessons for a first AI project.',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Start where other companies start.' },
          ' Work with text is the most common use of AI in Lithuania. A first project that reads, sorts or drafts documents, emails and requests follows a path many companies have already tested. Our guide to ',
          { link: 'AI business process automation', href: '/blog/ai-business-process-automation' },
          ' explains how to choose and measure that first process.',
        ],
        [
          { strong: 'Company size is not a reason to wait.' },
          ' The share of small Lithuanian companies (10 to 49 employees) using AI rose from 6.5% in 2024 to 30.8% in 2026, and in 2025 it was slightly above the figure for small companies across the EU. One process with one owner is enough to start.',
        ],
        [
          { strong: 'Plan for skills from day one.' },
          ' A lack of expertise is the obstacle companies name most often. Train the people who will use the system and keep the first project small enough for the team to understand. See ',
          { link: 'working with AI', href: '/blog/working-with-ai' },
          '.',
        ],
        [
          { strong: 'Settle data and legal questions early.' },
          ' Legal uncertainty and data protection are among the most common concerns. Decide which data the system may use and who approves its output before you build. See ',
          { link: 'data security for AI', href: '/blog/data-security-for-ai' },
          '.',
        ],
        [
          { strong: 'Buy first, build where it pays.' },
          ' Ready-made software is the most common way companies get AI. A custom solution makes sense when the work is specific to your company, depends on your own data or has to connect to your systems, for example an ',
          { link: 'AI agent', href: '/blog/ai-agents-for-business' },
          ' that works in your CRM or ERP.',
        ],
        [
          { strong: 'Keep costs visible.' },
          ' Lithuanian companies that held back cited costs more often than companies across the EU. Record a baseline, run a small pilot and compare the results before you scale.',
        ],
      ],
    },
    { type: 'h2', id: 'source-and-method', text: 'Source and method' },
    {
      type: 'p',
      content: [
        'All figures are official statistics from the EU survey on ICT usage and e-commerce in enterprises, which national statistical offices run every year with a common model questionnaire. It covers companies with 10 or more employees and self-employed persons in manufacturing, energy and water supply, construction, trade, transport, accommodation and food, information and communication, real estate, professional and administrative services, and computer repair, without mining or the financial sector. The survey usually runs in the first half of the year; in 2025, 157,000 of the 1.53 million enterprises in the EU were surveyed.',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Tables:' },
          ' Eurostat isoc_eb_ai (AI by size class of enterprise, updated 15 June 2026) and isoc_eb_ain2 (AI by economic activity, updated 10 December 2026), and Statistics Lithuania indicators S4R178 and S4R179 (updated 14 October 2026). We downloaded them through the public data interfaces on 11 December 2026.',
        ],
        [
          { strong: 'Article and table:' },
          ' where the Statistics Explained article and the isoc_eb_ai table differ, we use the table (updated 15 June 2026). For example, the article gives the EU reasons for not using AI as 2025 figures, while the table gives the same values for 2024.',
        ],
        [
          { strong: 'Units:' },
          ' most figures are a share of all companies with 10 or more employees (Eurostat unit PC_ENT). Purposes and ways of getting AI are a share of companies that use AI (PC_ENT_AI_TANY), reasons for not using AI are a share of companies that considered AI but did not use it (PC_ENT_AI_EC), and the share that considered AI is a share of companies not using it (PC_ENT_AI_TX). Statistics Lithuania figures are a share of all companies with 10 or more employees.',
        ],
        [
          { strong: 'EU figure:' },
          " Eurostat's total for the 27 EU countries (EU27_2020), the share of all EU companies rather than an average of the country figures.",
        ],
        [
          { strong: 'Years and breaks:' },
          ' a year is the survey year. Statistics Lithuania marks 2023 as a break in its series, so our trend starts in 2023. From 2025 the list of AI technologies also includes generating pictures, video or sound, so 2025 and 2026 cover one more technology than earlier years. The question on ways of getting AI was worded differently in 2026: its 2026 figures are not directly comparable with earlier years.',
        ],
        [
          { strong: 'Rounding:' },
          " figures are rounded to one decimal place. Ranks and the 2024 to 2025 increase are calculated from Eurostat's unrounded values.",
        ],
        [
          { strong: 'Newer data:' },
          ' Eurostat had not published 2026 figures for the EU on 11 December 2026. Its article on AI use in enterprises is due for an update on 15 December 2026, so check its tables for newer figures after that date.',
        ],
      ],
    },
    { type: 'h2', id: 'how-we-can-help', text: 'How we can help' },
    {
      type: 'p',
      content: [
        'Maxwell Software Solutions builds custom AI solutions for companies in Lithuania and the EU: AI adoption and strategy, AI agents and automation, business process automation, document checking and data extraction, and AI products. We also offer software engineering services such as code audits, fractional CTO support and development. If you are deciding where AI could help first, see our ',
        { link: 'AI adoption and strategy services', href: '/services/ai-strategy' },
        ' or ',
        { link: 'contact us', href: '/contact' },
        ' to talk through one process.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Key points',
    items: [
      "Lithuania's share of companies using AI rose 12.5 percentage points from 2024 to 2025, the third-largest increase in the EU, according to Eurostat.",
      'By sector, information and communication companies lead: in 2025, 60.2% of them in Lithuania used AI, against 62.5% across the EU (Eurostat).',
      'Ready-made software is the most common way to get AI: in 2025, 45.7% of Lithuanian companies using AI used ready-to-use commercial software (Eurostat).',
      'In 2025, 20.6% of Lithuanian companies without AI had at some point considered it, against 14.2% across the EU (Eurostat).',
      'A good first AI project is a frequent, text-heavy process whose result a person can check quickly, such as sorting emails.',
    ],
  },
  faq: {
    heading: 'FAQ',
    items: [
      {
        question: 'How many companies in Lithuania use AI?',
        answer: 'In 2026, 34.7% of Lithuanian companies with 10 or more employees used at least one AI technology, according to Statistics Lithuania. The share was 21.3% in 2025 and 8.8% in 2024.',
      },
      {
        question: 'Is Lithuania ahead of or behind the EU in AI adoption?',
        answer: 'Slightly ahead. In 2025, the latest year with figures for all EU countries, 21.3% of Lithuanian companies with 10 or more employees used AI against 20.0% for the EU, which put Lithuania 12th of the 27 EU countries. Denmark (42.0%) and Finland (37.8%) were well ahead, Estonia (23.4%) was close, and Latvia (12.2%) and Poland (8.4%) were behind.',
      },
      {
        question: 'Which Lithuanian companies use AI the most?',
        answer: 'Large companies and information and communication companies. In 2026, 71.6% of Lithuanian companies with 250 or more employees used AI, against 30.8% of companies with 10 to 49 employees. In 2025, 60.2% of Lithuanian information and communication companies with 10 or more employees used AI.',
      },
      {
        question: 'What do Lithuanian companies use AI for?',
        answer: 'Mostly for work with text. Analysing written language was the most used AI technology in 2026 (27.6% of companies with 10 or more employees). Among companies using AI in 2025, the most common purposes were marketing or sales (36.8%), business administration processes or management (34.3%) and accounting, controlling or finance management (30.8%).',
      },
      {
        question: 'Where should a small company start with AI?',
        answer: 'With one frequent, text-heavy process that a person can check quickly, such as sorting emails or pulling data from documents. Record how long it takes today, run a small pilot and compare. Ready-made software is the most common way companies get AI; custom work makes sense where the process is specific to your company or needs your own data and systems.',
      },
    ],
  },
  sources: {
    heading: 'Sources',
    note: 'All figures were downloaded from the official tables on 11 December 2026.',
    items: [
      {
        title: 'Artificial intelligence by size class of enterprise (isoc_eb_ai), Eurostat, updated 15 June 2026',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/isoc_eb_ai/default/table',
      },
      {
        title: 'Artificial intelligence by NACE Rev. 2 activity (isoc_eb_ain2), Eurostat, updated 10 December 2026',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/isoc_eb_ain2/default/table',
      },
      {
        title: 'Use of artificial intelligence in enterprises, Eurostat Statistics Explained, data extracted December 2025',
        url: 'https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Use_of_artificial_intelligence_in_enterprises',
      },
      {
        title: 'ICT usage in enterprises (isoc_e), reference metadata, Eurostat, updated 11 December 2025',
        url: 'https://ec.europa.eu/eurostat/cache/metadata/en/isoc_e_esms.htm',
      },
      {
        title: 'Purposes of artificial intelligence software or systems usage in enterprises (S4R178), Official Statistics Portal, State Data Agency (Statistics Lithuania), updated 14 October 2026',
        url: 'https://osp.stat.gov.lt/en/statistiniu-rodikliu-analize?indicator=S4R178',
      },
      {
        title: 'Enterprises using artificial intelligence software or systems: method of acquisition (S4R179), Official Statistics Portal, State Data Agency (Statistics Lithuania), updated 14 October 2026',
        url: 'https://osp.stat.gov.lt/en/statistiniu-rodikliu-analize?indicator=S4R179',
      },
      {
        title: 'Commission Implementing Regulation (EU) 2025/1310, technical specifications for ICT usage and e-commerce, reference year 2026, EUR-Lex',
        url: 'https://eur-lex.europa.eu/eli/reg_impl/2025/1310/oj/eng',
      },
    ],
  },
};

export default content;

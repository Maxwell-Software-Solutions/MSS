import type { AiPostContent } from '../../types';

/**
 * English text of /blog/ai-adoption-lithuania, an original data post first published on 11 Dec 2026 and rewritten on
 * 17 Dec 2026 around survey year 2026, which Eurostat published on 15 Dec 2026 in new tables (isoc_e_aits, isoc_e_aitn,
 * isoc_e_aips, isoc_e_aias, isoc_e_airnus). Figures are the one-decimal values those tables show, earlier years
 * included; ../ai-adoption-lithuania.data.json holds them and adoption-data.test.ts compares the text with it. Table
 * codes, queries, raw responses and what changed between survey years: projects/mss-site-seo/data-study/SOURCES.md.
 * One rule for comparisons: a lead or a lag is named only where it is larger than the survey's margin of error
 * (`margins` in the same file): level with Estonia, at the edge of a real lead over the EU, and of the sectors only
 * manufacturing and construction.
 * The H2 ids of 11 Dec stay, so links to a section keep working; #stands-out is linked from the press material.
 */
const content: AiPostContent = {
  lang: 'en',
  title: 'AI Adoption in Lithuania 2026: What the Statistics Show',
  intro: [
    [
      'In 2026, 34.7% of Lithuanian companies with 10 or more employees used AI, against 32.5% in the EU, according to Eurostat. Eurostat published these figures, for every EU country, on 15 December 2026. In 2025 the shares were 21.3% in Lithuania and 19.9% in the EU. Lithuania ranks 11th of the 27 EU countries: level with Estonia (34.1%), well ahead of Latvia (18.5%) and Poland (17.5%), and well behind Finland (55.1%). Its lead over the EU is small: 2.2 percentage points, and in a sample survey a gap of up to about 2 points can be chance.',
    ],
    [
      'This article shows where Lithuanian companies stand, what they use AI for and what holds the others back, and ends with advice on where to start. The ',
      { link: 'data file (CSV)', href: '/data/ai-adoption-lithuania-eu.csv' },
      ' and the chart of all 27 countries are free to reuse.',
    ],
  ],
  summary: {
    label: 'In short',
    items: [
      [
        'More than a third of Lithuanian companies with 10 or more employees use AI: 34.7% in 2026 (EU: 32.5%), up from 21.3% in 2025 and 8.8% in 2024 (Eurostat).',
      ],
      [
        'Lithuania stands out for AI built by others: in 2026, 47.2% of its companies using AI had it developed by outside providers, the third-highest share in the EU, and 57.7% used open-source AI software, the second-highest (Eurostat).',
      ],
      [
        'Size matters: in 2026, AI was used by 30.8% of small Lithuanian companies (10 to 49 employees), 46.7% of medium-sized ones and 71.6% of large ones.',
      ],
      [
        'Text comes first: analysing written language was the most used AI technology in 2026 (27.6% of companies in Lithuania, 20.7% across the EU).',
      ],
      [
        'A lack of expertise was the most common reason for not using AI among Lithuanian companies that had considered it (73.6% in 2024, the latest figure), so a first project should build skills as well as results.',
      ],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'lithuania-compared-with-the-eu-and-its-neighbours',
      text: 'Lithuania compared with the EU and the region',
    },
    {
      type: 'p',
      content: [
        "Until 2024 Lithuania was below the EU figure (Eurostat's series starts in 2021). Since 2025 it has been above it, by 1.4 percentage points that year and by 2.2 in 2026: the first gap is inside the survey's margin of error, the second at its edge. In one year Lithuania's share rose by 13.4 percentage points and the EU's by 12.6 points. Among the 27 EU countries, Lithuania moved from 20th place in 2024 to 12th in 2025 and 11th in 2026.",
      ],
    },
    {
      type: 'barChart',
      id: 'chart-ai-use-2026',
      title: 'Companies using AI in 2026: Lithuania, the region and the EU',
      unit: '% of companies with 10 or more employees using at least one AI technology',
      head: ['Country', 'Share of companies (%)'],
      bars: [
        { label: 'Finland', value: 55.1, display: '55.1' },
        { label: 'Lithuania', value: 34.7, display: '34.7', highlight: true },
        { label: 'Estonia', value: 34.1, display: '34.1' },
        { label: 'EU (27 countries)', value: 32.5, display: '32.5' },
        { label: 'Latvia', value: 18.5, display: '18.5' },
        { label: 'Poland', value: 17.5, display: '17.5' },
      ],
      source: 'Source: Eurostat, table isoc_e_aits (any AI technology, unit PC_ENT), 2026, updated 15 December 2026.',
    },
    {
      type: 'p',
      content: [
        "In the region, Lithuania is level with Estonia (34.1%): the gap of 0.6 percentage points is well inside the survey's margin of error. In 2024 and 2025 Estonia had the higher share. Latvia and Poland have about half of Lithuania's share. Finland is third in the EU after Denmark and the Netherlands (both 58.8%), and the lowest share is in Romania (12.0%). The table shows how the shares have changed, in %.",
      ],
    },
    {
      type: 'table',
      caption: 'Share of companies with 10 or more employees using at least one AI technology, 2024 to 2026 (%)',
      head: ['Country', '2024', '2025', '2026'],
      rows: [
        ['Lithuania', '8.8', '21.3', '34.7'],
        ['EU (27 countries)', '13.5', '19.9', '32.5'],
        ['Estonia', '13.9', '23.4', '34.1'],
        ['Latvia', '8.8', '12.2', '18.5'],
        ['Poland', '5.9', '8.4', '17.5'],
        ['Finland', '24.4', '37.8', '55.1'],
      ],
    },
    {
      type: 'p',
      content: [
        'The 2026 figures can be compared with 2025: companies answered the same question about the same AI technologies, and Eurostat publishes the years as one series. Read the jump from 2024 to 2025 with more care: in 2025 the survey added AI that generates pictures, video or sound to its list and widened the item on generating text and speech to program code, so part of that rise may come from the longer list.',
      ],
    },
    {
      type: 'image',
      id: 'eu-chart',
      src: '/images/blog/ai/companies-using-ai-2026-eu-countries.webp',
      width: 1600,
      height: 900,
      alt: 'Bar chart of companies using AI in 2026 in the 27 EU countries: Denmark and the Netherlands 58.8%, Finland 55.1%, Lithuania 34.7% in 11th place, EU 32.5%, Romania lowest at 12.0%',
      caption:
        'Companies using AI in 2026, by EU country. Source: Eurostat, table isoc_e_aits, updated 15 December 2026. The chart is free to reuse under CC BY 4.0. Credit: Eurostat data, chart by Maxwell Software Solutions. A link is welcome, not required.',
      table: {
        head: ['Country', 'Share of companies (%)'],
        rows: [
          ['Denmark', '58.8'],
          ['Netherlands', '58.8'],
          ['Finland', '55.1'],
          ['Belgium', '50.3'],
          ['Luxembourg', '49.8'],
          ['Sweden', '48.9'],
          ['Austria', '48.1'],
          ['Slovenia', '37.8'],
          ['Germany', '36.9'],
          ['Czechia', '35.4'],
          ['Lithuania', '34.7'],
          ['Estonia', '34.1'],
          ['Spain', '33.0'],
          ['EU (27 countries)', '32.5'],
          ['Malta', '31.9'],
          ['France', '31.3'],
          ['Italy', '29.5'],
          ['Ireland', '29.4'],
          ['Slovakia', '28.1'],
          ['Croatia', '23.9'],
          ['Cyprus', '20.2'],
          ['Portugal', '19.6'],
          ['Latvia', '18.5'],
          ['Greece', '18.4'],
          ['Hungary', '17.5'],
          ['Poland', '17.5'],
          ['Bulgaria', '17.2'],
          ['Romania', '12.0'],
        ],
      },
    },
    { type: 'h2', id: 'stands-out', text: 'Where Lithuania stands out' },
    {
      type: 'p',
      content: [
        'For AI use as a whole Lithuania is close to the EU figure, but in 2026 a few things set it apart. Among its companies using AI, 47.2% use AI that outside providers developed for them, the third-highest share in the EU after Denmark (58.2%) and the Netherlands (52.3%), and 57.7% use open-source AI software, second only to Czechia (64.2%). Among all companies with 10 or more employees, 14.3% use AI to automate workflows or assist decisions, the fifth-highest share in the EU.',
      ],
    },
    {
      type: 'table',
      caption: 'Where Lithuania stands out and where it is below the EU, companies with 10 or more employees, 2026 (%)',
      head: ['What companies use', 'Lithuania', 'EU', 'EU rank'],
      rows: [
        ['AI developed by outside providers, % of companies using AI', '47.2', '30.8', '3rd'],
        ['Open-source AI software, % of companies using AI', '57.7', '39.6', '2nd'],
        ['AI that automates workflows or assists decisions, % of all companies', '14.3', '9.1', '5th'],
        ['Speech recognition, % of all companies', '6.9', '12.1', '19th'],
        ['AI that generates text, speech or code, % of all companies', '12.4', '15.2', '17th'],
      ],
    },
    {
      type: 'p',
      content: [
        'The weaker spots are speech recognition (19th), machine learning for data analysis (18th) and generating text, speech or code (17th), all in the lower half of the 27 countries.',
      ],
    },
    {
      type: 'p',
      content: [
        'What this means for a company buying AI: working with an outside provider is a common route in Lithuania, so agree early who will own, maintain and update what is built. Source: Eurostat, tables isoc_e_aias and isoc_e_aits.',
      ],
    },
    {
      type: 'h2',
      id: 'more-than-a-third-of-lithuanian-companies-used-ai-in-2026',
      text: 'AI use by company size',
    },
    {
      type: 'p',
      content: [
        "The total hides wide differences. The larger the company, the more likely it is to use AI: in 2026, fewer than one in three small Lithuanian companies used it (30.8%), against more than seven in ten large ones (71.6%). In every size class Lithuania is level with the EU: the gaps are 2 points or less, inside the survey's margin of error. The table shows the Lithuanian share in each size class, in %, with the EU for comparison.",
      ],
    },
    {
      type: 'table',
      caption: 'Share of companies using at least one AI technology, by company size: Lithuania 2024 to 2026 and EU 2026 (%)',
      head: ['Company size', '2024', '2025', '2026', 'EU 2026'],
      rows: [
        ['10 to 49 employees', '6.5', '18.1', '30.8', '28.8'],
        ['50 to 249 employees', '15.1', '30.4', '46.7', '46.4'],
        ['250 or more employees', '31.2', '51.8', '71.6', '70.8'],
        ['All companies with 10 or more employees', '8.8', '21.3', '34.7', '32.5'],
      ],
    },
    {
      type: 'p',
      content: [
        'Many companies use more than one kind of AI: 25.2% of Lithuanian companies with 10 or more employees used at least two AI technologies, against 22.6% across the EU. Statistics Lithuania, which runs the survey in the country, publishes the same Lithuanian figures (indicator S4R178).',
      ],
    },
    { type: 'h2', id: 'which-ai-technologies-companies-use', text: 'Which AI technologies companies use' },
    {
      type: 'p',
      content: [
        'Work with text leads. In 2026, 27.6% of Lithuanian companies with 10 or more employees used AI to analyse written language (text mining), against 20.7% across the EU, and 21.8% used it to generate pictures, video or sound, against 18.6%.',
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
        { label: 'Automating workflows or assisting decisions', value: 14.3, display: '14.3' },
        { label: 'Generating text, speech or code', value: 12.4, display: '12.4' },
        { label: 'Recognising objects or people in images', value: 7.0, display: '7.0' },
        { label: 'Speech recognition', value: 6.9, display: '6.9' },
        { label: 'Machine learning for data analysis', value: 6.4, display: '6.4' },
        { label: 'Machines that move on their own (robots, drones)', value: 3.6, display: '3.6' },
      ],
      source: 'Source: Eurostat, table isoc_e_aits (unit PC_ENT), 2026, updated 15 December 2026.',
    },
    {
      type: 'p',
      content: [
        "Lithuania is level with the EU in recognising objects or people in images (7.0% against 6.4%). Machines that move on their own are rare everywhere, but Lithuania's share is twice the EU figure (3.6% against 1.7%) and the third-highest in the EU. Machine learning for data analysis is slightly less common than across the EU (6.4% against 7.7%).",
      ],
    },
    { type: 'h2', id: 'what-companies-use-ai-for', text: 'What companies use AI for' },
    {
      type: 'p',
      content: [
        'In 2025, the latest year with Lithuanian figures, companies using AI used it most for marketing or sales, business administration and accounting or finance. Compared with AI users across the EU, they more often used AI for finance, ICT security and logistics. The question was optional in 2026, and no Lithuanian figures were published. The table shows the share of companies using AI that used it for each purpose, in %.',
      ],
    },
    {
      type: 'table',
      caption: 'Share of companies using AI that used it for each purpose, 2025 (%)',
      head: ['Purpose', 'Lithuania 2025', 'EU 2025'],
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
    {
      type: 'p',
      content: [
        'In the EU figures for 2026 the same two purposes lead: marketing or sales (41.2%) and business administration (40.0%). They cover fewer countries than the 2025 figures, because only 18 of the 27 have 2026 results.',
      ],
    },
    { type: 'h2', id: 'ai-use-by-sector', text: 'AI use by sector' },
    {
      type: 'p',
      content: [
        'Telecommunication and IT companies use AI the most, in Lithuania (79.4%) as across the EU (78.8%), followed by publishing and broadcasting and by professional services. Lithuania is above the EU in manufacturing (34.7% against 29.7%) and construction (31.1% against 22.8%). In the other sectors the gap is within the survey\'s margin of error, because Lithuanian sector figures rest on small samples.',
      ],
    },
    {
      type: 'p',
      content: [
        'The 2026 survey uses a new classification of sectors, NACE Rev. 2.1, which splits the former information and communication sector in two, so the table shows 2026 only. It gives the share of companies with 10 or more employees using AI, in %. Energy and water supply (32.2% in Lithuania, 31.3% in the EU) and computer repair, for which there is no reliable Lithuanian figure, are not in the table.',
      ],
    },
    {
      type: 'table',
      caption: 'Share of companies with 10 or more employees using AI, by sector (NACE Rev. 2.1), 2026 (%)',
      head: ['Sector (NACE Rev. 2.1 section)', 'Lithuania', 'EU'],
      rows: [
        [
          'Telecommunication, computer programming, consulting, computing infrastructure and other information service activities (K)',
          '79.4',
          '78.8',
        ],
        ['Publishing, broadcasting, and content production and distribution activities (J)', '64.3', '70.7'],
        ['Professional, scientific and technical activities (N)', '64.0', '57.3'],
        ['Real estate activities (M)', '39.8', '37.2'],
        ['Administrative and support service activities (O)', '38.9', '31.7'],
        ['Manufacturing (C)', '34.7', '29.7'],
        ['Wholesale and retail trade (G)', '34.5', '32.1'],
        ['Construction (F)', '31.1', '22.8'],
        ['Transportation and storage (H)', '21.9', '21.6'],
        ['Accommodation and food service activities (I)', '19.2', '22.4'],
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
        'Ready-made software is the most common route. In 2026, 86.8% of Lithuanian companies using AI used closed-source AI software, such as ChatGPT, or open-source AI software, free of charge or for a fee. Many also use AI built for them: 47.2% had it developed by outside providers. The table shows each route as a share of companies using AI, in %. A company can use more than one.',
      ],
    },
    {
      type: 'table',
      caption: 'How companies using AI got it, 2026 (% of companies using AI)',
      head: ['Way of getting AI', 'Lithuania', 'EU'],
      rows: [
        ['Closed-source AI software, free or for a fee', '61.8', '64.1'],
        ['Open-source AI software, free or for a fee', '57.7', '39.6'],
        ['AI developed by outside providers', '47.2', '30.8'],
        ["AI developed by the company's own employees", '14.3', '17.8'],
      ],
    },
    {
      type: 'p',
      content: [
        'These figures cannot be compared with earlier years, because the answer options changed in 2026. Up to 2025 the survey asked about ready-made commercial software; now it asks about closed-source and open-source AI software, and separately whether that software was modified. Statistics Lithuania labels the outside-provider figure "developed or modified", so part of Lithuania\'s lead may come from how the question was asked.',
      ],
    },
    { type: 'h2', id: 'what-holds-companies-back', text: 'What holds companies back' },
    {
      type: 'p',
      content: [
        'Companies that considered AI but did not use it most often named a lack of relevant expertise, in Lithuania as across the EU. Lithuanian companies cited legal uncertainty, fit with existing systems and costs more often than companies across the EU. The question is optional, so the list shows 2024, the latest year for Lithuania, and its EU figures cover the 21 countries that reported, without France and Italy:',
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
        [{ strong: 'Availability or quality of the necessary data:' }, ' 47.5% and 44.4%.'],
      ],
    },
    {
      type: 'p',
      content: [
        'In the EU figures for 2026, which cover only the countries that reported on this question, a lack of expertise still comes first (67.4%), followed by concerns about data protection and privacy (55.0%) and unclear legal consequences (54.4%). About one in five Lithuanian companies without AI had considered using it: 20.6% in 2025, the latest year for Lithuania, against 14.2% in the EU (22 countries, without France).',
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
          ' Work with text is the most common use of AI in Lithuania. A first project that reads or sorts documents, emails and requests follows a path that more than a quarter of Lithuanian companies with 10 or more employees already take. Our guide to ',
          { link: 'AI business process automation', href: '/blog/ai-business-process-automation' },
          ' explains how to choose and measure that first process.',
        ],
        [
          { strong: 'Company size is not a reason to wait.' },
          ' Almost a third of small Lithuanian companies (10 to 49 employees) already use AI: 30.8% in 2026, against 28.8% across the EU. One process with one owner is enough to start.',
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
          ' Ready-made software is the most common way companies get AI, and nearly half of the companies using AI in Lithuania have it developed by an outside provider. A custom solution makes sense when the work is specific to your company, depends on your own data or has to connect to your systems, for example an ',
          { link: 'AI agent', href: '/blog/ai-agents-for-business' },
          ' that works in your CRM or ERP.',
        ],
        [
          { strong: 'Keep costs visible.' },
          ' Lithuanian companies that held back cited costs more often than companies across the EU. Record a baseline, run a ',
          { link: 'small pilot', href: '/ai-glossary#pilot' },
          ' and compare the results before you scale.',
        ],
      ],
    },
    { type: 'h2', id: 'source-and-method', text: 'Source and method' },
    {
      type: 'p',
      content: [
        { strong: 'Data file:' },
        ' ',
        {
          link: 'AI use by companies in Lithuania and the EU, 2021 to 2026 (CSV, 1,224 rows)',
          href: '/data/ai-adoption-lithuania-eu.csv',
        },
        ". Each row gives Eurostat's value, flag, codes, table and update date. Flag e means estimated by Eurostat, flag b a break in the time series. Commas separate the columns: if Excel shows everything in one column, open the file with Data > From Text/CSV.",
      ],
    },
    {
      type: 'p',
      content: [
        { strong: 'Reuse:' },
        " the figures are Eurostat's, free to reuse when Eurostat is named (see ",
        { link: 'its copyright notice', href: 'https://ec.europa.eu/eurostat/web/main/help/copyright-notice' },
        '). We chose the rows, named the columns and added the topic column, and did not change the values. Our selection and our chart of the 27 countries are free to reuse under ',
        { link: 'CC BY 4.0', href: 'https://creativecommons.org/licenses/by/4.0/' },
        '. Credit: Eurostat data, selection (or chart) by Maxwell Software Solutions. A link is welcome, not required. Eurostat and Statistics Lithuania are not responsible for our selection, translations or wording.',
      ],
    },
    {
      type: 'p',
      content: [
        'All figures are official statistics from the EU survey on ICT usage and e-commerce in enterprises, which national statistical offices run every year with a common model questionnaire. It covers companies with 10 or more employees and self-employed persons in manufacturing, energy and water supply, construction, trade, transport, accommodation and food, publishing and broadcasting, telecommunication and IT, real estate, professional and administrative services, and computer repair, without mining or the financial sector. Companies with fewer than 10 employees are not included in these figures. The survey usually runs in the first half of the year; in 2026, 173,000 of the 1.55 million EU enterprises of this size were surveyed.',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Tables:' },
          ' Eurostat isoc_e_aits (AI technologies by company size), isoc_e_aitn (by sector), isoc_e_aips (purposes), isoc_e_aias (ways of getting AI) and isoc_e_airnus (reasons for not using AI), all published on 15 December 2026 (the data file also has 12 rows from isoc_e_aims, AI software modified by the company or a provider), and Statistics Lithuania indicator S4R178 (updated 14 October 2026). We downloaded them through the public data interfaces on 17 December 2026. This article first appeared on 11 December 2026 with 2025 figures for the EU.',
        ],
        [
          { strong: 'Comparing 2026 with earlier years:' },
          " the total, the size classes and the AI technologies can be compared, and Eurostat does so itself. One small difference: up to 2025 the total included vehicle repair, which the survey no longer covers. Sectors follow a new classification (NACE Rev. 2.1) and Eurostat's sector figures for 2021 to 2025 are estimates, so we show sectors for 2026 only. The answer options on ways of getting AI are new in 2026.",
        ],
        [
          { strong: 'EU figure:' },
          " Eurostat's total for the 27 EU countries, the share of all EU companies rather than an average of the country figures. For optional questions (reasons for not using AI, companies that considered it and, in 2026, purposes) it covers only the countries that reported. For 2025 the table shows 19.9%; Eurostat's news release rounds the same figure to 20.0% (19.95% before rounding). In the same way the release gives 20.8% for analysing written language in 2026, where the table shows 20.7%.",
        ],
        [
          { strong: 'Units:' },
          ' most figures are a share of all companies with 10 or more employees (Eurostat unit PC_ENT). Purposes and ways of getting AI are a share of companies that use AI (PC_ENT_AI_TANY), reasons for not using AI are a share of companies that considered AI but did not use it (PC_ENT_AI_EC), and the share that considered AI is a share of companies not using it (PC_ENT_AI_TX).',
        ],
        [
          { strong: 'Small differences:' },
          ' the survey is a sample. For shares of about a third, Annex III of the ',
          {
            link: 'quality report for Lithuania',
            href: 'https://ec.europa.eu/eurostat/cache/metadata/EN/isoc_e_simsie_lt.htm',
          },
          ' gives a standard error of about 1 percentage point (2025 survey). In plain words, a gap of up to about 2 points between Lithuania and the EU can be chance, and up to about 3 points between two countries. So the lead over the EU (2.2 points) is at the edge of the margin, and a rank can move by a place or two. Sector figures are much less exact: the standard error is 1 to 2 points in manufacturing and 5 to 9 points in publishing and broadcasting.',
        ],
        [
          { strong: 'Rounding and ranks:' },
          " figures have one decimal place, as in Eurostat's tables, and changes are calculated from them. Lithuania and Latvia both show 8.8% for 2024, so Lithuania's place that year comes from the archived table isoc_eb_ai, which has two decimals.",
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
      'In the year to 2026, AI use grew by 13.4 percentage points in Lithuania and 12.6 points across the EU (companies with 10+ employees, Eurostat).',
      'Telecommunication and IT firms use AI the most: in 2026, 79.4% did so in Lithuania and 78.8% across the EU (10+ employees, Eurostat).',
      'In 2026, Lithuania ranked 11th in the EU for business AI use: level with Estonia, well ahead of Latvia and Poland, well behind Finland (Eurostat).',
      'In 2025, 20.6% of Lithuanian companies without AI (10+ employees) had at some point considered it, against 14.2% in 22 EU countries (Eurostat).',
      'A good first AI project is a frequent, text-heavy process whose result a person can check quickly, such as sorting emails.',
    ],
  },
  faq: {
    heading: 'FAQ',
    items: [
      {
        question: 'How many companies in Lithuania use AI?',
        answer: 'In 2026, 34.7% of Lithuanian companies with 10 or more employees used at least one AI technology, according to Eurostat and Statistics Lithuania. The share was 21.3% in 2025 and 8.8% in 2024. Companies with fewer than 10 employees are not included in these figures.',
      },
      {
        question: 'Is Lithuania ahead of or behind the EU in AI adoption?',
        answer: "Its share is slightly higher, but the lead is at the edge of the survey's margin of error. In 2026, 34.7% of Lithuanian companies with 10 or more employees used AI against 32.5% for the EU, which put Lithuania 11th of the 27 EU countries, according to Eurostat data. Denmark and the Netherlands (both 58.8%) and Finland (55.1%) were well ahead, Estonia (34.1%) was level with Lithuania, and Latvia (18.5%) and Poland (17.5%) were well behind.",
      },
      {
        question: 'Which Lithuanian companies use AI the most?',
        answer: 'Large companies, and telecommunication and IT companies. In 2026, 71.6% of Lithuanian companies with 250 or more employees used AI, against 30.8% of companies with 10 to 49 employees. In telecommunication, computer programming and other information services, 79.4% of companies with 10 or more employees used AI.',
      },
      {
        question: 'What do Lithuanian companies use AI for?',
        answer: 'Mostly for work with text. Analysing written language was the most used AI technology in 2026 (27.6% of companies with 10 or more employees). Among companies using AI in 2025, the latest year with Lithuanian figures on purposes, the most common ones were marketing or sales (36.8%), business administration processes or management (34.3%) and accounting, controlling or finance management (30.8%).',
      },
      {
        question: 'Where should a small company start with AI?',
        answer: 'With one frequent, text-heavy process that a person can check quickly, such as sorting emails or pulling data from documents. Record how long it takes today, run a small pilot and compare. Ready-made software is the most common way companies get AI; custom work makes sense where the process is specific to your company or needs your own data and systems.',
      },
    ],
  },
  sources: {
    heading: 'Sources',
    note: 'All figures were downloaded from the official tables on 17 December 2026.',
    items: [
      {
        title: 'Enterprises using AI technologies, by type of AI technology and size class (isoc_e_aits), Eurostat, updated 15 December 2026',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/isoc_e_aits/default/table',
      },
      {
        title: 'Enterprises using AI technologies, by type of AI technology and NACE Rev. 2.1 activity (isoc_e_aitn), Eurostat, updated 15 December 2026',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/isoc_e_aitn/default/table',
      },
      {
        title: 'Enterprises using AI technologies, by type of acquisition and size class (isoc_e_aias), Eurostat, updated 15 December 2026',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/isoc_e_aias/default/table',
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
        title: '1 in 3 EU businesses used AI in 2026, Eurostat, 15 December 2026',
        url: 'https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261215-2',
      },
      {
        title: 'Information note on the new ICT usage and e-commerce datasets, Eurostat, 10 December 2026 (PDF)',
        url: 'https://ec.europa.eu/eurostat/databrowser-backend/api/public/explanatory-notes/get/Info_note_ISOC_ENT_20261215.pdf',
      },
      {
        title: 'Use of artificial intelligence in enterprises, Eurostat Statistics Explained, data extracted December 2026',
        url: 'https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Use_of_artificial_intelligence_in_enterprises',
      },
      {
        title: 'ICT usage in enterprises (isoc_e), reference metadata, Eurostat, updated 15 December 2026',
        url: 'https://ec.europa.eu/eurostat/cache/metadata/en/isoc_e_esms.htm',
      },
      {
        title: 'Artificial intelligence by size class of enterprise (isoc_eb_ai), Eurostat, archived table with data up to 2025, updated 15 June 2026',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/isoc_eb_ai/default/table',
      },
      {
        title: 'Purposes of artificial intelligence software or systems usage in enterprises (S4R178), Official Statistics Portal, State Data Agency (Statistics Lithuania), updated 14 October 2026',
        url: 'https://osp.stat.gov.lt/en/statistiniu-rodikliu-analize?indicator=S4R178',
      },
      {
        title: 'Commission Implementing Regulation (EU) 2024/1883, technical specifications for ICT usage and e-commerce, reference year 2025, EUR-Lex',
        url: 'https://eur-lex.europa.eu/eli/reg_impl/2024/1883/oj/eng',
      },
      {
        title: 'Commission Implementing Regulation (EU) 2025/1310, technical specifications for ICT usage and e-commerce, reference year 2026, EUR-Lex',
        url: 'https://eur-lex.europa.eu/eli/reg_impl/2025/1310/oj/eng',
      },
    ],
  },
};

export default content;

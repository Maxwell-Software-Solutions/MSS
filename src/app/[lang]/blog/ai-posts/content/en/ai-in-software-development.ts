import type { AiPostContent } from '../../types';

/**
 * English text of /blog/ai-in-software-development, converted word for word on 10 Dec 2026 from the
 * fact-checked, native-reviewed Markdown marketing/seo-2026-12/content/posts/ai-in-software-development/en.md.
 * The Markdown holds the same text as this file, `keyPoints` included (added 11 Dec 2026: main answers from this text
 * that "In short" does not give); it was brought up to date with the later site changes on 18 Dec 2026.
 * 18 Dec 2026: what AI-assisted coding and vibe coding are (ENISA's definition and autonomy levels), AI across the
 * lifecycle (DORA 2025 task figures), two FAQ items, and links to the AI strategy and code audit services.
 */
const content: AiPostContent = {
  lang: 'en',
  title: 'AI in Software Development: Responsible AI-Assisted Coding for Teams',
  intro: [
    [
      'AI in software development pays off when AI coding assistants and agents get small, well-defined tasks with good context, and every change passes the same tests, review and security scanning as code written by people. As of December 2026, the research on speed is mixed and a large share of AI-generated code still fails security tests, so measure your own results and verify every change. A named developer stays responsible for every line that ships.',
    ],
  ],
  summary: {
    label: 'In short',
    items: [
      ['Give the assistant the context a new developer would need, including your security rules.'],
      ['Keep tasks small and let tests decide when a change is done.'],
      [
        "Review and scan AI-generated code like any other code, and check every new dependency: in Veracode's October 2026 tests of 18 models, about 38% of coding tasks still produced vulnerable code.",
      ],
      [
        "Measure before and after: in METR's 2025 trial, experienced developers took 19% longer when early-2025 AI tools were allowed, while believing AI had made them faster.",
      ],
      ['Keep one person accountable for each change: nobody merges code they cannot explain.'],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'what-is-ai-assisted-coding-assistants-agents-and-vibe-coding',
      text: 'What is AI-assisted coding? Assistants, agents and vibe coding',
    },
    {
      type: 'p',
      content: [
        'AI-assisted coding means using AI to write, change, explain, test and review code while a developer directs the work and stays responsible for the result. ENISA\'s draft advisory on AI-assisted software development describes the wider practice as "the use of AI systems to support software development activities": generating, modifying and explaining code, generating tests, suggesting or adding dependencies, writing configuration and preparing pull requests.',
      ],
    },
    {
      type: 'p',
      content: [
        'AI coding assistants suggest code, explain it and answer questions in the editor or a chat window. Coding agents go further: they plan a change, edit several files, run commands and tests, and prepare a pull request. The difference matters for risk, because an agent acts on your repository and tools by itself.',
      ],
    },
    {
      type: 'p',
      content: [
        'ENISA sets out three levels of autonomy. In developer-led assistance, the AI suggests or explains code while the developer stays closely involved in writing, selecting and integrating it. In agent-led development, the developer hands a bounded task to an agent, then reviews and verifies the changes. In goal-managed autonomous development, people set goals, constraints and acceptance criteria, and the AI plans, implements and tests much of the work itself. ENISA notes that the more autonomous forms may need controls beyond the scope of its advisory.',
      ],
    },
    {
      type: 'p',
      content: [
        'Vibe coding is something else. Andrej Karpathy coined the term in February 2025 for building software in which you "forget that the code even exists" and accept the AI\'s changes without reading them. Collins Dictionary made it its word of the year for 2025. The developer Simon Willison draws the line that matters for a business: if you reviewed and tested code an AI wrote and can explain how it works, "that\'s not vibe coding, it\'s software development". Vibe coding can be fine for a throwaway prototype. Code that touches customers, money or personal data needs the practices below.',
      ],
    },
    {
      type: 'h2',
      id: 'how-teams-use-ai-across-the-software-development-lifecycle',
      text: 'How teams use AI across the software development lifecycle',
    },
    {
      type: 'p',
      content: [
        "Adoption is now close to universal: Google's DORA 2025 survey of nearly 5,000 technology professionals found that 90% use AI at work and that AI users spent a median of two hours of their most recent workday with it, yet 30% report little or no trust in AI-generated code.",
      ],
    },
    {
      type: 'p',
      content: [
        'AI now reaches well beyond writing code. In the same survey, these were the shares of respondents using AI for a task, counting only those whose work includes it:',
      ],
    },
    {
      type: 'table',
      head: ['Stage', 'Share using AI (DORA 2025)', 'Where AI helps', 'What stays with people'],
      rows: [
        [
          'Requirements and planning',
          'Analysing requirements 49%, creating specifications 56%',
          'Drafting specifications and user stories from notes, listing open questions',
          'Deciding what to build and approving the specification',
        ],
        [
          'Writing and changing code',
          'Writing new code 71%, modifying existing code 66%',
          'First drafts, boilerplate, the same change across many files',
          'Reviewing every change and owning what is merged',
        ],
        [
          'Testing and debugging',
          'Creating test cases 62%, debugging 59%',
          'Tests for existing code, reproducing and explaining bugs',
          'Choosing what must be tested and checking that each test can fail',
        ],
        [
          'Code review and security',
          'Code review 56%, security analysis 51%',
          'A first review pass, explaining scanner findings',
          'Approving the merge and deciding which risks to accept',
        ],
        [
          'Deployment and operations',
          "Not in DORA's task list",
          'Drafting pipeline and infrastructure configuration, summarising logs and alerts',
          'Approving deployments and production access',
        ],
        [
          'Documentation',
          'Writing documentation 64%',
          'Drafts of documentation and release notes',
          'Checking that the text matches the code',
        ],
        [
          'Maintenance',
          'Maintaining legacy code 55%',
          'Explaining unfamiliar code, proposing refactorings',
          'Making sure untested code gets tests before it changes',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        "In Stack Overflow's 2026 Developer Survey, the most common tasks respondents used AI or AI agents for were generating code in a familiar area (69%), debugging, troubleshooting or refactoring code (64%), answering straightforward technical questions (59%) and writing or improving tests (58%).",
      ],
    },
    {
      type: 'p',
      content: [
        "Agents are taking on longer work quickly. METR's November 2026 update estimates that the length of tasks frontier AI agents can complete half of the time, measured by how long the task takes a skilled person, is doubling roughly every 3.6 months. The same update found that on tasks that require choices without clear feedback, agents appear to have worse judgement than human experts. For a development team, the practical rule follows: give agents work whose result a test or a reviewer can check.",
      ],
    },
    {
      type: 'h2',
      id: 'what-the-data-says-about-productivity-quality-and-security',
      text: 'What the data says about productivity, quality and security',
    },
    {
      type: 'p',
      content: ['Speed gains depend on the task and the setting, and quality does not improve by itself.'],
    },
    { type: 'h3', id: 'productivity-measure-do-not-assume', text: 'Productivity: measure, do not assume' },
    {
      type: 'p',
      content: [
        "Early results looked very positive. In a 2022 experiment by researchers from GitHub, Microsoft Research and MIT, developers with GitHub Copilot finished one task, writing an HTTP server in JavaScript, 55.8% faster than a control group. That was a single task, a vendor-affiliated study and a tool from before Copilot's general release.",
      ],
    },
    {
      type: 'p',
      content: [
        'Mature projects tell a different story. In a 2025 randomised trial by METR, 16 experienced open-source developers worked on 246 real issues in large projects they had contributed to for years, and each issue was randomly assigned to allow or disallow AI. With early-2025 tools, mainly Cursor Pro with Claude 3.5 and 3.7 Sonnet, they took 19% longer on issues where AI was allowed. They had expected a 24% speedup and afterwards still believed AI had made them 20% faster. METR now marks these results as out of date.',
      ],
    },
    {
      type: 'p',
      content: [
        'METR\'s follow-up, started in August 2025 with 57 developers and more than 800 tasks, pointed to shorter task times with newer tools, but its uncertainty ranges still include a slowdown. METR calls the new data "an unreliable signal", mainly because many developers declined to take part if it meant working without AI. The lesson from both studies: how fast a developer feels is not a measurement, so count results in your own team.',
      ],
    },
    {
      type: 'p',
      content: [
        'At team level, DORA calls AI "an amplifier": it magnifies the strengths of high-performing organisations and the problems of struggling ones. In DORA\'s 2024 research, every 25% increase in AI adoption was linked to an estimated 1.5% drop in delivery throughput and a 7.2% drop in delivery stability. In 2025 the throughput link turned positive, but higher adoption was still linked to more delivery instability.',
      ],
    },
    {
      type: 'p',
      content: [
        'DORA\'s 2026 ROI report advises measuring a baseline before rollout and expecting a "J-curve", which it describes as "a temporary productivity dip and period of instability" early in adoption. One cause it names is the "verification tax": the time developers spend reviewing generated code, made larger by the extra volume of code. DORA tells organisations to budget for this dip up front. Our guide to ',
        { link: 'working with AI', href: '/blog/working-with-ai' },
        ' covers how to tell whether AI is helping.',
      ],
    },
    {
      type: 'h3',
      id: 'quality-and-security-verify-everything',
      text: 'Quality and security: verify everything',
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Vulnerable code.' },
          " Veracode's October 2026 tests of 18 models in Python, C#, JavaScript and Java found an average security pass rate of 62%, up from 56%, so about 38% of tasks still produced vulnerable code. Java scored lowest (31%), and of the four weakness types tested, log injection (13%) and cross-site scripting (18%) had the lowest pass rates. The tasks carried no security-specific guidance. This is vendor research: Veracode sells code scanning.",
        ],
        [
          { strong: 'Correct is not secure.' },
          ' In SusVibes, a peer-reviewed benchmark (ICML 2026) of 186 feature requests from real open-source projects, a coding agent (SWE-Agent with Claude 4 Sonnet) produced functionally correct solutions 57% of the time but secure ones only 11.8% of the time. Adding vulnerability hints to the request did not fix this. ENISA\'s draft advisory puts it plainly: "functional correctness should not be confused with security".',
        ],
        [
          { strong: 'Invented packages.' },
          ' A USENIX Security 2025 study of 576,000 code samples from 16 models tested in 2024 found that at least 5.2% of packages suggested by commercial models and 21.7% of those from open-source models did not exist. Attackers can register such names with malicious code, an attack known as "slopsquatting". A preprint replication on five 2026 frontier models found 3.6% to 5.0% of package mentions invented, and one invented name was registered with malware after the study\'s runs.',
        ],
        [
          { strong: 'False confidence.' },
          " In a user study published at ACM CCS 2023, participants with an AI code assistant wrote significantly less secure code than those without one, and were more likely to believe their code was secure. The study used a 2022 model, so read it for the overconfidence effect, not for today's error rates.",
        ],
      ],
    },
    { type: 'h2', id: 'which-tasks-suit-ai-coding-assistants', text: 'Which tasks suit AI coding assistants' },
    {
      type: 'p',
      content: [
        'AI coding assistants suit tasks that a developer can check faster than they could write them. A starting map:',
      ],
    },
    {
      type: 'table',
      head: ['Task', 'Fit for AI', 'How to check it'],
      rows: [
        [
          'Unit tests for existing code',
          'Good first task',
          'Review the cases the tests miss and make sure each test can fail',
        ],
        [
          'Boilerplate: data classes, API clients from a specification, form validation, configuration',
          'Good first task',
          'Build, lint and compare with the specification',
        ],
        [
          'Refactoring well-tested code, such as replacing a deprecated API across files',
          'Good first task',
          'Run the full test suite before and after, then read the diff',
        ],
        [
          'Explaining unfamiliar code, documentation, one-off scripts',
          'Good first task',
          'Read the result; run scripts on a copy of the data first',
        ],
        [
          'Bug fixes with a failing test that reproduces the bug',
          'Good, with review',
          'The test passes and nothing outside the fix changes',
        ],
        [
          'Authentication, cryptography, payments, personal data',
          'Human-led',
          'AI explains and explores; an experienced developer writes or closely supervises the code',
        ],
        [
          'Architecture decisions, vague requirements, untested legacy code',
          'Human-led',
          'AI drafts options; people decide, and tests come first',
        ],
      ],
    },
    { type: 'p', content: ['Ask three questions before handing over a task:'] },
    {
      type: 'ol',
      items: [
        ['Can someone who knows the area check the result quickly, with tests or review?'],
        ['Is a wrong result cheap and easy to undo?'],
        ['Is "done" clearly defined?'],
      ],
    },
    {
      type: 'p',
      content: ['Three yeses mean AI can write the first draft. Any no means a person leads and AI assists.'],
    },
    {
      type: 'h2',
      id: 'using-ai-in-software-development-responsibly-six-practices',
      text: 'Using AI in software development responsibly: six practices',
    },
    {
      type: 'p',
      content: [
        "ENISA's draft advisory on AI-assisted software development (version 0.4, September 2026) proposes four actions: identify the process and the security expectations that apply, state them to the assistant or agent, verify the output through review, approval and security checks, and record the evidence. The six practices below put that into daily work.",
      ],
    },
    {
      type: 'h3',
      id: '1-give-the-assistant-the-right-context',
      text: '1. Give the assistant the right context',
    },
    {
      type: 'p',
      content: [
        'An assistant that sees only the open file has to guess. Keep a project instruction file with build and test commands, a short architecture summary and your coding conventions. Add concise security rules, as the OpenSSF guide for AI code assistants recommends, for example: use parameterised database queries, never put secrets in code, and install libraries only through the official package manager. The guide does not recommend persona prompts such as "Act as a software security expert", because some experiments found they often made results worse. ENISA\'s draft treats project instructions as security-relevant inputs, so review and approve changes to them like code. More in our guide to ',
        { link: 'giving AI the right context', href: '/blog/ai-context-engineering' },
        '.',
      ],
    },
    { type: 'h3', id: '2-keep-tasks-small', text: '2. Keep tasks small' },
    {
      type: 'p',
      content: [
        "Ask for one change at a time, in a diff a reviewer can read in one sitting. DORA's 2025 research counts working in small batches and strong version control practices among the seven capabilities that amplify AI's benefits. Give an agent its own branch, a clear goal and a stopping point, such as a maximum number of attempts, and commit working steps often so a bad step is easy to undo.",
      ],
    },
    { type: 'h3', id: '3-let-tests-define-done', text: '3. Let tests define "done"' },
    {
      type: 'p',
      content: [
        "Agree the tests before the code, or review AI-drafted tests first. Run the full suite, linters and type checks on every change, and watch for an assistant that makes a failing test pass by weakening or deleting it. GitHub's Copilot documentation also recommends automated tests and tools such as linting and code scanning to check the assistant's work. Tests show behaviour, not security, so practice 5 still applies.",
      ],
    },
    {
      type: 'h3',
      id: '4-review-ai-code-like-a-colleague-s-with-extra-care',
      text: "4. Review AI code like a colleague's, with extra care",
    },
    {
      type: 'p',
      content: [
        "GitHub's Copilot documentation tells developers to understand suggested code before using it and to review it for functionality, security, readability and maintainability. The OpenSSF guide asks for the same critical review you would give code from a human colleague. In an AI-written pull request, look for:",
      ],
    },
    {
      type: 'ul',
      items: [
        ['changes outside the task, including edits to tests, configuration or CI files;'],
        ['missing error handling and unchecked inputs;'],
        ['new dependencies, and whether each one is needed;'],
        ['logic that duplicates code that already exists elsewhere;'],
        ['hard-coded secrets, leftover debug output and commented-out code.'],
      ],
    },
    {
      type: 'p',
      content: [
        'Asking the assistant to find problems in its own answer and then improve it, a technique the OpenSSF guide says "can be remarkably effective", is a useful first pass, never a replacement for human review.',
      ],
    },
    {
      type: 'h3',
      id: '5-scan-generated-code-and-dependencies',
      text: '5. Scan generated code and dependencies',
    },
    {
      type: 'p',
      content: [
        'ENISA\'s draft says "AI-generated code should be subject to the same security requirements" and assurance activities as code written by developers, including, where relevant, code review, testing, static analysis (SAST), dynamic testing (DAST) and dependency scanning. Before accepting a new package, confirm that it exists, that it is the one you meant and that it comes through the official package manager, then pin its version. Keep secrets out of code and run secret scanning on every pull request. For agents that read outside content or act on real systems, see ',
        { link: 'AI security risks', href: '/blog/ai-security-risks' },
        '.',
      ],
    },
    {
      type: 'h3',
      id: '6-keep-a-named-owner-for-every-change',
      text: '6. Keep a named owner for every change',
    },
    {
      type: 'p',
      content: [
        'The developer who submits a change owns it, whoever or whatever wrote it. GitHub\'s guidance is plain: "Remember that you are in charge." The OpenSSF guide adds that the developer is responsible for any harm the code causes. Agree a simple rule: nobody merges code they cannot explain. Agents get the least access their task needs and no production credentials, and a person approves merges and deployments.',
      ],
    },
    {
      type: 'h2',
      id: 'how-to-roll-out-ai-coding-assistants-in-your-team',
      text: 'How to roll out AI coding assistants in your team',
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Write a one-page policy:' },
          ' approved tools and accounts, what code and data may be shared with them, and which areas need extra review.',
        ],
        [
          { strong: 'Add a project instruction file' },
          ' with commands, conventions and security rules, and review changes to it like code.',
        ],
        [
          { strong: 'Automate checks' },
          ' on every pull request: tests, linting, static analysis, dependency scanning and secret scanning.',
        ],
        [
          { strong: 'Record a baseline' },
          ' before the ',
          { link: 'pilot', href: '/ai-glossary#pilot' },
          ": lead time for changes and change failure rate (two of DORA's delivery metrics), plus review time and defects found after release.",
        ],
        [
          { strong: 'Pilot for a few weeks' },
          ' with a small group on two or three task types from the table above.',
        ],
        [
          { strong: 'Decide per task type:' },
          " keep, adjust or stop, allowing for an early dip (DORA's J-curve).",
        ],
      ],
    },
    { type: 'h2', id: 'how-we-can-help', text: 'How we can help' },
    {
      type: 'p',
      content: [
        'Maxwell Software Solutions builds custom AI solutions for businesses in Lithuania and the EU: AI agents and automation, business process automation, document checking and data extraction, AI adoption and strategy, and AI products. We also offer software engineering services such as code audits, fractional CTO support and development. We can help your team put the practices above in place, from ',
        { link: 'rules and training for AI coding tools', href: '/services/ai-strategy' },
        ' to a ',
        { link: 'code audit', href: '/services/code-audit' },
        ' that shows where tests, CI/CD pipelines and dependency checks fall short. See all our ',
        { link: 'services', href: '/services' },
        ' or ',
        { link: 'contact us', href: '/contact' },
        '.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Key points',
    items: [
      'AI coding assistants suggest and explain code, while coding agents edit files, run commands and prepare pull requests themselves, so they carry more risk.',
      "In the SusVibes benchmark (ICML 2026), an AI coding agent's solutions were functionally correct 57% of the time but secure only 11.8% of the time.",
      "Google's DORA research calls AI an amplifier: in 2025, higher AI adoption was linked to higher delivery throughput but also to more delivery instability.",
      'Give AI coding agents only the access their task needs and no production credentials, and have a person approve merges and deployments.',
      'Good first AI coding tasks are tests for existing code, boilerplate, refactoring well-tested code and documentation; authentication and payments code stays under close human control.',
    ],
  },
  faq: {
    heading: 'FAQ',
    items: [
      {
        question: 'What is AI-assisted coding?',
        answer: 'AI-assisted coding means using AI tools to write, change, explain, test and review code while a developer directs the work and stays responsible for the result. It ranges from suggestions and chat in the editor to coding agents that edit several files, run tests and prepare pull requests for a person to review.',
      },
      {
        question: 'Does AI make software developers faster?',
        answer: "It depends on the task and the setting. In a 2022 experiment, developers finished one task 55.8% faster with GitHub Copilot, while in METR's 2025 trial, experienced developers took 19% longer on real issues in their own projects when early-2025 AI tools were allowed, even though they believed AI had made them faster. METR's 2026 follow-up could not measure the current effect reliably. Measure delivery in your own team before scaling up.",
      },
      {
        question: 'Is AI-generated code secure?',
        answer: "Not by default. In Veracode's October 2026 tests of 18 models, about 38% of coding tasks still produced vulnerable code, and code that works is often not secure. Review, test and scan AI-generated code like any other code, with static analysis, dynamic testing and dependency scanning, as ENISA's draft advisory recommends.",
      },
      {
        question: 'Can AI review its own code instead of a person?',
        answer: "No. Asking the assistant to find problems in its own answer and improve it is a useful first pass, and the OpenSSF guide recommends it. GitHub's and OpenSSF's guidance and ENISA's draft advisory all keep human review and security checks in place.",
      },
      {
        question: 'Who is responsible for code written with an AI coding assistant?',
        answer: "The developer who submits it, and the team that reviews and merges it. GitHub's Copilot documentation reminds developers that they are in charge, and the OpenSSF guide says the developer is responsible for any harm the code causes. A simple team rule helps: nobody merges code they cannot explain.",
      },
      {
        question: 'Which tasks should we give AI coding assistants first?',
        answer: 'Start with small, well-defined tasks that are quick to check: tests for existing code, boilerplate, refactoring well-tested code, documentation and one-off scripts. Keep security-critical code, such as authentication, payments and personal data handling, under close human control.',
      },
      {
        question: 'Is vibe coding safe for business software?',
        answer: "Not on its own. Vibe coding means accepting AI-written code without reading it. In the SusVibes benchmark (ICML 2026), an AI coding agent's solutions were functionally correct 57% of the time but secure only 11.8% of the time. Keep vibe coding for throwaway prototypes, and give production code the same review, tests and scanning as any other code.",
      },
    ],
  },
  sources: {
    heading: 'Sources',
    note: 'Sources checked on 9 and 18 December 2026.',
    items: [
      {
        title: 'Best practices for using GitHub Copilot, GitHub Docs, accessed 9 December 2026',
        url: 'https://docs.github.com/en/copilot/get-started/best-practices',
      },
      {
        title: 'Security-Focused Guide for AI Code Assistant Instructions, OpenSSF Best Practices and AI/ML Working Groups, 1 August 2025',
        url: 'https://best.openssf.org/Security-Focused-Guide-for-AI-Code-Assistant-Instructions',
      },
      {
        title: 'ENISA Technical Advisory on AI-assisted software development (draft, version 0.4), ENISA, September 2026',
        url: 'https://www.enisa.europa.eu/sites/default/files/2026-09/ENISA%20Technical%20Advisory-AI-assisted-software-development-draft.pdf',
      },
      {
        title: 'Veracode Finds First Meaningful Gain in AI Code Security Since 2025 as Average Pass Rate Hits 62%, Veracode press release, 29 October 2026',
        url: 'https://www.veracode.com/press-release/veracode-finds-first-meaningful-gain-in-ai-code-security-since-2025-as-average-pass-rate-hits-62',
      },
      {
        title: 'Is Vibe Coding Safe? Benchmarking Vulnerability of Agent-Generated Code in Real-World Tasks (SusVibes), Zhao et al., Proceedings of ICML 2026, PMLR 306, pp. 162269-162292',
        url: 'https://proceedings.mlr.press/v306/zhao26ax.html',
      },
      {
        title: 'We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs, Spracklen et al., USENIX Security Symposium 2025',
        url: 'https://www.usenix.org/conference/usenixsecurity25/presentation/spracklen',
      },
      {
        title: 'The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort, arXiv 2605.17062, preprint, version 4, 9 November 2026',
        url: 'https://arxiv.org/abs/2605.17062',
      },
      {
        title: 'Do Users Write More Insecure Code with AI Assistants?, Perry, Srivastava, Kumar and Boneh, ACM CCS 2023, pp. 2785-2799',
        url: 'https://doi.org/10.1145/3576915.3623157',
      },
      {
        title: 'The Impact of AI on Developer Productivity: Evidence from GitHub Copilot, Peng et al., arXiv 2302.06590, 13 February 2023',
        url: 'https://arxiv.org/abs/2302.06590',
      },
      {
        title: 'Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity, METR, 10 July 2025',
        url: 'https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/',
      },
      {
        title: 'We are Changing our Developer Productivity Experiment Design, METR, 24 February 2026',
        url: 'https://metr.org/blog/2026-02-24-uplift-update/',
      },
      {
        title: 'AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure, METR, 20 November 2026',
        url: 'https://metr.org/blog/2026-11-20-q4-2026-capability-update/',
      },
      {
        title: 'Accelerate State of DevOps Report 2024, DORA (Google Cloud), 2024',
        url: 'https://services.google.com/fh/files/misc/2024_final_dora_report.pdf',
      },
      {
        title: '2025 State of AI-assisted Software Development, DORA (Google Cloud), September 2025',
        url: 'https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf',
      },
      {
        title: 'ROI of AI-assisted Software Development, DORA (Google Cloud), version 2026.1, 2026',
        url: 'https://services.google.com/fh/files/misc/dora-roi-of-ai-assisted-software-development-2026.pdf',
      },
      {
        title: 'Stack Overflow Developer Survey 2026: AI, Stack Overflow, 6 October 2026',
        url: 'https://survey.stackoverflow.co/2026/ai',
      },
      {
        title: 'Not all AI-assisted programming is vibe coding (but vibe coding rocks), Simon Willison, 19 March 2025',
        url: 'https://simonwillison.net/2025/Mar/19/vibe-coding/',
      },
      {
        title: "Collins' Word of the Year 2025: AI meets authenticity as society shifts, Collins Dictionary blog, 6 November 2025",
        url: 'https://blog.collinsdictionary.com/language-lovers/collins-word-of-the-year-2025-ai-meets-authenticity-as-society-shifts/',
      },
    ],
  },
};

export default content;

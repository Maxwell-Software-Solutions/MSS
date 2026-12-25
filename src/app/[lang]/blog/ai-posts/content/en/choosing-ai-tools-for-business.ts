import type { AiPostContent } from '../../types';

/**
 * English text of /blog/choosing-ai-tools-for-business, converted word for word on 22 Dec 2026 from
 * the approved Markdown marketing/seo-2026-12/content/posts/choosing-ai-tools-for-business/en.md (checked against its sources
 * and reviewed for law, Lithuanian and editing). Change the Markdown first, then this file.
 */
const content: AiPostContent = {
  lang: 'en',
  title: 'Choosing an AI Tool for Your Company: ChatGPT, Copilot, Gemini or Claude',
  intro: [
    [
      'When you choose an AI tool for your company, start with two questions: where will your data live, and who will manage the tool? If your company works in Microsoft 365, look at Copilot first; if it works in Google Workspace, look at Gemini first. ChatGPT and Claude connect to both through connectors.',
    ],
  ],
  summary: {
    label: 'In short',
    items: [
      [
        'Use only a business plan and company accounts for work. Personal accounts run under consumer terms, and your company cannot manage them or close them when someone leaves.',
      ],
      [
        'All four vendors say they do not train on business plan data by default. Retention, feedback buttons and where data is processed differ.',
      ],
      [
        'ChatGPT Enterprise, Microsoft Copilot and most Google Workspace editions offer EU options with caveats, while Anthropic says data from its commercial products is stored in the US and offers EU options for Claude models through cloud platforms.',
      ],
      [
        "Vendors list Lithuanian for ChatGPT's menus, Copilot and the Gemini app, but not for Gemini features in Workspace apps or Claude's interface. Test the tool on your own texts.",
      ],
      [
        'When AI has to run a process inside your systems, or data must not leave your company, an off-the-shelf chat tool is usually not enough on its own.',
      ],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'first-a-business-account-not-a-personal-one',
      text: 'First: a business account, not a personal one',
    },
    {
      type: 'p',
      content: [
        'The account type matters more than the choice of vendor. Here is what the vendors themselves say about personal accounts:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'ChatGPT.' },
          ' ',
          {
            link: 'OpenAI says',
            href: 'https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance',
          },
          ' that on its plans for individuals, such as Free, Plus and Pro, your content may be used to train its models unless you turn this off in the settings. Even then, a conversation you give feedback on may be used for training.',
        ],
        [
          { strong: 'Claude.' },
          ' ',
          {
            link: 'Anthropic',
            href: 'https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training',
          },
          ' uses chats on its personal plans, such as Free, Pro and Max, to improve its models if the user allows it, and keeps conversations that receive feedback for up to 5 years, with possible use for training.',
        ],
        [
          { strong: 'Copilot.' },
          ' When you sign in with a personal Microsoft account, your use of Copilot is ',
          {
            link: 'governed by',
            href: 'https://support.microsoft.com/en-us/privacy/microsoft-copilot/overview',
          },
          ' the Microsoft Services Agreement and the Copilot Terms of Use, not by the data protection terms for organisations. Chats can be used to personalise Bing, Edge and MSN, and personalised ads can draw on chat history; the user can ',
          {
            link: 'switch both off in the settings',
            href: 'https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls',
          },
          '.',
        ],
        [
          { strong: 'Gemini.' },
          ' For users without a qualifying Google Workspace edition, ',
          {
            link: 'Google says',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/turn-the-gemini-app-on-or-off',
          },
          " that chats may be reviewed by human reviewers and used to improve Google's products, services and machine learning technologies, and it asks administrators to tell those users not to enter confidential or sensitive information. The same applies to some Google business offerings, such as Business Base, Essentials Starter and Workspace Individual, which include the Gemini app only as an additional service.",
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'A business plan gives your company two things. First, a contract for your data. OpenAI signs a ',
        { link: 'data processing agreement', href: '/ai-glossary#data-processing-agreement' },
        " (DPA) with ChatGPT Business and ChatGPT Enterprise customers, Anthropic's ",
        {
          link: 'DPA is part of its Commercial Terms',
          href: 'https://privacy.claude.com/en/articles/7996862-how-do-i-view-and-sign-your-data-processing-addendum-dpa',
        },
        ', Copilot used by organisations ',
        {
          link: "falls under Microsoft's Data Protection Addendum",
          href: 'https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection',
        },
        ' with Microsoft as data processor, and the Gemini app and Gemini in Workspace apps, as core Workspace services, ',
        {
          link: 'are covered by the Cloud Data Processing Addendum',
          href: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
        },
        ' (the team plan in Gemini for business runs under its own terms, see below). Second, control: an administrator decides who uses the tool and which settings apply, and can close an account when someone leaves. Our article on ',
        { link: 'AI use policies', href: '/blog/ai-use-policy' },
        ' explains why personal accounts are best kept out of work.',
      ],
    },
    {
      type: 'h2',
      id: 'chatgpt-claude-copilot-and-gemini-business-plans-compared',
      text: 'ChatGPT, Claude, Copilot and Gemini business plans compared',
    },
    {
      type: 'p',
      content: [
        "We cover the tools in alphabetical order, do not rank them and do not compare prices, which depend on the plan and contract and change often. We work with several models ourselves. Based on the vendors' documentation as of 22 December 2026. Plan names are given as the vendors write them; the sources are linked in the sections that follow.",
      ],
    },
    {
      type: 'table',
      head: ['', 'ChatGPT (OpenAI)', 'Claude (Anthropic)', 'Microsoft Copilot', 'Gemini (Google)'],
      rows: [
        [
          'Business plans',
          'ChatGPT Business, ChatGPT Enterprise',
          'Team, Enterprise',
          'Microsoft Copilot Chat (included with eligible Microsoft 365 licences), Microsoft 365 Copilot (add-on licence)',
          'Gemini app and Gemini features in Workspace apps, in most Google Workspace Business and Enterprise editions',
        ],
        [
          'Model training on your data',
          'Not by default',
          'Not by default',
          'Not for foundation models',
          'Not outside your domain without permission',
        ],
        [
          'Feedback buttons',
          'Do not permit training',
          'Chat may be used for training; owners can switch feedback off',
          'Not used to train the foundation models Copilot uses',
          'Not used to train Workspace AI models',
        ],
        [
          'Chat retention',
          'Enterprise: set by workspace owners (at least 90 days). Business: kept until deleted. Deleted chats removed within 30 days',
          'Deleted chats removed within 30 days; Enterprise can set its own period',
          'Your Microsoft Purview retention policies',
          'Set by admins: 90 days to indefinite in Workspace apps, up to 36 months in the Gemini app. Team plan: kept indefinitely',
        ],
        [
          'EU data location',
          'Enterprise: storage in Europe for new customers, inference too for eligible ones. Business: storage region chosen at checkout where offered (OpenAI lists no regions), copies kept in the US',
          'Data stored in the US; the only documented option is US-only inference',
          'EU Data Boundary service; check flex routing, the Claude model setting and web search',
          'Storage in the EU from Business Standard; processing in the EU with Enterprise Data Regions',
        ],
        [
          'Sign-in and administration',
          'SAML SSO (Business), SCIM (Enterprise)',
          'SSO (Team, Enterprise), SCIM (Enterprise)',
          'Microsoft Entra ID accounts',
          'Google Workspace accounts',
        ],
        [
          'Microsoft 365 and Google Workspace',
          'Apps: SharePoint, Teams, Outlook, Google Drive, Gmail',
          'Connectors: Microsoft 365, Gmail, Google Calendar, Google Drive',
          'Built into Microsoft 365',
          'Built into Google Workspace',
        ],
        [
          'Lithuanian (as the vendor states)',
          'Menus in Lithuanian',
          'Interface not translated; chat in any language',
          'Supported',
          'Gemini app: yes. Workspace features table: not listed',
        ],
      ],
    },
    { type: 'h2', id: 'how-to-choose-five-questions', text: 'How to choose: five questions' },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Where does your team work?' },
          ' If in Microsoft 365, look at Copilot first; if in Google Workspace, Gemini. If you work across both, or want one tool for everyone, compare ChatGPT and Claude.',
        ],
        [
          { strong: 'What data will staff put in?' },
          ' Sort it into ',
          { link: 'data classes', href: '/blog/data-security-for-ai#a-simple-rule-per-data-class' },
          '. If personal or confidential data is involved, check the data processing agreement, the retention period and the feedback settings.',
        ],
        [
          { strong: 'Must the data be stored or processed in the EU?' },
          " If so, choose from plans with EU options and set them from day one: the ChatGPT region is chosen when the workspace is created, while Microsoft's flex routing (when on, it can move processing outside the EU at peak times) and Google's Data Regions are set in the admin console.",
        ],
        [
          { strong: 'How much administration do you need?' },
          ' If you already manage accounts centrally, look for SSO (sign-in with your existing company account) and SCIM (automatic creation and removal of accounts): ChatGPT and Claude have SSO on all their business plans and SCIM on Enterprise. Copilot and Gemini use your existing Microsoft or Google accounts.',
        ],
        [
          { strong: 'Does the tool handle your work in Lithuanian?' },
          ' Only a test on your own texts will tell you.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Check what your current licences already include, too: Microsoft Copilot Chat comes with eligible Microsoft 365 licences, and the Gemini app with most Google Workspace editions.',
      ],
    },
    { type: 'h2', id: 'does-the-vendor-train-on-your-data', text: 'Does the vendor train on your data?' },
    {
      type: 'p',
      content: ['All four vendors make business customers a similar promise, worded differently:'],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'ChatGPT.' },
          ' ',
          { link: 'OpenAI', href: 'https://openai.com/enterprise-privacy/' },
          ' does not use business data (inputs and outputs from ChatGPT Business, ChatGPT Enterprise and its other business plans) to train its models by default, unless the organisation explicitly opts in to share it. This also applies to data ChatGPT reads from connected apps.',
        ],
        [
          { strong: 'Claude.' },
          ' In its ',
          { link: 'Commercial Terms', href: 'https://www.anthropic.com/legal/commercial-terms' },
          ', Anthropic commits not to train models on customer content, and its ',
          {
            link: 'Privacy Center',
            href: 'https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training',
          },
          ' adds that by default it does not use inputs or outputs from its commercial products, Claude for Work included, to train its models.',
        ],
        [
          { strong: 'Copilot.' },
          ' ',
          {
            link: 'Microsoft',
            href: 'https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy',
          },
          ' says prompts, responses and data accessed through Microsoft Graph are not used to train foundation language models, including the ones Copilot uses.',
        ],
        [
          { strong: 'Gemini.' },
          ' ',
          {
            link: 'Google',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
          },
          ' says your content is not reviewed by humans or used to train generative AI models outside your domain without your permission.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'The vendors differ on the feedback buttons (thumbs up or down), so give them their own line in your AI use policy:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'ChatGPT.' },
          ' On business plans, feedback does not give OpenAI permission to train on that conversation, and admins can switch feedback off (',
          {
            link: 'OpenAI',
            href: 'https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance',
          },
          ').',
        ],
        [
          { strong: 'Claude.' },
          ' When a user submits feedback, Anthropic keeps the whole related conversation for up to 5 years and may use it to train its models. Owners on Team and Enterprise plans can switch feedback off with the Rate chats setting (',
          {
            link: 'Anthropic',
            href: 'https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training',
          },
          ').',
        ],
        [
          { strong: 'Copilot.' },
          ' Microsoft uses feedback to improve Copilot but not to train the foundation models Copilot uses, and admins can manage feedback (',
          {
            link: 'Microsoft',
            href: 'https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy',
          },
          ').',
        ],
        [
          { strong: 'Gemini.' },
          ' Google does not use feedback to train the AI models behind its Workspace AI services and keeps it for up to 18 months. In Workspace apps, feedback can include the prompt, related documents or emails and the response if the user leaves the sharing boxes ticked (',
          {
            link: 'Google',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
          },
          ').',
        ],
      ],
    },
    { type: 'h2', id: 'how-long-chats-are-kept', text: 'How long chats are kept' },
    {
      type: 'ul',
      items: [
        [
          { strong: 'ChatGPT.' },
          ' On Enterprise, workspace owners can set a retention period of at least 90 days (',
          {
            link: 'OpenAI',
            href: 'https://academy.openai.com/public/clubs/admins-6o6xf/resources/data-governance-and-compliance',
          },
          "), and OpenAI warns that shorter periods can limit features such as chat history. OpenAI's privacy commitments name this control only for ChatGPT Enterprise, ChatGPT Edu and ChatGPT for Healthcare (",
          { link: 'OpenAI', href: 'https://openai.com/enterprise-privacy/' },
          '); on Business, chats stay saved until they are deleted (',
          {
            link: 'OpenAI',
            href: 'https://help.openai.com/en/articles/8266418-data-retention-when-a-member-is-removed-from-a-workspace',
          },
          "). On both plans, deleted chats are removed from OpenAI's systems within 30 days unless the law requires longer retention (on Business, also where it is reasonably necessary to protect OpenAI's services or any third party from harm).",
        ],
        [
          { strong: 'Claude.' },
          " Chats stay in your chat history so you can return to them. A deleted chat disappears from your history at once and is removed from Anthropic's back-end within 30 days. Chats flagged by automated systems as breaching the usage policy can be kept for up to 2 years (",
          {
            link: 'Anthropic',
            href: 'https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data',
          },
          '). On Enterprise, owners can set their own retention period of at least 30 days; until they do, data is kept indefinitely (',
          {
            link: 'Anthropic',
            href: 'https://privacy.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans',
          },
          ').',
        ],
        [
          { strong: 'Copilot.' },
          ' Prompts and responses are stored under the same contractual commitments as the rest of your Microsoft 365 content, and admins can apply Microsoft Purview retention policies to them (',
          {
            link: 'Microsoft',
            href: 'https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy',
          },
          ').',
        ],
        [
          { strong: 'Gemini.' },
          ' In Workspace apps, admins can keep Gemini prompts and responses for anything from 90 days to indefinitely. In the Gemini app, conversations can be deleted automatically after 3, 18 or 36 months (18 by default), and with conversation history off, new chats are kept for up to 72 hours (',
          {
            link: 'Google',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
          },
          '). In the team plan in Gemini for business, prompts, responses and agent data are kept indefinitely: users can delete conversations, but admins cannot set a retention period (',
          {
            link: 'Google',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
          },
          ').',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'A shorter period means less stored data but also less history for your staff. Record the period you choose in your AI use policy.',
      ],
    },
    {
      type: 'h2',
      id: 'where-data-is-stored-and-processed-the-eu-options',
      text: 'Where data is stored and processed: the EU options',
    },
    {
      type: 'p',
      content: [
        'When personal data may be transferred outside the European Economic Area is covered briefly in our ',
        { link: 'AI glossary', href: '/ai-glossary#data-residency' },
        '. Here we describe what the vendors offer.',
      ],
    },
    { type: 'h3', id: 'chatgpt', text: 'ChatGPT' },
    {
      type: 'p',
      content: [
        'New ',
        {
          link: 'ChatGPT Enterprise and Edu',
          href: 'https://help.openai.com/en/articles/9903489-data-residency-and-inference-residency-for-chatgpt',
        },
        " customers can choose to have conversations, files, projects and other content stored in Europe (EEA and Switzerland). Eligible customers can also have the model process requests in Europe. OpenAI notes that workspace metadata, billing information and user logins may still be stored outside the chosen region, and that anything sent to external apps or web search is handled under those services' own terms.",
      ],
    },
    {
      type: 'p',
      content: [
        'On ',
        {
          link: 'ChatGPT Business',
          href: 'https://help.openai.com/en/articles/20001418-where-your-chatgpt-business-content-is-stored',
        },
        ', you can choose the storage region, where offered, only when you create a new workspace; it cannot be switched on or changed for an existing one. The choice does not decide where requests are processed. If you choose a region outside the US, a copy of every prompt and response is also kept in the US for a limited time for safety and abuse monitoring.',
      ],
    },
    { type: 'h3', id: 'claude', text: 'Claude' },
    {
      type: 'p',
      content: [
        "Anthropic's ",
        {
          link: 'Privacy Center',
          href: 'https://privacy.claude.com/en/articles/7996890-where-are-your-servers-located-do-you-host-your-models-on-eu-servers',
        },
        " says that for its commercial products, Claude Enterprise included, it may by default route customer traffic to select countries in the US, Europe, Asia and Australia unless agreed otherwise, and that data is stored in the US. The only location setting for Claude Enterprise we found in Anthropic's documentation is ",
        {
          link: 'US-only inference',
          href: 'https://support.claude.com/en/articles/15422948-enable-us-only-inference-for-your-organization',
        },
        '. It is available on usage-based Enterprise plans and does not control where data is stored or where connected services run.',
      ],
    },
    {
      type: 'p',
      content: [
        'For a custom build, ',
        { link: 'Anthropic says', href: 'https://claude.com/regional-compliance' },
        ' Claude models can be used in Europe through AWS Bedrock and GCP Vertex, with a choice of where data is stored and processed. Claude models can also be used inside Microsoft Copilot, where Microsoft offers EU customers Claude models that run within the EU Data Boundary (see below).',
      ],
    },
    { type: 'h3', id: 'copilot', text: 'Copilot' },
    {
      type: 'p',
      content: [
        'For EU customers, ',
        {
          link: 'Microsoft Copilot is an EU Data Boundary service',
          href: 'https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy',
        },
        ', and prompts and responses are stored and processed under the same contractual commitments as the rest of your Microsoft 365 content. Check three settings:',
      ],
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Flex routing.' },
          ' ',
          {
            link: 'With flex routing on',
            href: 'https://learn.microsoft.com/en-us/copilot/manage/copilot-flex-routing',
          },
          ', language model processing may run in the United States, Canada or Australia during peak demand. It is on by default for tenants created after 25 March 2026, and Microsoft asks admins of older tenants to check their setting. You can switch it off in the Microsoft 365 admin center (Copilot, Settings, View all, Flex routing during peak load periods). Stored data stays inside the EU Data Boundary apart from limited pseudonymised data.',
        ],
        [
          { strong: 'Claude models in Copilot.' },
          ' They are ',
          {
            link: 'on by default',
            href: 'https://learn.microsoft.com/en-us/copilot/implement/connect-to-ai-subprocessor',
          },
          ' for most commercial customers. Since 9 December 2026, EU customers can choose Models hosted within the EU, which limits users to Claude Opus 5.5 and Claude Sonnet 5.5 running within the EU Data Boundary. If you enabled Claude models before that date, the Models hosted within and outside the EU option is selected, which allows processing outside the EU. With flex routing on, processing can still leave the EU at peak times even with the EU option selected.',
        ],
        [
          { strong: 'Web search.' },
          ' Web queries go to the Bing search service, ',
          {
            link: 'the EU Data Boundary does not apply to them',
            href: 'https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection',
          },
          ', and Microsoft acts as an independent data controller for them. Copilot turns the prompt into a search query of a few words and sends it without user and tenant identifiers.',
        ],
      ],
    },
    { type: 'h3', id: 'gemini', text: 'Gemini' },
    {
      type: 'p',
      content: [
        'Google Workspace ',
        {
          link: 'Data Regions',
          href: 'https://knowledge.workspace.google.com/admin/compliance/data-covered-by-data-regions',
        },
        ' can keep Gemini prompts and responses from both the Gemini app and Workspace apps stored in Europe (',
        {
          link: 'labelled Europe in the Admin console',
          href: 'https://knowledge.workspace.google.com/admin/compliance/choose-a-geographic-location-for-your-data',
        },
        ' and meaning the EU). Storage in the region is available on Business Standard, Business Plus, Enterprise Standard and other editions that include Fundamental Data Regions; Business Starter is not on that list. To have the data processed in the region as well, you need Enterprise Data Regions, which come with Enterprise Plus, for example, or as an add-on.',
      ],
    },
    {
      type: 'p',
      content: [
        'Two exceptions: Data Regions do not cover Gemini Notebook (formerly NotebookLM), and the team plan in Gemini for business (enterprise.gemini.google.com), which ',
        {
          link: 'Google includes with its Business editions',
          href: 'https://knowledge.workspace.google.com/admin/generative-ai/gemini-for-business/about-gemini-for-business',
        },
        ", is, according to Google's ",
        {
          link: 'Privacy Hub',
          href: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
        },
        ', an Additional Google Service with its own terms that runs in the global region only. New Business customers get it without opting in, and existing customers turn it on in the Admin console.',
      ],
    },
    {
      type: 'h2',
      id: 'sign-in-administration-and-access-rights',
      text: 'Sign-in, administration and access rights',
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'ChatGPT.' },
          ' The ',
          { link: 'Business plan', href: 'https://openai.com/business-data/' },
          ' includes SAML SSO, multi-factor authentication and three roles (Member, Admin and Owner). Enterprise adds SCIM, which automates creating and removing accounts, and role-based access control. Admins decide which apps are enabled in the workspace; ',
          {
            link: 'on Business, many are on by default',
            href: 'https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt',
          },
          '.',
        ],
        [
          { strong: 'Claude.' },
          ' ',
          {
            link: 'SSO is available on the Team and Enterprise plans',
            href: 'https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso',
          },
          '. ',
          {
            link: 'According to Anthropic',
            href: 'https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan',
          },
          ', Enterprise adds SCIM, audit logs and the option to set a custom data retention period. The owner decides which connectors can be used in the organisation.',
        ],
        [
          { strong: 'Copilot.' },
          ' Copilot works with your Microsoft Entra ID work accounts. ',
          {
            link: 'Microsoft says',
            href: 'https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection',
          },
          ' Copilot respects your identity model and permissions, inherits your sensitivity labels, applies your retention policies, supports audit of interactions and follows your admin settings; the exact controls depend on your subscription.',
        ],
        [
          { strong: 'Gemini.' },
          ' Gemini works with your Google Workspace accounts, and ',
          {
            link: 'Google says',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
          },
          ' your existing Workspace protections apply automatically. The admin decides who can use the Gemini app. On ',
          {
            link: 'Enterprise Standard and Enterprise Plus',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/workspace-with-gemini/manage-access-to-gemini-features-in-workspace-services',
          },
          ', admins can also switch Gemini features on or off separately in Gmail, Calendar, Drive, Docs, Meet and other apps; they are on by default.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Tidy up access rights before you connect AI to email and documents. A tool connected to company data sees what the employee can see. ',
        {
          link: 'Microsoft says',
          href: 'https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy',
        },
        ' Copilot only surfaces data the user has at least view permission for, and stresses the importance of using the permission models in SharePoint and its other services. ',
        {
          link: 'Gemini',
          href: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
        },
        ' only accesses Workspace content the user has permission to access, ',
        { link: 'ChatGPT apps', href: 'https://openai.com/enterprise-privacy/' },
        " respect your organisation's existing permissions, and the ",
        {
          link: 'Claude Microsoft 365 connector',
          href: 'https://support.claude.com/en/articles/15183774-connect-to-microsoft-365',
        },
        " can search any SharePoint site the user has access to. If a salary spreadsheet sits open to everyone on a shared drive, any employee's AI assistant can find it too.",
      ],
    },
    {
      type: 'p',
      content: [
        'Business plans give admins review and audit tools: ChatGPT Business workspace owners ',
        {
          link: "can export a member's data",
          href: 'https://help.openai.com/en/articles/8798634-managing-data-sharing-and-privacy-in-chatgpt-business',
        },
        ' where the option is available, and ChatGPT Enterprise admins get an audit log of conversations through the Compliance API (',
        { link: 'OpenAI', href: 'https://openai.com/enterprise-privacy/' },
        '); Copilot Chat prompts and responses ',
        {
          link: 'are logged and your IT admin can view them',
          href: 'https://support.microsoft.com/en-us/privacy/data-protection-when-using-microsoft-365-copilot-chat-for-work-or-school',
        },
        '; Google Workspace gives admins ',
        {
          link: 'audit logs of Gemini activity',
          href: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
        },
        '; and the ',
        {
          link: 'Claude Enterprise plan',
          href: 'https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan',
        },
        ' includes audit logs. Tell your staff about this in advance; our article on ',
        { link: 'AI use policies', href: '/blog/ai-use-policy' },
        ' explains how to do that in Lithuania.',
      ],
    },
    {
      type: 'h2',
      id: 'microsoft-365-or-google-workspace-where-your-team-already-works',
      text: 'Microsoft 365 or Google Workspace: where your team already works',
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Copilot' },
          ' is built into Microsoft 365. ',
          {
            link: 'Microsoft Copilot Chat',
            href: 'https://learn.microsoft.com/en-us/copilot/plan/copilot-overview',
          },
          ' is included with eligible Microsoft 365 licences. It mainly uses web data and uses company content when you provide it, for example by uploading a file or working with content open in Teams or Outlook. With the Microsoft 365 Copilot add-on licence, Copilot also draws on your emails, files, meetings and calendars through Microsoft Graph and works fully in Word, Excel, PowerPoint and OneNote. Microsoft Copilot also ',
          {
            link: 'offers Anthropic and OpenAI models',
            href: 'https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy',
          },
          ', and the admin decides whether to use them. Do not confuse Microsoft Copilot with ',
          {
            link: 'GitHub Copilot',
            href: 'https://docs.github.com/en/copilot/get-started/about-github-copilot',
          },
          ', an AI assistant for writing software: see our article on ',
          { link: 'AI in software development', href: '/blog/ai-in-software-development' },
          '.',
        ],
        [
          { strong: 'Gemini' },
          ' is built into Google Workspace. The Gemini app is a core Workspace service in ',
          {
            link: 'most Google Workspace editions',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/turn-the-gemini-app-on-or-off',
          },
          ', and Gemini features work in the side panel of Gmail, Docs, Sheets, Slides and Drive. Which features you get depends on your edition. In the ',
          {
            link: 'Gemini for business team plan',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/gemini-for-business/about-gemini-for-business',
          },
          ', Business Standard and Business Plus users can also use third-party models when pay-as-you-go billing is set up.',
        ],
        [
          { strong: 'ChatGPT' },
          ' connects to both through ',
          { link: 'apps', href: 'https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt' },
          ": Google Drive, Gmail, SharePoint, Microsoft Teams, and Outlook email and calendar. ChatGPT respects your organisation's existing permissions, and admins decide which apps are enabled.",
        ],
        [
          { strong: 'Claude' },
          ' connects to Microsoft 365 through the ',
          {
            link: 'Microsoft 365 connector',
            href: 'https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector',
          },
          ' (SharePoint, OneDrive, Outlook and Teams), which needs one-time consent from a Microsoft Entra Global Administrator, and to Google Workspace through the ',
          {
            link: 'Google Workspace connectors',
            href: 'https://support.claude.com/en/articles/10166901-use-google-workspace-connectors',
          },
          ' (Gmail, Google Calendar and Google Drive). On Team and Enterprise plans the owner enables the Microsoft 365 connector for the organisation, while the Google Workspace connectors are already on in many new organisations (otherwise the owner enables them). The admin decides whether Claude can only search through the Microsoft 365 connector or also send email and create files: each write tool is set to Always allow, Always ask or Blocked, and tools that were blocked by default switch to Always ask on or after 9 December 2026 unless the whole connector is blocked.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        "If all your company's information lives in one environment, the tool built into it uses the same accounts, access rights and retention policies, so you need no extra connectors or consents. ChatGPT or Claude are worth a look when your team works across both environments, or when you want one tool for everyone regardless of the email system.",
      ],
    },
    {
      type: 'h2',
      id: 'do-chatgpt-copilot-gemini-and-claude-work-in-lithuanian',
      text: 'Do ChatGPT, Copilot, Gemini and Claude work in Lithuanian?',
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'ChatGPT.' },
          ' Lithuanian is one of the ',
          {
            link: "languages for ChatGPT's menus and controls",
            href: 'https://help.openai.com/en/articles/8357869-changing-the-language-of-chatgpts-menus-and-controls',
          },
          '. You can ask for replies in another language in the chat itself, without changing any setting.',
        ],
        [
          { strong: 'Claude.' },
          ' ',
          {
            link: "Claude's interface",
            href: 'https://support.claude.com/en/articles/10769299-how-to-use-claude-in-your-preferred-language',
          },
          " is available in 11 languages, and Lithuanian is not one of them, but you can chat in any language and Claude replies in the language you use. Lithuanian is not in Anthropic's ",
          {
            link: 'language comparison table',
            href: 'https://platform.claude.com/docs/en/build-with-claude/multilingual-support',
          },
          '; Anthropic says Claude is capable in many languages beyond those listed and advises testing the ones that matter to you.',
        ],
        [
          { strong: 'Copilot.' },
          ' Microsoft includes Lithuanian in its ',
          {
            link: 'list of supported languages for Copilot',
            href: 'https://support.microsoft.com/en-us/microsoft-365-copilot/supported-languages-for-microsoft-365-copilot',
          },
          ' for work or school accounts. For Microsoft, a supported language is one whose output quality has been tested broadly across Copilot features.',
        ],
        [
          { strong: 'Gemini.' },
          ' Google lists Lithuanian among the ',
          { link: 'Gemini web app languages', href: 'https://support.google.com/gemini/answer/13575153' },
          ', but Lithuanian is not in the ',
          {
            link: 'Google Workspace with Gemini language table',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/google-workspace-with-gemini-language-support',
          },
          ', which also covers Gemini features in Gmail, Docs and other apps.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'These lists only show what each vendor promises. Before buying licences for everyone, run two tools through a dozen or so of your typical tasks in Lithuanian, such as customer replies, contract summaries and translations, and compare the results. How to set the tasks and check the results: see our article on ',
        { link: 'working with AI', href: '/blog/working-with-ai' },
        '.',
      ],
    },
    { type: 'h2', id: 'what-to-put-in-your-ai-use-policy', text: 'What to put in your AI use policy' },
    {
      type: 'p',
      content: [
        'Add the tool you choose to your list of approved AI tools (',
        {
          link: 'how to build and update it',
          href: '/blog/ai-use-policy#the-list-of-approved-ai-tools-how-to-build-and-update-it',
        },
        ') and record for each tool:',
      ],
    },
    {
      type: 'ul',
      items: [
        [{ strong: 'The plan and account type' }, ', for example "ChatGPT Business, company accounts only".'],
        [{ strong: 'Who administers it' }, ' and how access is granted and removed.'],
        [{ strong: 'Which data may go in' }, ', and which may not.'],
        [
          { strong: 'The settings you checked:' },
          ' model training, feedback buttons, retention period, data region, connectors, web search and third-party models.',
        ],
        [{ strong: 'Who can see chats and logs' }, ', and how staff are told about it.'],
        [
          { strong: 'Training.' },
          ' Article 4 of the AI Act, as amended in July 2026 by ',
          { link: 'Regulation (EU) 2026/1744', href: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj' },
          ", requires companies that use AI systems to take measures to support their staff's ",
          { link: 'AI literacy', href: '/ai-glossary#ai-literacy' },
          ', without requiring a specific level. ',
          {
            link: 'The European Commission says',
            href: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
          },
          ' this applies even to a company whose staff use ChatGPT to write advertising text or translate: they should be informed about the specific risks, such as ',
          { link: 'hallucination', href: '/ai-glossary#hallucination' },
          '. No certificate is needed, and you can keep an internal record of the training. Our ',
          { link: 'AI training for companies', href: '/services/ai-training' },
          ' covers this.',
        ],
        [
          { strong: 'A review date.' },
          ' Vendor terms change often: Microsoft introduced its EU option for Claude models on 9 December 2026, for example.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'when-an-off-the-shelf-tool-is-enough-and-when-you-need-a-custom-solution',
      text: 'When an off-the-shelf tool is enough, and when you need a custom solution',
    },
    {
      type: 'p',
      content: [
        'An off-the-shelf tool is enough when AI helps a person with their own work: drafting, summarising long documents, translating, or finding information in files they can already access. A suitable plan, the right settings, a policy and training are then all you need.',
      ],
    },
    { type: 'p', content: ['You usually need a custom solution when:'] },
    {
      type: 'ul',
      items: [
        [
          { strong: 'AI has to run a process inside your systems' },
          ', for example reading supplier invoices every day, checking them against your rules and entering them in your accounting software, with risky steps sent to a person for approval. That is work for ',
          { link: 'custom AI agents', href: '/services/ai-agents' },
          ', ',
          { link: 'business process automation', href: '/services/process-automation' },
          ' and ',
          { link: 'document checking', href: '/services/document-checking' },
          '.',
        ],
        [
          { strong: 'Data must not leave your company' },
          ', or no vendor plan meets your requirements on where data is processed. You can then use ',
          { link: 'open-weight models', href: '/ai-glossary#open-weight-model' },
          ' running on your own infrastructure, or cloud platforms with regional options. We compared the API options in the EU in our article on ',
          {
            link: 'data security for AI',
            href: '/blog/data-security-for-ai#vendor-settings-training-retention-and-data-residency',
          },
          '.',
        ],
        [
          { strong: 'Different steps suit different models.' },
          ' In a ',
          { link: 'custom AI solution', href: '/services/custom-ai-solutions' },
          ', each step can use the model that actually does that task best, and the model can be swapped when needed.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'The two often go together: staff use an approved chat tool, while recurring processes are automated separately.',
      ],
    },
    { type: 'h2', id: 'how-we-can-help', text: 'How we can help' },
    {
      type: 'p',
      content: [
        'Maxwell Software Solutions builds custom AI solutions for companies in Lithuania and the EU: AI agents and automation, business process automation, document checking and data extraction, AI adoption and strategy, and AI products. We also offer software engineering services such as code audits, fractional CTO support and development. Because we work with several models ourselves, we do not push any one vendor for every case. We can help you choose a tool and set its rules of use through our ',
        { link: 'AI adoption and strategy', href: '/services/ai-strategy' },
        ' service, train your staff with our ',
        { link: 'AI training for companies', href: '/services/ai-training' },
        ', and, when an off-the-shelf tool is no longer enough, build an ',
        { link: 'AI agent', href: '/services/ai-agents' },
        ' or a ',
        { link: 'custom AI solution', href: '/services/custom-ai-solutions' },
        '. We sign a confidentiality agreement before we receive your documents or access to your systems. ',
        { link: 'Contact us', href: '/contact' },
        '. The first call and a written note on one sample set are free; the pilot is paid.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Key points',
    items: [
      'Microsoft Copilot Chat comes with eligible Microsoft 365 licences; with the Microsoft 365 Copilot add-on licence, Copilot also draws on your emails, files and meetings.',
      'Tidy up access rights before connecting AI to email and files: a connected tool sees whatever the employee can see.',
      "Claude feedback may be used for training unless owners switch it off; OpenAI, Microsoft and Google say business feedback does not train their tools' models.",
      'Business plans give admins review and audit tools, so tell staff about them in advance and name in your policy who can see chats.',
      'Set EU options on day one: on ChatGPT Business, a storage region, where offered, can only be chosen when the workspace is created.',
    ],
  },
  faq: {
    heading: 'FAQ',
    items: [
      {
        question: 'Which AI tool is best for a company?',
        answer: 'There is no single best one. Choose by where your data will live and who will manage the tool. If your company works in Microsoft 365, look at Copilot first; if it works in Google Workspace, look at Gemini first. ChatGPT and Claude connect to both through connectors. Whichever you pick, use a business plan with company accounts and test it on your own tasks before rolling it out.',
      },
      {
        question: 'Do ChatGPT, Copilot, Gemini and Claude train on our company data?',
        answer: 'As of 22 December 2026, all four vendors say they do not use data entered in their business plans to train their models by default (Microsoft refers to foundation models, Google to training outside your domain). Personal accounts run under different terms. The rules for feedback buttons differ, so check them and switch feedback off where needed.',
      },
      {
        question: 'Can our data stay in the EU with ChatGPT, Copilot, Gemini or Claude?',
        answer: 'It depends on the plan and its settings. New ChatGPT Enterprise customers can choose storage in Europe, and eligible ones also inference there. Microsoft Copilot is an EU Data Boundary service for EU customers, but check flex routing, the Claude model setting and web search. Google Workspace can store Gemini prompts and responses in the EU from Business Standard upwards, and process them there with Enterprise Data Regions. Anthropic says data from its commercial products is stored in the US, and for Europe it points to regional data residency for Claude through AWS Bedrock and GCP Vertex.',
      },
      {
        question: 'Can ChatGPT, Copilot, Gemini and Claude be used in Lithuanian?',
        answer: "The vendors promise different things. ChatGPT offers Lithuanian for its menus, Microsoft lists Lithuanian as a supported language for Copilot, and Google lists it for the Gemini app but not in its language table for Gemini features in Workspace apps. Claude's interface is not available in Lithuanian, although you can chat in any language. Test the quality on your own texts.",
      },
      {
        question: 'What is Microsoft Copilot, and how does Copilot Chat differ from Microsoft 365 Copilot?',
        answer: "Microsoft Copilot is Microsoft's AI assistant across the Microsoft 365 apps. Microsoft Copilot Chat is included with eligible Microsoft 365 licences and mainly uses web data plus whatever you give it in the chat. With the Microsoft 365 Copilot add-on licence, Copilot also draws on your emails, files, meetings and calendars through Microsoft Graph and works fully in Word, Excel, PowerPoint and OneNote. Signed in with a work account, both come with Microsoft's enterprise data protection.",
      },
    ],
  },
  sources: {
    heading: 'Sources',
    note: 'All sources checked on 22 December 2026.',
    items: [
      {
        group: 'OpenAI',
        title: 'Enterprise privacy at OpenAI, OpenAI, updated 8 January 2026',
        url: 'https://openai.com/enterprise-privacy/',
      },
      {
        title: 'Business data privacy, security, and compliance, OpenAI',
        url: 'https://openai.com/business-data/',
      },
      {
        title: 'Data governance and compliance, OpenAI Academy, updated 18 December 2026',
        url: 'https://academy.openai.com/public/clubs/admins-6o6xf/resources/data-governance-and-compliance',
      },
      {
        title: 'Data retention when a member is removed from a workspace, OpenAI Help Center',
        url: 'https://help.openai.com/en/articles/8266418-data-retention-when-a-member-is-removed-from-a-workspace',
      },
      {
        title: 'Managing data, sharing, and privacy in ChatGPT Business, OpenAI Help Center',
        url: 'https://help.openai.com/en/articles/8798634-managing-data-sharing-and-privacy-in-chatgpt-business',
      },
      {
        title: 'How your data is used to improve model performance, OpenAI Help Center',
        url: 'https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance',
      },
      {
        title: 'Data residency and inference residency for ChatGPT, OpenAI Help Center',
        url: 'https://help.openai.com/en/articles/9903489-data-residency-and-inference-residency-for-chatgpt',
      },
      {
        title: 'Where your ChatGPT Business content is stored, OpenAI Help Center',
        url: 'https://help.openai.com/en/articles/20001418-where-your-chatgpt-business-content-is-stored',
      },
      {
        title: 'Connected apps in ChatGPT, OpenAI Help Center',
        url: 'https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt',
      },
      {
        title: "Changing the language of ChatGPT's menus and controls, OpenAI Help Center",
        url: 'https://help.openai.com/en/articles/8357869-changing-the-language-of-chatgpts-menus-and-controls',
      },
      {
        group: 'Anthropic',
        title: 'Commercial Terms of Service, Anthropic, effective 17 June 2025',
        url: 'https://www.anthropic.com/legal/commercial-terms',
      },
      {
        title: 'Is my data used for model training? (commercial products), Anthropic Privacy Center, 18 August 2026',
        url: 'https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training',
      },
      {
        title: 'Is my data used for model training? (consumer plans), Anthropic Privacy Center, 16 March 2026',
        url: 'https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training',
      },
      {
        title: "How long do you store my organization's data?, Anthropic Privacy Center, 1 July 2026",
        url: 'https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data',
      },
      {
        title: 'Configure custom data retention controls for Enterprise plans, Anthropic Privacy Center',
        url: 'https://privacy.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans',
      },
      {
        title: 'How do I view and sign your Data Processing Addendum (DPA)?, Anthropic Privacy Center, 16 March 2026',
        url: 'https://privacy.claude.com/en/articles/7996862-how-do-i-view-and-sign-your-data-processing-addendum-dpa',
      },
      {
        title: 'Where are your servers located? Do you host your models on EU servers?, Anthropic Privacy Center, 15 June 2026',
        url: 'https://privacy.claude.com/en/articles/7996890-where-are-your-servers-located-do-you-host-your-models-on-eu-servers',
      },
      {
        title: 'Enable US-only inference for your organization, Claude Help Center, 15 June 2026',
        url: 'https://support.claude.com/en/articles/15422948-enable-us-only-inference-for-your-organization',
      },
      {
        title: 'Deploy Claude confidently, wherever you are, Anthropic',
        url: 'https://claude.com/regional-compliance',
      },
      {
        title: 'Set up single sign-on (SSO), Claude Help Center',
        url: 'https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso',
      },
      {
        title: 'What is the Enterprise plan?, Claude Help Center',
        url: 'https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan',
      },
      {
        title: 'Set up the Microsoft 365 connector, Claude Help Center',
        url: 'https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector',
      },
      {
        title: 'Connect to Microsoft 365, Claude Help Center',
        url: 'https://support.claude.com/en/articles/15183774-connect-to-microsoft-365',
      },
      {
        title: 'Use Google Workspace connectors, Claude Help Center',
        url: 'https://support.claude.com/en/articles/10166901-use-google-workspace-connectors',
      },
      {
        title: 'How to use Claude in your preferred language, Claude Help Center, 23 October 2026',
        url: 'https://support.claude.com/en/articles/10769299-how-to-use-claude-in-your-preferred-language',
      },
      {
        title: 'Multilingual support, Claude Platform documentation',
        url: 'https://platform.claude.com/docs/en/build-with-claude/multilingual-support',
      },
      {
        group: 'Microsoft',
        title: 'Data, Privacy, and Security for Microsoft Copilot, Microsoft Learn, 9 December 2026',
        url: 'https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy',
      },
      {
        title: 'Enterprise data protection in Microsoft Copilot and Microsoft Copilot Chat, Microsoft Learn, 9 December 2026',
        url: 'https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection',
      },
      {
        title: 'What is Microsoft Copilot?, Microsoft Learn, 21 December 2026',
        url: 'https://learn.microsoft.com/en-us/copilot/plan/copilot-overview',
      },
      {
        title: 'Flex routing (EU and EFTA), Microsoft Learn, 9 December 2026',
        url: 'https://learn.microsoft.com/en-us/copilot/manage/copilot-flex-routing',
      },
      {
        title: 'Claude models from Anthropic in Microsoft Online Services, Microsoft Learn, 12 December 2026',
        url: 'https://learn.microsoft.com/en-us/copilot/implement/connect-to-ai-subprocessor',
      },
      {
        title: 'Data protection when using Microsoft Copilot Chat for work or school, Microsoft Support',
        url: 'https://support.microsoft.com/en-us/privacy/data-protection-when-using-microsoft-365-copilot-chat-for-work-or-school',
      },
      {
        title: 'Microsoft Copilot for individuals: your data, privacy, and responsible AI, Microsoft Support',
        url: 'https://support.microsoft.com/en-us/privacy/microsoft-copilot/overview',
      },
      {
        title: 'Microsoft Copilot for individuals: your privacy controls and choices, Microsoft Support',
        url: 'https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls',
      },
      {
        title: 'Supported languages for Microsoft Copilot, Microsoft Support, September 2026',
        url: 'https://support.microsoft.com/en-us/microsoft-365-copilot/supported-languages-for-microsoft-365-copilot',
      },
      {
        group: 'Google',
        title: 'Generative AI in Google Workspace Privacy Hub, Google Workspace Help, 10 December 2026',
        url: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
      },
      {
        title: 'Turn the Gemini App on or off, Google Workspace Help',
        url: 'https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/turn-the-gemini-app-on-or-off',
      },
      {
        title: 'Manage access to Gemini features in Workspace services, Google Workspace Help',
        url: 'https://knowledge.workspace.google.com/admin/generative-ai/workspace-with-gemini/manage-access-to-gemini-features-in-workspace-services',
      },
      {
        title: 'Google Workspace Data Regions, Google Workspace Help',
        url: 'https://knowledge.workspace.google.com/admin/compliance/data-covered-by-data-regions',
      },
      {
        title: 'Choose a geographic location for your data, Google Workspace Help',
        url: 'https://knowledge.workspace.google.com/admin/compliance/choose-a-geographic-location-for-your-data',
      },
      {
        title: 'About Gemini for business, Google Workspace Help',
        url: 'https://knowledge.workspace.google.com/admin/generative-ai/gemini-for-business/about-gemini-for-business',
      },
      {
        title: 'Google Workspace with Gemini language support, Google Workspace Help',
        url: 'https://knowledge.workspace.google.com/admin/generative-ai/google-workspace-with-gemini-language-support',
      },
      {
        title: 'Where you can use the Gemini web app, Gemini Apps Help',
        url: 'https://support.google.com/gemini/answer/13575153',
      },
      {
        group: 'GitHub',
        title: 'About GitHub Copilot, GitHub Docs',
        url: 'https://docs.github.com/en/copilot/get-started/about-github-copilot',
      },
      {
        group: 'European Union',
        title: 'Regulation (EU) 2026/1744 (Digital Omnibus on AI), Official Journal of the European Union, 24 July 2026',
        url: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj',
      },
      {
        title: 'AI Literacy: Questions & Answers, European Commission, updated 26 November 2026',
        url: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
      },
    ],
  },
};

export default content;

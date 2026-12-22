/**
 * Registry entries of the AI blog posts (Phase 2), English and Lithuanian.
 *
 * Every post is bilingual: English at `/blog/<slug>`, Lithuanian at `/blog/<slug>?lang=lt` (own canonical, hreflang
 * en, lt and x-default, og:locale lt_LT). The text comes word for word from the fact-checked, native-reviewed
 * Markdown in marketing/seo-2026-12/content/posts/<slug>/{en,lt}.md; only `seoTitle` is derived, so that the rendered
 * "<seoTitle> | Maxwell" fits 30 to 60 characters.
 *
 * Field meaning, the same in both languages (`lt` mirrors the English fields):
 * - `title`: the visible H1, BlogPosting headline and og:title;
 * - `seoTitle`: the <title> text (the root template adds " | Maxwell");
 * - `description`: meta description (70 to 160 characters);
 * - `excerpt`, `category`, `readTime`, `tags`: blog card, share image and BlogPosting fields;
 * - `keywords`: meta keywords.
 *
 * No value imports from ./data: data.ts spreads AI_BLOG_POSTS into BLOG_POSTS, so a value import back would be a cycle.
 *
 * @module seo/blog-ai-posts
 */
import type { BlogPostMeta } from './data';

/** Publication day of the first eight AI posts (YYYY-MM-DD, Vilnius); also their last change until edited. */
export const AI_POSTS_PUBLISHED = '2026-12-10';

/** Publication day of the data post on AI adoption in Lithuania: the day it goes live (never a future day). */
export const AI_ADOPTION_LITHUANIA_PUBLISHED = '2026-12-11';

/** Publication day of the AI use policy post: the day it goes live (never a future day). */
export const AI_USE_POLICY_PUBLISHED = '2026-12-17';

/** Publication day of the AI Act and AI tool choice posts: the day they go live (never a future day). */
export const AI_ACT_AND_TOOLS_PUBLISHED = '2026-12-22';

/** Author of the AI posts: his Person node and card are on /about (#mantas-maxwell-brasiunas). */
export const AI_POSTS_AUTHOR = 'Mantas Maxwell Brasiunas';

/** Slugs of the AI posts, newest first (this is the blog index order). */
export const AI_POST_SLUGS = [
  'ai-act-for-companies',
  'choosing-ai-tools-for-business',
  'ai-use-policy',
  'ai-adoption-lithuania',
  'ai-context-engineering',
  'working-with-ai',
  'ai-security-risks',
  'data-security-for-ai',
  'datadog-ai-security-monitoring',
  'ai-business-process-automation',
  'ai-agents-for-business',
  'ai-in-software-development',
] as const;

export type AiPostSlug = (typeof AI_POST_SLUGS)[number];

/** Lithuanian version of a post's registry fields (served at `/blog/<slug>?lang=lt`) */
export interface BlogPostLt {
  /** Visible LT H1, headline and og:title */
  title: string;
  /** LT <title> text; " | Maxwell" is added */
  seoTitle: string;
  /** LT meta description (70 to 160 characters) */
  description: string;
  /** LT card text */
  excerpt: string;
  category: string;
  readTime: string;
  tags: string[];
  keywords: string[];
}

/** An AI post: a BlogPostMeta with a required seoTitle, tags and a full Lithuanian version */
export interface AiBlogPostMeta extends BlogPostMeta {
  slug: AiPostSlug;
  seoTitle: string;
  tags: string[];
  lt: BlogPostLt;
}

/** True when `slug` names one of the AI posts */
export function isAiPostSlug(slug: string): slug is AiPostSlug {
  return (AI_POST_SLUGS as readonly string[]).includes(slug);
}

const common = (slug: AiPostSlug, published: string = AI_POSTS_PUBLISHED) =>
  ({
    slug,
    canonical: `/blog/${slug}`,
    ogType: 'article',
    author: AI_POSTS_AUTHOR,
    publishedTime: published,
    modifiedTime: published,
  }) as const;

/**
 * The AI posts, keyed by slug. Assignable to `Record<string, BlogPostMeta>`; data.ts spreads it into BLOG_POSTS.
 * @constant
 */
export const AI_BLOG_POSTS: Record<AiPostSlug, AiBlogPostMeta> = {
  'ai-act-for-companies': {
    ...common('ai-act-for-companies', AI_ACT_AND_TOOLS_PUBLISHED),
    title: 'EU AI Act for Companies: What You Actually Need to Do',
    seoTitle: 'EU AI Act for Companies: What You Need to Do',
    description:
      'What the EU AI Act means for a company using ChatGPT, Copilot or its own AI: your role, risk tier, AI literacy, transparency and supervision in Lithuania.',
    excerpt:
      'A practical checklist for companies that use AI: whether you are a provider or a deployer, which risk tier your use falls into, what to do now, what to document, what you do not need to do, and who supervises compliance with the AI Act in Lithuania from 1 December 2026.',
    keywords: [
      'EU AI Act for companies',
      'AI Act obligations for deployers',
      'AI Act Article 4 AI literacy',
      'AI Act Article 50 transparency',
      'AI Act Annex III high-risk',
      'AI Act postponed',
      'AI Act penalties',
      'AI Act market surveillance authority Lithuania',
      'provider or deployer AI Act',
      'Digital Omnibus on AI',
    ],
    readTime: '21 min read',
    category: 'AI for Business',
    tags: ['EU AI Act', 'AI literacy', 'High-risk AI', 'Transparency obligations', 'Compliance', 'Lithuania'],
    lt: {
      title: 'DI aktas įmonėms: ką tikrai reikia padaryti',
      seoTitle: 'ES DI aktas įmonėms: ką tikrai reikia padaryti',
      description:
        'ES dirbtinio intelekto aktas įmonėms: ar esate diegėjas, kas privaloma jau dabar ir nuo 2027 m., ko daryti nereikia ir kas tai prižiūri Lietuvoje.',
      excerpt:
        'Praktinis kontrolinis sąrašas Lietuvos įmonei: ar esate DI tiekėjas, ar diegėjas, kuriam rizikos lygiui priklauso jūsų DI naudojimas, ką reikia padaryti jau dabar, ką dokumentuoti, ko daryti nereikia ir kas Lietuvoje prižiūri DI akto laikymąsi nuo 2026 m. gruodžio 1 d.',
      category: 'DI verslui',
      readTime: '19 min. skaitymo',
      tags: ['DI aktas', 'DI raštingumas', 'Didelės rizikos DI', 'Skaidrumo pareigos', 'Atitiktis', 'Lietuva'],
      keywords: [
        'DI aktas įmonėms',
        'dirbtinio intelekto aktas įmonėms',
        'DI aktas',
        'ES dirbtinio intelekto aktas',
        'dirbtinio intelekto aktas',
        'DI raštingumas',
        'aukštos rizikos DI sistemos',
        'didelės rizikos DI sistemos',
        'DI akto įgyvendinimo įstatymas',
        'DI tiekėjas ir diegėjas',
        'DI akto baudos',
        'DI akto 50 straipsnis',
      ],
    },
  },
  'choosing-ai-tools-for-business': {
    ...common('choosing-ai-tools-for-business', AI_ACT_AND_TOOLS_PUBLISHED),
    title: 'Choosing an AI Tool for Your Company: ChatGPT, Copilot, Gemini or Claude',
    seoTitle: 'ChatGPT, Copilot, Gemini or Claude for Business',
    description:
      'How to choose ChatGPT, Copilot, Gemini or Claude for your company: business accounts, model training, chat retention, EU data, admin controls and Lithuanian.',
    excerpt:
      'A practical guide for companies: what OpenAI, Anthropic, Microsoft and Google say about their plans for business, model training, chat retention, EU data location, admin controls, Microsoft 365, Google Workspace and Lithuanian.',
    keywords: [
      'choosing an AI tool for business',
      'ChatGPT vs Copilot vs Gemini vs Claude for business',
      'ChatGPT Business',
      'Microsoft Copilot Chat vs Microsoft 365 Copilot',
      'Gemini in Google Workspace',
      'Claude Team and Enterprise',
      'AI tools EU data residency',
      'do AI tools train on company data',
      'AI use policy',
    ],
    readTime: '18 min read',
    category: 'AI for Business',
    tags: ['AI tools', 'ChatGPT', 'Microsoft Copilot', 'Gemini', 'Claude', 'Data protection', 'Lithuania'],
    lt: {
      title: 'Kurį DI įrankį rinktis įmonei: ChatGPT, Copilot, Gemini ar Claude',
      seoTitle: 'ChatGPT, Copilot, Gemini ar Claude verslui',
      description:
        'Kaip įmonei rinktis ChatGPT, Copilot, Gemini ar Claude: verslo paskyros, modelių mokymas, pokalbių saugojimas, duomenys ES, administravimas ir lietuvių kalba.',
      excerpt:
        'Praktinis vadovas įmonei: ką OpenAI, Anthropic, Microsoft ir Google patys rašo apie verslui skirtus planus, modelių mokymą, pokalbių saugojimą, duomenis ES, administravimą, Microsoft 365, Google Workspace ir lietuvių kalbą.',
      category: 'DI verslui',
      readTime: '15 min. skaitymo',
      tags: ['DI įrankiai', 'ChatGPT', 'Microsoft Copilot', 'Gemini', 'Claude', 'Duomenų apsauga', 'Lietuva'],
      keywords: [
        'kurį DI įrankį rinktis įmonei',
        'DI įrankiai įmonei',
        'ChatGPT verslui',
        'Microsoft Copilot kas tai',
        'Copilot Chat ir Microsoft 365 Copilot',
        'Gemini Google Workspace',
        'Claude Team ir Enterprise',
        'DI įrankiai ir duomenys ES',
        'DI įrankiai lietuviškai',
        'DI naudojimo tvarka',
      ],
    },
  },
  'ai-use-policy': {
    ...common('ai-use-policy', AI_USE_POLICY_PUBLISHED),
    // Links to the AI Act and AI tool choice posts added
    modifiedTime: '2026-12-22',
    title: 'AI Use Policy for a Company: A Template You Can Adapt',
    seoTitle: 'AI Use Policy Template for Companies',
    description:
      'An AI use policy template you can adapt: approved tools, which data may go in, who checks the output, staff training and the works council step in Lithuania.',
    excerpt:
      'Ten rules for using AI at work that a company can copy or download as a Word file and adapt: approved tools, data, checking results, decisions only a person makes, training and incidents, each with an example and a reason. Plus the works council step in Lithuania and a checklist for the list of approved tools.',
    keywords: [
      'AI use policy',
      'AI policy for companies',
      'AI policy template',
      'AI use policy template Word',
      'AI policy for small business',
      'AI policy for employees',
      'list of approved AI tools',
      'works council Lithuania',
    ],
    readTime: '15 min read',
    category: 'AI for Business',
    tags: ['AI policy', 'AI adoption', 'AI literacy', 'EU AI Act', 'GDPR', 'Lithuania'],
    lt: {
      title: 'Dirbtinio intelekto naudojimo tvarka įmonėje: tekstas, kurį galite pritaikyti',
      seoTitle: 'DI naudojimo tvarka įmonėje: pavyzdys',
      description:
        'Dešimt DI naudojimo taisyklių, kurias įmonė gali nusikopijuoti: leidžiami įrankiai, duomenys, rezultatų tikrinimas, mokymai. Ir kada informuoti darbo tarybą.',
      excerpt:
        'Dešimt DI naudojimo taisyklių, kurias įmonė gali nusikopijuoti arba atsisiųsti kaip Word failą ir pritaikyti: leidžiami įrankiai, duomenys, rezultatų tikrinimas, sprendimai, kuriuos priima tik žmogus, mokymai ir incidentai. Prie kiekvienos taisyklės rasite pavyzdį ir paaiškinimą. Taip pat aprašome, kaip informuoti darbo tarybą ir kaip sudaryti leidžiamų įrankių sąrašą.',
      category: 'DI verslui',
      readTime: '12 min. skaitymo',
      tags: ['DI naudojimo tvarka', 'DI diegimas', 'Raštingumas DI srityje', 'DI aktas', 'BDAR', 'Lietuva'],
      keywords: [
        'DI naudojimo tvarka',
        'dirbtinio intelekto naudojimo tvarkos aprašas',
        'DI naudojimo politika',
        'DI naudojimo taisyklės',
        'DI naudojimo tvarka pavyzdys',
        'leidžiamų DI įrankių sąrašas',
        'darbo tarybos informavimas',
      ],
    },
  },
  'ai-adoption-lithuania': {
    ...common('ai-adoption-lithuania', AI_ADOPTION_LITHUANIA_PUBLISHED),
    // Rewritten around Eurostat's 2026 figures; the titles name the year, so both change with the next release
    modifiedTime: '2026-12-17',
    title: 'AI Adoption in Lithuania 2026: What the Statistics Show',
    seoTitle: 'AI Adoption in Lithuania 2026: Data vs the EU',
    description:
      'Official data: 34.7% of Lithuanian companies with 10+ employees used AI in 2026, against 32.5% in the EU. By country, size and sector, and where to start.',
    excerpt:
      'Official Eurostat and Statistics Lithuania data on AI use by companies with 10 or more employees in 2026: 34.7% in Lithuania, 32.5% in the EU. The comparison with Estonia, Latvia, Poland and Finland, where Lithuania stands out, use by company size and sector, the main obstacles and where to start.',
    keywords: [
      'AI adoption in Lithuania',
      'AI use in Lithuanian companies',
      'Lithuania AI statistics',
      'Eurostat AI statistics',
      'AI adoption EU comparison',
      'AI use by company size',
      'AI in Baltic companies',
    ],
    readTime: '12 min read',
    category: 'AI for Business',
    tags: ['AI adoption', 'Lithuania', 'AI statistics', 'Eurostat', 'SMEs', 'AI for business'],
    lt: {
      title: 'Dirbtinis intelektas Lietuvos įmonėse 2026 m.: ką rodo statistika',
      seoTitle: 'DI naudojimas įmonėse 2026 m.: Lietuva ir ES',
      description:
        'Oficiali statistika: 2026 m. DI naudojo 34,7 proc. Lietuvos įmonių, turinčių 10 ar daugiau darbuotojų, o visoje ES 32,5 proc. Palyginimas ir praktinės išvados.',
      excerpt:
        'Oficialūs Eurostato ir Valstybės duomenų agentūros duomenys apie DI naudojimą Lietuvos įmonėse: 2026 m. DI naudojo 34,7 proc. įmonių, turinčių 10 ar daugiau darbuotojų, o visoje ES 32,5 proc. Palyginimas su Estija, Latvija, Lenkija ir Suomija, sritys, kuriose Lietuva išsiskiria, DI naudojimas pagal įmonės dydį ir sektorių, pagrindinės kliūtys ir patarimai, nuo ko pradėti.',
      category: 'DI verslui',
      readTime: '12 min. skaitymo',
      tags: ['DI diegimas', 'Lietuva', 'DI statistika', 'Eurostatas', 'MVĮ', 'DI verslui'],
      keywords: [
        'DI naudojimas Lietuvos įmonėse',
        'dirbtinio intelekto naudojimas Lietuvoje',
        'kiek įmonių naudoja DI',
        'DI statistika',
        'Eurostato DI duomenys',
        'DI naudojimas ES',
        'DI naudojimas pagal įmonės dydį',
      ],
    },
  },
  'ai-context-engineering': {
    ...common('ai-context-engineering'),
    // Comparison with prompt engineering, tools and memory, four techniques for long agent tasks and their sources added
    modifiedTime: '2026-12-22',
    title: 'Context Engineering: A Practical Guide to AI Context for Business',
    seoTitle: 'What Is Context Engineering? A Guide for Business',
    description:
      'What context engineering is, how it differs from prompt engineering, and how to give AI the right instructions, documents, data, tools and memory.',
    excerpt:
      'What context engineering is, how it differs from prompt engineering and how to give AI the right context for business tasks: instructions, examples, company documents, tools and memory, retrieval (RAG), techniques for long agent tasks and safe connections with MCP, plus a practical checklist.',
    keywords: [
      'context engineering',
      'what is context engineering',
      'context engineering vs prompt engineering',
      'AI context for business',
      'context engineering techniques',
      'context window',
      'retrieval-augmented generation',
      'RAG',
      'Model Context Protocol',
      'MCP',
      'prompt engineering',
    ],
    readTime: '11 min read',
    category: 'AI Engineering',
    tags: ['context engineering', 'RAG', 'Model Context Protocol', 'AI agents', 'AI for business'],
    lt: {
      title: 'Kontekstas dirbtiniam intelektui: praktinis konteksto inžinerijos vadovas',
      seoTitle: 'Kontekstas dirbtiniam intelektui: vadovas verslui',
      description:
        'Kontekstas dirbtiniam intelektui: kas yra konteksto inžinerija, kuo ji skiriasi nuo užklausų kūrimo ir kaip DI pateikti dokumentus, duomenis ir įrankius.',
      excerpt:
        'Kas yra konteksto inžinerija, kuo ji skiriasi nuo užklausų kūrimo ir kaip parengti tinkamą DI kontekstą verslui: instrukcijos, pavyzdžiai, įmonės dokumentai, įrankiai ir atmintis, paieška (RAG), būdai ilgoms agentų užduotims ir saugus sistemų prijungimas per MCP, taip pat praktinis kontrolinis sąrašas.',
      category: 'DI inžinerija',
      readTime: '13 min. skaitymo',
      tags: ['konteksto inžinerija', 'RAG', 'Model Context Protocol', 'DI agentai', 'DI verslui'],
      keywords: [
        'kontekstas dirbtiniam intelektui',
        'kas yra konteksto inžinerija',
        'DI kontekstas verslui',
        'konteksto inžinerija',
        'konteksto inžinerija ir užklausų kūrimas',
        'konteksto langas',
        'paieška papildytas generavimas',
        'RAG',
        'Model Context Protocol',
        'MCP',
        'užklausų kūrimas',
      ],
    },
  },
  'working-with-ai': {
    ...common('working-with-ai'),
    // Working with AI agents, asking what is missing, and the AI adoption and strategy service added
    modifiedTime: '2026-12-22',
    title: 'Working With AI: How to Use AI at Work in Business and Software Teams',
    seoTitle: 'Working With AI: How to Use AI at Work',
    description:
      'Working with AI: five habits that make AI useful at work (clear tasks, context, review by risk, human approval, measurement) and how to start in a company.',
    excerpt:
      'How business and software teams get real value from AI at work, from chat assistants to AI agents: clear tasks, good context, review matched to risk, human approval for key steps and honest measurement, with the evidence behind each habit.',
    keywords: [
      'working with AI',
      'how to use AI at work',
      'how to work with AI',
      'AI at work',
      'working with AI agents',
      'AI productivity',
      'AI adoption in companies',
      'human in the loop',
      'AI literacy',
    ],
    readTime: '10 min read',
    category: 'AI for Business',
    tags: ['AI adoption', 'AI productivity', 'AI assistants', 'Human oversight', 'AI literacy'],
    lt: {
      title: 'Darbas su dirbtiniu intelektu: kaip naudoti DI darbe verslo ir IT komandose',
      seoTitle: 'Darbas su dirbtiniu intelektu: kaip naudoti DI',
      description:
        'Darbas su dirbtiniu intelektu: penki įpročiai DI darbe (aiški užduotis, kontekstas, patikra pagal riziką, žmogaus patvirtinimas, matavimas) ir kaip pradėti.',
      excerpt:
        'Kaip verslo ir IT komandoms gauti realios naudos iš DI darbe, nuo pokalbių asistentų iki DI agentų: aiškios užduotys, geras kontekstas, patikra pagal riziką, žmogaus patvirtinimas svarbiems žingsniams ir objektyvus rezultatų matavimas. Kiekvieną įprotį pagrindžiame tyrimais.',
      category: 'DI verslui',
      readTime: '10 min. skaitymo',
      tags: ['DI diegimas', 'DI ir produktyvumas', 'DI asistentai', 'Žmogaus atliekama priežiūra', 'Raštingumas DI srityje'],
      keywords: [
        'darbas su dirbtiniu intelektu',
        'kaip naudoti DI darbe',
        'kaip dirbti su DI',
        'DI darbe',
        'darbas su DI agentais',
        'DI ir produktyvumas',
        'DI diegimas įmonėje',
        'žmogaus dalyvavimas procese',
        'raštingumas DI srityje',
      ],
    },
  },
  'ai-security-risks': {
    ...common('ai-security-risks'),
    // OWASP 2026 re-checked, EU rules for AI security (AI Act as amended in July 2026) added
    modifiedTime: '2026-12-22',
    title: 'AI Security Risks: The 2026 OWASP LLM Top 10 and How to Reduce Them',
    seoTitle: 'AI Security Risks 2026: OWASP LLM Top 10, EU Rules',
    description:
      'Prompt injection, data leaks, overpowered AI agents: the 2026 OWASP Top 10 for LLM apps explained, the key controls and the EU AI Act security dates.',
    excerpt:
      'Prompt injection, data leaks, overpowered agents, risky plugins and unchecked output: what the 2026 OWASP Top 10 for LLM apps means for your company, which controls to use and what the EU AI Act requires for security.',
    keywords: [
      'AI security risks',
      'LLM security',
      'OWASP Top 10 for LLM applications',
      'OWASP LLM Top 10 2026',
      'prompt injection',
      'excessive agency',
      'AI agent security',
      'sensitive information disclosure',
      'AI Act cybersecurity requirements',
    ],
    readTime: '11 min read',
    category: 'AI Security',
    tags: ['AI security', 'LLM security', 'OWASP', 'prompt injection', 'AI agents'],
    lt: {
      title: 'Dirbtinio intelekto saugumas: OWASP LLM Top 10 (2026) ir kaip mažinti rizikas',
      seoTitle: 'DI saugumo rizikos: OWASP LLM Top 10 ir DI aktas',
      description:
        'DI saugumo rizikos įmonei: 2026 m. OWASP Top 10 LLM programoms nuo įvesties manipuliacijos iki per didelių agentų galių, apsaugos priemonės ir DI akto terminai.',
      excerpt:
        'Įvesties manipuliacija, duomenų nutekėjimas, per daug galių turintys agentai, rizikingi papildiniai ir nepatikrinta išvestis: ką 2026 m. OWASP LLM Top 10 reiškia jūsų įmonei, kokias apsaugos priemones taikyti ir ko saugumo srityje reikalauja ES DI aktas.',
      category: 'DI saugumas',
      readTime: '12 min. skaitymo',
      tags: ['DI saugumas', 'LLM saugumas', 'OWASP', 'įvesties manipuliacija', 'DI agentai'],
      keywords: [
        'dirbtinio intelekto saugumas',
        'DI saugumo rizikos',
        'LLM saugumas',
        'OWASP Top 10 LLM programoms',
        'OWASP LLM Top 10 2026',
        'įvesties manipuliacija',
        'prompt injection',
        'perteklinės veikimo galios',
        'DI agentų saugumas',
        'jautrios informacijos atskleidimas',
        'DI akto kibernetinio saugumo reikalavimai',
      ],
    },
  },
  'data-security-for-ai': {
    ...common('data-security-for-ai'),
    // Data processing agreement (GDPR Article 28), EU data residency and transfers, analysis of data already held
    modifiedTime: '2026-12-22',
    title: 'Data Security for AI: A GDPR, DPA and AI Act Checklist for EU Companies',
    seoTitle: 'Data Security for AI in the EU: GDPR, DPA, AI Act',
    description:
      'Data security for AI in the EU: what the GDPR asks, what a data processing agreement with an AI vendor must contain, data residency, transfers, AI Act dates.',
    excerpt:
      'How to keep company data safe and compliant when you use AI: what the GDPR asks, what a data processing agreement with an AI vendor must contain, EU data residency and transfers, vendor settings, where the EU AI Act stands in December 2026, and a checklist.',
    keywords: [
      'data security for AI',
      'GDPR and AI',
      'data processing agreement for AI tools',
      'GDPR Article 28',
      'AI data privacy',
      'DPIA for AI',
      'AI data residency',
      'international data transfers',
      'EU-US Data Privacy Framework',
      'AI training opt-out',
      'EU AI Act timeline',
    ],
    readTime: '15 min read',
    category: 'AI Security',
    tags: ['Data security', 'GDPR', 'EU AI Act', 'DPIA', 'Data residency', 'Lithuania'],
    lt: {
      title: 'Duomenų saugumas naudojant DI: BDAR, duomenų tvarkymo sutartis ir DI aktas',
      seoTitle: 'Duomenų saugumas naudojant DI: BDAR ir DI aktas',
      description:
        'Duomenų saugumas naudojant DI: ko reikalauja BDAR, ką turi apimti duomenų tvarkymo sutartis su DI tiekėju, perdavimas už EEE ribų ir DI akto terminai.',
      excerpt:
        'Kaip apsaugoti įmonės duomenis ir laikytis reikalavimų naudojant DI: ko reikalauja BDAR, ką turi apimti duomenų tvarkymo sutartis su DI tiekėju, duomenų tvarkymo vieta ir perdavimas už EEE ribų, tiekėjų nustatymai ir ES DI akto padėtis 2026 m. gruodį. Pabaigoje rasite kontrolinį sąrašą.',
      category: 'DI saugumas',
      readTime: '16 min. skaitymo',
      tags: [
        'Duomenų saugumas',
        'BDAR',
        'DI aktas',
        'Poveikio duomenų apsaugai vertinimas',
        'Duomenų tvarkymo vieta',
        'Lietuva',
      ],
      keywords: [
        'duomenų saugumas naudojant DI',
        'BDAR ir dirbtinis intelektas',
        'DI ir asmens duomenų apsauga',
        'poveikio duomenų apsaugai vertinimas',
        'DI duomenų tvarkymas ES',
        'DI modelių mokymas įmonės duomenimis',
        'duomenų tvarkymo sutartis su DI tiekėju',
        'BDAR 28 straipsnis',
        'asmens duomenų perdavimas už ES ribų',
        'DI akto terminai',
      ],
    },
  },
  'datadog-ai-security-monitoring': {
    ...common('datadog-ai-security-monitoring'),
    // Title, opening and AI Guard facts brought up to date, and what users and analysts say added
    modifiedTime: '2026-12-22',
    title: 'Datadog AI Security: AI Guard, Agent Observability and How Users Rate It',
    seoTitle: 'Datadog AI Security: AI Guard, Ratings and Limits',
    description:
      'Datadog AI security in 2026: what AI Guard blocks and Agent Observability records, how users and analysts rate Datadog, where data goes, and alternatives.',
    excerpt:
      'What Datadog offers for AI security as of December 2026: Agent Observability, evaluations, AI Guard runtime checks and Cloud SIEM rules, how users and analysts rate it, the alerts that matter, EU data checks and credible alternatives.',
    keywords: [
      'Datadog AI security',
      'Datadog AI Guard',
      'Datadog Agent Observability',
      'Datadog LLM Observability',
      'Datadog AI features reviews',
      'monitoring AI in production',
      'AI agent monitoring',
      'OpenTelemetry GenAI semantic conventions',
      'Langfuse',
    ],
    readTime: '12 min read',
    category: 'AI Security',
    tags: ['AI security', 'Datadog', 'LLM observability', 'AI agents', 'OpenTelemetry'],
    lt: {
      title: 'Datadog ir DI saugumas: AI Guard, Agent Observability ir naudotojų įvertinimai',
      seoTitle: 'Datadog ir DI saugumas: AI Guard ir įvertinimai',
      description:
        'Datadog ir DI saugumas 2026 m.: ką blokuoja AI Guard ir fiksuoja Agent Observability, kaip Datadog vertina naudotojai ir analitikai, kur tvarkomi duomenys.',
      excerpt:
        'Ką Datadog siūlo DI saugumui 2026 m. gruodį: Agent Observability, vertinimai, AI Guard patikros vykdymo metu ir Cloud SIEM taisyklės, kaip platformą vertina naudotojai ir analitikai, svarbiausi įspėjimai, ES duomenų apsaugos patikra ir patikimos alternatyvos.',
      category: 'DI saugumas',
      readTime: '13 min. skaitymo',
      tags: ['DI saugumas', 'Datadog', 'LLM stebėsena', 'DI agentai', 'OpenTelemetry'],
      keywords: [
        'Datadog DI saugumas',
        'Datadog AI Guard',
        'DI sistemų stebėsena',
        'Datadog Agent Observability',
        'Datadog atsiliepimai',
        'LLM stebėsena',
        'DI agentų stebėsena',
        'OpenTelemetry GenAI semantinės konvencijos',
        'Langfuse',
      ],
    },
  },
  'ai-business-process-automation': {
    ...common('ai-business-process-automation'),
    modifiedTime: '2026-12-22',
    title: 'AI Business Process Automation: Which Processes to Automate First',
    seoTitle: 'AI Business Process Automation: Tools and Examples',
    description:
      'AI business process automation in practice: how it differs from RPA, examples by department, which tools fit, and how to pilot and measure the first process.',
    excerpt:
      'How AI business process automation differs from RPA, which processes and tools to start with, examples by department, how to measure a pilot and where people stay in control.',
    keywords: [
      'AI business process automation',
      'automate business processes with AI',
      'AI process automation for SMEs',
      'AI data extraction from documents',
      'AI email triage',
      'AI adoption in Lithuania',
      'human in the loop',
      'AI vs RPA',
      'AI business process automation tools',
      'AI business process automation examples',
    ],
    readTime: '14 min read',
    category: 'AI for Business',
    tags: ['AI automation', 'Business process automation', 'SMEs', 'Document processing', 'Human oversight', 'Lithuania'],
    lt: {
      title: 'Verslo procesų automatizavimas su DI: ką automatizuoti pirmiausia',
      seoTitle: 'Verslo procesų automatizavimas su DI: kaip pradėti',
      description:
        'Verslo procesų automatizavimas su DI: kuo jis skiriasi nuo RPA, pavyzdžiai pagal skyrius, kokie įrankiai tinka ir kaip išbandyti bei įvertinti pirmąjį procesą.',
      excerpt:
        'Kuo verslo procesų automatizavimas su DI skiriasi nuo RPA, nuo kurių procesų ir įrankių pradėti, pavyzdžiai pagal skyrius, kaip įvertinti bandomąjį projektą ir kur kontrolę turi išlaikyti žmonės.',
      category: 'DI verslui',
      readTime: '14 min. skaitymo',
      tags: [
        'DI automatizavimas',
        'Verslo procesų automatizavimas',
        'MVĮ',
        'Dokumentų apdorojimas',
        'Žmogaus atliekama priežiūra',
        'Lietuva',
      ],
      keywords: [
        'verslo procesų automatizavimas su DI',
        'procesų automatizavimas dirbtiniu intelektu',
        'kaip automatizuoti verslo procesus su DI',
        'DI automatizavimas MVĮ',
        'duomenų išgavimas iš dokumentų su DI',
        'el. laiškų rūšiavimas su DI',
        'DI naudojimas Lietuvoje',
        'žmogaus dalyvavimas procese',
        'DI ir RPA skirtumai',
        'verslo procesų automatizavimo įrankiai',
        'verslo procesų automatizavimo pavyzdžiai',
      ],
    },
  },
  'ai-agents-for-business': {
    ...common('ai-agents-for-business'),
    modifiedTime: '2026-12-22',
    title: 'AI Agents for Business: What They Can Do and How to Start',
    seoTitle: 'AI Agents for Business: Uses, Risks and Approvals',
    description:
      'What AI agents can do in your CRM, ERP and email, which 13 platforms let a person approve an action first, where agents still fail and which EU rules apply.',
    excerpt:
      'What an AI agent is, how it differs from a chatbot or a fixed automation, what it can do in your CRM, ERP, email and documents, which platforms support approval steps, where it fails, which EU rules apply, and how to start with one.',
    keywords: [
      'AI agents for business',
      'custom AI agents',
      'AI agent vs chatbot',
      'agentic AI',
      'human in the loop',
      'AI agent use cases',
      'AI agent limitations',
      'agent washing',
      'AI agent approval steps',
      'human approval for AI agents',
    ],
    readTime: '16 min read',
    category: 'AI for Business',
    tags: ['AI agents', 'custom AI agents', 'AI for business', 'human in the loop', 'business automation', 'EU AI Act'],
    lt: {
      title: 'Individualūs DI agentai verslui: ką jie gali ir kaip pradėti',
      seoTitle: 'DI agentai verslui: galimybės, rizikos ir kontrolė',
      description:
        'Ką DI agentai gali atlikti CRM, ERP ir el. pašte, kurios 13 platformų leidžia žmogui patvirtinti veiksmą, kur agentai klysta ir kokios ES taisyklės taikomos.',
      excerpt:
        'Kas yra DI agentas, kuo jis skiriasi nuo pokalbių roboto ir įprasto automatizavimo, ką jis gali atlikti jūsų CRM ir ERP sistemose, el. pašte ir dokumentuose, kuriose platformose yra patvirtinimo žingsnis, kur klysta, kokios ES taisyklės taikomos ir kaip pradėti nuo vieno agento.',
      category: 'DI verslui',
      readTime: '16 min. skaitymo',
      tags: [
        'DI agentai',
        'individualūs DI agentai',
        'DI verslui',
        'žmogaus dalyvavimas procese',
        'verslo automatizavimas',
        'DI aktas',
      ],
      keywords: [
        'DI agentai verslui',
        'individualūs DI agentai',
        'DI agentas ir pokalbių robotas',
        'agentinis DI',
        'žmogaus dalyvavimas procese',
        'DI agentų panaudojimo atvejai',
        'DI agentų ribos',
        'agent washing',
        'DI agentų patvirtinimo žingsnis',
        'žmogaus patvirtinimas DI agentams',
      ],
    },
  },
  'ai-in-software-development': {
    ...common('ai-in-software-development'),
    // What AI-assisted coding is, AI across the lifecycle and two FAQ items added; titles name AI-assisted coding
    modifiedTime: '2026-12-22',
    title: 'AI in Software Development: Responsible AI-Assisted Coding for Teams',
    seoTitle: 'AI in Software Development: AI-Assisted Coding',
    description:
      'AI in software development: what AI-assisted coding is, where AI helps across the lifecycle, what 2026 research shows and six practices for secure code.',
    excerpt:
      'What AI-assisted coding is, how teams use AI across the software development lifecycle, what the 2025 and 2026 research shows on speed and security, and six practices that keep quality up: context, small tasks, tests, review, scanning and ownership.',
    keywords: [
      'AI in software development',
      'AI-assisted coding',
      'AI-assisted software development',
      'AI coding assistants',
      'AI coding agents',
      'vibe coding',
      'AI-generated code',
      'AI code security',
      'AI code review',
      'developer productivity with AI',
    ],
    readTime: '13 min read',
    category: 'AI Engineering',
    tags: [
      'AI in software development',
      'AI-assisted coding',
      'AI coding assistants',
      'AI coding agents',
      'AI code security',
      'Code review',
      'Developer productivity',
    ],
    lt: {
      title: 'DI kuriant programinę įrangą: kaip komandai atsakingai programuoti su DI',
      seoTitle: 'DI kuriant programinę įrangą: programavimas su DI',
      description:
        'DI kuriant programinę įrangą: kas yra programavimas su DI, kur DI padeda visame kūrimo cikle, ką rodo 2026 m. tyrimai ir šešios saugaus kodo praktikos.',
      excerpt:
        'Kas yra programavimas su DI, kaip komandos naudoja DI visame programinės įrangos kūrimo cikle, ką 2025 ir 2026 m. tyrimai rodo apie spartą ir saugumą ir kokios šešios praktikos padeda išlaikyti kokybę: kontekstas, mažos užduotys, testai, peržiūra, skenavimas ir atsakomybė.',
      category: 'DI inžinerija',
      readTime: '13 min. skaitymo',
      tags: [
        'DI kuriant programinę įrangą',
        'Programavimas su DI',
        'DI programavimo asistentai',
        'DI programavimo agentai',
        'DI sugeneruoto kodo saugumas',
        'Kodo peržiūra',
        'Programuotojų produktyvumas',
      ],
      keywords: [
        'DI kuriant programinę įrangą',
        'programavimas su DI',
        'programavimas su dirbtiniu intelektu',
        'dirbtinis intelektas programavime',
        'DI programavimo asistentai',
        'DI kodo asistentai',
        'DI programavimo agentai',
        'vibe coding',
        'DI sugeneruotas kodas',
        'DI sugeneruoto kodo saugumas',
        'kodo peržiūra su DI',
        'programuotojų produktyvumas su DI',
      ],
    },
  },
};

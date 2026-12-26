/**
 * Central SEO Data Repository
 *
 * Single source of truth for all SEO-related data across the application.
 * This prevents duplication and ensures consistency in metadata, structured data,
 * and SEO content.
 *
 * @module seo/data
 */
import { CANONICAL_BASE_URL } from './url';
import { AI_BLOG_POSTS } from './blog-ai-posts';
import { CONTACT_EMAIL } from '@/app/[lang]/contact/contact.constants';
import { LEGAL_UPDATED, READ_ALOUD_PRIVACY_UPDATED } from '@/lib/legal/company';

// ============================================================================
// Dates
// ============================================================================

/**
 * Day the site's content last changed (YYYY-MM-DD, Vilnius). Feeds the sitemap lastmod, og modified time and schema
 * dateModified of every page and post except the legal pages (those follow LEGAL_UPDATED). Set it to the real day of
 * the change; never compute it at build time (every deploy would then look like an edit).
 */
export const CONTENT_UPDATED = '2026-12-10';

/**
 * When the second release of 10 Dec 2026 finished its content (UTC): the six AI service pages and the pages whose copy
 * changed with them (home, about, services hub, blog index, case studies, code audit, code health score, website
 * scanner and the two /lt/ pages). Later than CONTENT_UPDATED, the first release that day, which the live sitemap
 * already lists, so crawlers see that these pages changed. The time of the release commit (after the review fixes),
 * never the build time; set it again if the release goes out much later.
 */
export const PHASE2_UPDATED = '2026-12-10T10:23:00.000Z';

// ============================================================================
// Type Definitions
// ============================================================================

/**
 * Base metadata structure for all pages
 */
export interface PageMetadata {
  /** Page title. Child pages get " | Maxwell" from the root title template; home and /lt/ pages use it whole. */
  title: string;
  /** Meta description (70 to 160 characters) */
  description: string;
  /** SEO keywords array */
  keywords: string[];
  /** Canonical URL path (relative to site root) */
  canonical: string;
  /** Open Graph type */
  ogType?: 'website' | 'article' | 'profile';
  /** ISO 8601 publication date */
  publishedTime?: string;
  /** ISO 8601 date of the last content change (sitemap lastmod, og modified time, schema dateModified) */
  modifiedTime: string;
  /** Content section/category */
  section?: string;
  /** Content tags */
  tags?: string[];
  /** Lithuanian title and description, served at the same path with ?lang=lt */
  lt?: { title: string; description: string };
}

/**
 * Extended metadata for blog posts
 */
export interface BlogPostMeta extends PageMetadata {
  /** URL-friendly slug */
  slug: string;
  /** The <title> text when the visible H1 (`title`) is too long for a search result; " | Maxwell" is added */
  seoTitle?: string;
  /** Author name */
  author: string;
  /** ISO 8601 publication date (required for articles) */
  publishedTime: string;
  /** Reading time: the words of the rendered post body divided by 220, rounded up (blog/reading-time.test.tsx) */
  readTime: string;
  /** Primary category */
  category: string;
  /** Short excerpt for previews */
  excerpt: string;
}

/** Section ids of the six core AI services on /services (also the Service node ids, `/#service-<anchor>`). */
export const SERVICE_ANCHORS = [
  'custom-ai-solutions',
  'ai-agents',
  'process-automation',
  'document-checking',
  'ai-strategy',
  'ai-products',
] as const;

export type ServiceAnchor = (typeof SERVICE_ANCHORS)[number];

/**
 * Services with their own page and Service node (`/#service-<key>`) outside the catalog of six: no section of their own
 * on /services and not in the OfferCatalog of the home page and the hub. AI training for companies (18 Dec 2026) is
 * linked from the AI strategy section of the hub; AI invoice processing and checking (22 Dec 2026), part of document
 * checking, from the document checking section.
 */
export const MORE_SERVICE_KEYS = ['ai-training', 'invoice-checking'] as const;

/** Any service of the registry: one of the six core services, or one with its own page outside the catalog */
export type ServiceKey = ServiceAnchor | (typeof MORE_SERVICE_KEYS)[number];

/**
 * One service, in both languages
 */
export interface ServiceOffering {
  /** schema.org serviceType (English, the same in both languages) */
  serviceType: string;
  /** PAGES key of the service's own page (/services/<slug>, English and Lithuanian) */
  pageKey: string;
  en: { name: string; description: string };
  lt: { name: string; description: string };
  /** For a service outside the catalog that is part of a core service: that service (its Service node, isRelatedTo) */
  partOf?: ServiceAnchor;
  /** The languages (BCP 47) it is offered in, given on its Service node through the contact page as its channel */
  availableLanguage?: readonly string[];
}

/**
 * Site configuration
 */
export interface SiteConfig {
  /** Company name */
  name: string;
  /** Site tagline/subtitle */
  title: string;
  /** Site description */
  description: string;
  /** Full site URL (no trailing slash) */
  url: string;
  /** Primary locale */
  locale: string;
  /** Alternate locale */
  alternateLocale: string;
  /** Contact email */
  email: string;
  /** Company founding date (ISO 8601) */
  foundingDate: string;
  /** Company address */
  address: {
    country: string;
    locality?: string;
    region?: string;
    postalCode?: string;
    streetAddress?: string;
  };
  /** Social media links */
  social: {
    linkedin: string;
    github: string;
    rekvizitai: string;
    twitter: string;
  };
}

// ============================================================================
// Site Configuration
// ============================================================================

/**
 * Global site configuration
 * @constant
 */
export const SITE_CONFIG: Readonly<SiteConfig> = {
  name: 'Maxwell Software Solutions',
  title: 'AI Software Development, Built for Production',
  description:
    'Custom AI solutions for businesses in Lithuania and the EU: AI agents, business process automation, document checking and AI products. Based in Vilnius.',
  url: CANONICAL_BASE_URL,
  locale: 'en_US',
  alternateLocale: 'lt_LT',
  // The public address shown in the footer, on the contact page and in llms.txt
  email: CONTACT_EMAIL,
  foundingDate: '2025-10-03',
  address: {
    country: 'LT',
    locality: 'Vilnius',
    region: 'Vilnius County',
    postalCode: 'LT-10240',
    streetAddress: 'Gvazdikų Sodų 4-oji g. 4',
  },
  social: {
    linkedin: 'https://www.linkedin.com/company/maxwell-software-solutions',
    github: 'https://github.com/Maxwell-Software-Solutions',
    rekvizitai: 'https://rekvizitai.vz.lt/imone/maxwell_software_solutions_mb/',
    twitter: '@MaxwellSoftSol',
  },
} as const;

// ============================================================================
// Keyword Sets (Reusable)
// ============================================================================

/**
 * Reusable keyword sets by category
 * @constant
 */
export const KEYWORD_SETS = {
  ai: [
    'AI software development',
    'AI development company',
    'AI agents',
    'agentic AI',
    'AI adoption',
    'AI strategy',
    'AI consulting',
    'LLM integration',
    'generative AI development',
    'AI prototyping',
  ],
  core: [
    'software engineering consultancy',
    'code quality audit',
    'reliability engineering',
    'technical debt reduction',
  ],
  testing: ['test-driven development', 'TDD', 'software testing strategy', 'automated testing'],
  devops: ['CI/CD optimization', 'DevOps best practices', 'continuous integration', 'deployment automation'],
  architecture: ['software architecture', 'clean code', 'SOLID principles', 'design patterns'],
} as const;

// ============================================================================
// Page Metadata Registry
// ============================================================================

/**
 * Central registry of all page metadata.
 *
 * Rendered title lengths (30 to 60) and descriptions (70 to 160) are checked by metadata.test.ts.
 * @constant
 */
export const PAGES: Record<string, PageMetadata> = {
  // Same segment as the root layout, so no " | Maxwell" template: the title is used whole. It carries the full brand
  // for the "maxwell software" searches (18 Dec 2026: 159 impressions at position 8.8, the title had no brand) and
  // keeps "AI automation in Vilnius" (buyer query Q10). The Lithuanian title keeps Q1, "DI sprendimai verslui".
  home: {
    title: 'AI and Automation in Vilnius | Maxwell Software Solutions',
    description: SITE_CONFIG.description,
    keywords: [
      ...KEYWORD_SETS.ai,
      'AI development company Vilnius',
      'AI agents Lithuania',
      'AI consulting Lithuania',
      'software development company Vilnius',
      ...KEYWORD_SETS.core,
    ],
    canonical: '/',
    ogType: 'website',
    modifiedTime: PHASE2_UPDATED,
    lt: {
      title: 'DI sprendimai verslui Lietuvoje | Maxwell Software Solutions',
      description:
        'Dirbtinio intelekto (DI, angl. AI) sprendimai verslui Lietuvoje ir ES: DI agentai, verslo procesų automatizavimas, dokumentų tikrinimas. Įmonė Vilniuje.',
    },
  },
  // Child pages get " | Maxwell" from the root title template
  about: {
    title: 'About Us: AI Company in Vilnius, Lithuania',
    description:
      'Maxwell software solutions, MB is an AI software company in Vilnius, Lithuania, founded in 2025. Meet the founders and see our company facts.',
    keywords: [...KEYWORD_SETS.ai, 'AI engineers Vilnius', 'AI development team Lithuania', 'software consultancy Vilnius'],
    canonical: '/about',
    modifiedTime: '2026-12-22',
    lt: {
      title: 'Dirbtinio intelekto įmonė Vilniuje: apie mus',
      description:
        'Maxwell software solutions, MB yra dirbtinio intelekto įmonė Vilniuje, įkurta 2025 m. Susipažinkite su steigėjais ir pagrindiniais įmonės duomenimis.',
    },
  },
  // The hub lists the AI services and the software engineering services, so the title names both; the Lithuanian
  // title no longer repeats the custom AI solutions page's (18 Dec 2026)
  services: {
    title: 'AI and Software Development Services in Vilnius',
    description:
      'AI agents, process automation, document checking, AI strategy and AI products for companies in Lithuania and the EU, plus code audits and senior developers.',
    keywords: [...KEYWORD_SETS.ai, 'AI agents Vilnius', 'AI services Lithuania', ...KEYWORD_SETS.core, 'code quality audit Vilnius'],
    canonical: '/services',
    // 18 Dec 2026: the AI strategy section links the AI training page
    modifiedTime: '2026-12-25',
    lt: {
      title: 'DI ir programinės įrangos kūrimo paslaugos',
      description:
        'DI agentai, verslo procesų automatizavimas, dokumentų tikrinimas, DI diegimas ir DI produktai įmonėms Lietuvoje ir ES, taip pat kodo auditas ir programuotojai.',
    },
  },
  // The six AI service pages (/services/<slug>), each in English and Lithuanian. Titles and descriptions are the
  // metaTitle and metaDescription of the reviewed page copy (marketing/seo-2026-12/content/services/<slug>/{en,lt}.md).
  customAiSolutions: {
    title: 'Custom AI Solutions for Business in Lithuania',
    description:
      'Custom AI solutions for business in Lithuania and the EU: AI built around your process, tested on your own data, with people approving key steps.',
    keywords: [
      'custom AI solutions for business',
      'custom AI development',
      'AI development company Vilnius',
      'individualūs DI sprendimai įmonėms',
    ],
    canonical: '/services/custom-ai-solutions',
    modifiedTime: '2026-12-17',
    lt: {
      title: 'Individualūs DI sprendimai įmonėms Lietuvoje',
      description:
        'Individualūs DI sprendimai įmonėms Lietuvoje ir ES: DI pritaikome jūsų procesui, išbandome jūsų pačių duomenimis, o svarbius žingsnius tvirtina žmonės.',
    },
  },
  aiAgents: {
    title: 'Custom AI Agent Development Services in the EU',
    description:
      'Custom AI agent development for companies in Lithuania and the EU: agents that sort requests and update CRM and ERP records, and a person approves key actions.',
    keywords: [
      'custom AI agent development',
      'custom AI agents for business',
      'AI agent development',
      'AI agents Lithuania',
      'DI agentų kūrimas verslui',
    ],
    canonical: '/services/ai-agents',
    modifiedTime: '2026-12-22',
    lt: {
      title: 'AI agentai Lietuvoje: kūrimas ir diegimas įmonėms',
      description:
        'AI (DI) agentų kūrimas įmonėms Lietuvoje ir ES: agentai rūšiuoja užklausas, atnaujina CRM ir ERP įrašus, o svarbius veiksmus pirma patvirtina žmogus.',
    },
  },
  processAutomation: {
    title: 'AI Business Process Automation Services in the EU',
    description:
      'AI business process automation services in Lithuania and the EU: less manual work on e-mails, orders and invoices, starting with one process and a pilot.',
    keywords: [
      'AI business process automation services',
      'AI business process automation',
      'business process automation with AI',
      'AI workflow automation',
      'verslo procesų automatizavimo paslaugos',
      'verslo procesų automatizavimas su DI',
    ],
    canonical: '/services/process-automation',
    modifiedTime: '2026-12-22',
    lt: {
      title: 'Verslo procesų automatizavimo paslaugos su DI',
      description:
        'Verslo procesų automatizavimo su DI paslaugos Lietuvoje ir ES: mažiau rankinio darbo su el. laiškais, užsakymais ir sąskaitomis, pradedant nuo vieno proceso.',
    },
  },
  documentChecking: {
    title: 'AI Document Checking and Data Extraction',
    description:
      'AI document checking and data extraction for invoices, delivery notes and CMR: AI flags the differences it finds for a named person to approve or reject.',
    keywords: [
      'AI document checking',
      'AI data extraction',
      'invoice and delivery note matching',
      'dokumentų tikrinimas dirbtiniu intelektu',
    ],
    canonical: '/services/document-checking',
    modifiedTime: '2026-12-22',
    lt: {
      title: 'Dokumentų tikrinimas dirbtiniu intelektu',
      description:
        'Dokumentų tikrinimas dirbtiniu intelektu ir duomenų išgavimas: sąskaitos, važtaraščiai, CMR. Rastus nesutapimus patvirtina arba atmeta vardu nurodytas žmogus.',
    },
  },
  // Part of document checking, outside the catalog of six (MORE_SERVICE_KEYS): incoming supplier invoices, from the
  // reviewed copy marketing/seo-2026-12/content/wave2/invoice-checking/{en,lt}.md. Dated by the day it went live; its
  // "what applies now" section names the day its facts were checked (18 Dec 2026).
  invoiceChecking: {
    title: 'AI Invoice Processing and Checking in Lithuania',
    description:
      'AI reads and checks supplier invoices before they reach your books: supplier and VAT number, duplicates, totals and the order. PDFs, scans and e-invoices.',
    keywords: [
      'AI invoice processing',
      'AI invoice checking',
      'invoice data extraction',
      'supplier invoice verification',
      'sąskaitų faktūrų skaitmenizavimas',
      'sąskaitų faktūrų tikrinimas',
    ],
    canonical: '/services/invoice-checking',
    modifiedTime: '2026-12-22',
    lt: {
      title: 'Sąskaitų skaitmenizavimas ir tikrinimas su DI',
      description:
        'Automatinis sąskaitų nuskaitymas ir tikrinimas: tiekėjas, PVM kodas, dublikatai, sumos ir užsakymas. PDF, skenuotos ir e. sąskaitos. Sprendžia žmogus.',
    },
  },
  aiStrategy: {
    title: 'AI Consulting and Adoption Strategy in Lithuania',
    description:
      'AI adoption strategy for companies in Lithuania and the EU, SMEs included: find where AI pays off, check your data, plan a roadmap and train your team.',
    keywords: [
      'AI adoption strategy for companies',
      'AI consultancy',
      'AI consulting for SMEs',
      'dirbtinio intelekto diegimas įmonėje',
    ],
    canonical: '/services/ai-strategy',
    // 18 Dec 2026: the training question links the AI training page
    modifiedTime: '2026-12-22',
    lt: {
      title: 'Dirbtinio intelekto diegimas Lietuvos įmonėse',
      description:
        'Dirbtinio intelekto diegimas įmonėje Lietuvoje ir ES: randame, kur DI atsiperka, įvertiname duomenis, sudarome veiksmų planą ir mokome komandą. Tinka ir MVĮ.',
    },
  },
  aiProductDevelopment: {
    title: 'AI Product Development and Prototyping in the EU',
    description:
      'AI product development for companies in Lithuania and the EU: test your idea with a working prototype in weeks, then go live with people approving key steps.',
    keywords: ['AI product development', 'AI prototyping', 'LLM integration', 'DI produktų kūrimas'],
    canonical: '/services/ai-product-development',
    modifiedTime: '2026-12-22',
    lt: {
      title: 'DI produktų ir prototipų kūrimas Lietuvoje ir ES',
      description:
        'DI produktų kūrimas įmonėms Lietuvoje ir ES: idėją per kelias savaites išbandote veikiančiu prototipu, o paleidus produktą svarbius žingsnius tvirtina žmonės.',
    },
  },
  // AI training for companies (/services/ai-training), the same kind of service page, outside the catalog of six. The
  // metaTitle and metaDescription of its page copy (service-pages/content/{en,lt}/ai-training.ts), written 18 Dec 2026
  aiTraining: {
    title: 'AI Training for Companies: Employees and Managers',
    description:
      'AI training for companies, live online: safe use of AI at work, company AI rules, AI for managers and hands-on practice, in a 2-hour or half-day format.',
    keywords: [
      'AI training for companies',
      'AI training for employees',
      'AI training for managers',
      'AI literacy training',
      'dirbtinio intelekto mokymai įmonėms',
    ],
    canonical: '/services/ai-training',
    modifiedTime: '2026-12-22',
    lt: {
      title: 'Dirbtinio intelekto mokymai įmonėms ir vadovams',
      description:
        'Dirbtinio intelekto (AI) mokymai įmonėms nuotoliu, realiuoju laiku: saugus naudojimas, įmonės taisyklės, DI vadovams ir praktika. 2 valandos arba pusė dienos.',
    },
  },
  contact: {
    title: 'Contact Us: Vilnius, Lithuania',
    description:
      'Talk to our team in Vilnius, Lithuania about AI adoption, AI agents or a new AI product, or about the quality and reliability of your software.',
    keywords: ['AI project inquiry', 'AI consulting contact', 'software consultancy Vilnius', ...KEYWORD_SETS.core],
    canonical: '/contact',
    modifiedTime: CONTENT_UPDATED,
    lt: {
      title: 'Kontaktai: Vilnius, Lietuva',
      description:
        'Susisiekite dėl DI sprendimų, DI agentų ar verslo procesų automatizavimo jūsų įmonėje. Atsakome per vieną darbo dieną.',
    },
  },
  // AI-inclusive wording since the AI posts went live (content.md section 5; the Lithuanian text is new)
  blog: {
    title: 'Insights on AI and Software Engineering',
    description:
      'Practical articles on putting AI to work in a business and on building reliable software: AI agents, data security, testing, refactoring and CI/CD.',
    keywords: ['AI for business', 'AI agents', 'data security for AI', ...KEYWORD_SETS.architecture, ...KEYWORD_SETS.testing, 'software engineering blog'],
    canonical: '/blog',
    // 22 Dec 2026: the cards of the AI Act and AI tool choice posts
    modifiedTime: '2026-12-22',
    lt: {
      title: 'Straipsniai apie DI ir programinės įrangos kūrimą',
      description:
        'Praktiniai straipsniai apie DI naudojimą versle ir patikimos programinės įrangos kūrimą: DI agentai, duomenų saugumas, testavimas, refaktoringas ir CI/CD.',
    },
  },
  // AI glossary for business buyers, English and Lithuanian (src/app/[lang]/ai-glossary/). Set modifiedTime to the
  // day it goes live, and again whenever a definition changes.
  aiGlossary: {
    title: 'AI Glossary for Business: Key Terms Explained',
    description:
      'Plain definitions of the AI terms business owners meet when buying or using AI, from AI agents and RAG to guardrails, GDPR and the EU AI Act.',
    keywords: [
      'AI glossary',
      'AI terms for business',
      'AI terminology explained',
      'AI agent definition',
      'retrieval-augmented generation',
      'EU AI Act terms',
      'DI terminų žodynas',
      'dirbtinio intelekto terminai',
    ],
    canonical: '/ai-glossary',
    // 22 Dec 2026: links to the AI training page and to the AI Act and AI tool choice posts
    modifiedTime: '2026-12-22',
    lt: {
      title: 'Dirbtinio intelekto terminų žodynas verslui',
      description:
        'Paprasti DI terminų paaiškinimai verslui: nuo DI agentų ir RAG iki apsaugos priemonių, BDAR ir DI akto. Prie kiekvieno termino nuoroda į paslaugą ar straipsnį.',
    },
  },
  privacy: {
    title: 'Privacy Policy and GDPR Information',
    description:
      'How Maxwell software solutions, MB handles personal data under the GDPR and Lithuanian law: purposes, legal bases, recipients, retention and your rights.',
    keywords: ['privacy policy', 'data protection', 'GDPR'],
    canonical: '/privacy',
    modifiedTime: LEGAL_UPDATED.iso,
    lt: {
      title: 'Privatumo politika ir BDAR informacija',
      description:
        'Kaip Maxwell software solutions, MB tvarko asmens duomenis pagal BDAR ir Lietuvos teisę: tikslai, teisiniai pagrindai, gavėjai, saugojimas ir jūsų teisės.',
    },
  },
  security: {
    title: 'Security and Vulnerability Reporting',
    description:
      'How to report a vulnerability to Maxwell software solutions, MB, what to expect, safe harbour for good-faith research, and how we protect data.',
    keywords: ['security practices', 'data security', 'vulnerability disclosure'],
    canonical: '/security',
    modifiedTime: LEGAL_UPDATED.iso,
    lt: {
      title: 'Saugumas ir pranešimai apie saugumo spragas',
      description:
        'Kaip pranešti Maxwell software solutions, MB apie spragą, ko tikėtis, kokią apsaugą suteikiame sąžiningiems tyrėjams ir kaip saugome duomenis.',
    },
  },
  terms: {
    title: 'Website Terms of Use and Provider Details',
    description:
      'Who operates the Maxwell Software Solutions website and the terms for using it: intellectual property, limitation of liability, Lithuanian law and courts.',
    keywords: ['terms of use', 'legal'],
    canonical: '/terms',
    modifiedTime: LEGAL_UPDATED.iso,
    lt: {
      title: 'Svetainės naudojimo sąlygos',
      description:
        'Kas valdo Maxwell Software Solutions svetainę ir kokios jos naudojimo sąlygos: intelektinė nuosavybė, atsakomybės apribojimas, Lietuvos teisė ir teismai.',
    },
  },
  caseStudies: {
    title: 'Real AI Work: Case Studies',
    description:
      'Real AI work: AI document processing for a law firm, an AI review loop on a live website, a multi-model AI orchestrator and an LED neon-sign builder.',
    keywords: [
      'AI case studies',
      'AI document processing',
      'AI agents',
      'multi-model AI orchestration',
      'AI development company Vilnius',
    ],
    canonical: '/case-studies',
    modifiedTime: '2026-12-22',
    lt: {
      title: 'Tikri DI projektai: atvejų studijos',
      description:
        'Ką esame sukūrę naudodami DI: dokumentų apdorojimas, DI agentas veikiančioje svetainėje ir kelių DI modelių orkestravimas.',
    },
  },
  startASprint: {
    title: 'Sprint-in-a-Box: Build Your MVP in 2 Weeks',
    description:
      'A focused 2-week development sprint for founders and product teams: discovery call, written scope, tested code and full handoff, at a fixed price.',
    keywords: ['sprint delivery', 'fixed price sprint', 'engineering sprint', ...KEYWORD_SETS.core],
    canonical: '/start-a-sprint',
    modifiedTime: '2026-12-22',
  },
  servicesPackages: {
    title: 'Software Engineering Packages: Audit, Sprint, CTO',
    description:
      'Compare five software engineering packages: Code Health Audit, Sprint-in-a-Box, Engineering Partner Retainer, CI/CD Accelerator and Fractional CTO.',
    keywords: ['engineering service packages', 'code audit package', 'software retainer', ...KEYWORD_SETS.core],
    canonical: '/services/packages',
    modifiedTime: '2026-12-22',
  },
  advisory: {
    title: 'CTO-in-a-Box: Async Advice for Startup Founders',
    description:
      'Senior technical advice on a monthly subscription: async video reviews, a monthly strategy call and quick answers on Slack or e-mail. Cancel anytime.',
    keywords: ['fractional CTO', 'startup CTO advisory', 'async technical advisory', 'CTO as a service', ...KEYWORD_SETS.core],
    canonical: '/advisory',
    modifiedTime: '2026-12-22',
  },
  codeHealthScore: {
    title: 'Code Health Score: Free Self-Assessment Quiz',
    description:
      'Rate your codebase in 2 minutes: 15 questions on testing, deployment, security and engineering practice, with an instant score and next steps.',
    keywords: ['code health score', 'codebase assessment', 'engineering practices quiz', 'technical debt assessment', ...KEYWORD_SETS.core],
    canonical: '/code-health-score',
    modifiedTime: '2026-12-22',
  },
  // The three engineering service pages Google had not indexed by 17 Dec 2026; expanded on 18 Dec (when, how it
  // works, related services and articles, more questions)
  codeAudit: {
    title: 'Code Audit Services: Roadmap in 5 Business Days',
    description:
      'Independent code audit of architecture, tests, CI/CD, security, performance and technical debt. Written report and prioritised roadmap in 5 business days.',
    keywords: ['code audit services', 'code review service', 'technical debt assessment', 'code quality review', ...KEYWORD_SETS.core],
    canonical: '/services/code-audit',
    modifiedTime: '2026-12-22',
  },
  fractionalCTO: {
    title: 'Fractional CTO Services in Lithuania and the EU',
    description:
      'Part-time CTO for startups and scale-ups in Lithuania and the EU: architecture, hiring, vendor choices and investor due diligence, from 4 hours a week.',
    keywords: ['fractional cto europe', 'fractional cto lithuania', 'part-time cto startup', 'fractional cto services', ...KEYWORD_SETS.core],
    canonical: '/services/fractional-cto',
    modifiedTime: '2026-12-22',
  },
  hireDeveloper: {
    title: 'Hire Senior React and Node.js Developers in the EU',
    description:
      'Add senior React, Next.js and Node.js engineers from Lithuania to your team without recruitment fees. Start in 1 to 2 weeks, on a sprint or monthly retainer.',
    keywords: ['hire react developer lithuania', 'hire next.js developer', 'outsource development europe', 'hire senior developer', ...KEYWORD_SETS.core],
    canonical: '/services/hire-developer',
    modifiedTime: '2026-12-22',
  },
  websiteScanner: {
    title: 'Free Website Scanner: Performance, Security, SEO',
    description:
      'Scan any website for free. Get instant scores for performance (Core Web Vitals), security headers, SEO, and accessibility. Powered by Google PageSpeed Insights.',
    keywords: ['website scanner', 'website health check', 'site speed test', 'security headers check', 'SEO audit tool', 'web performance', ...KEYWORD_SETS.core],
    canonical: '/website-scanner',
    modifiedTime: '2026-12-22',
  },
  // Lithuanian-only page on its own /lt/ address; the title is used whole (no brand suffix), see the page file
  documentCrossCheckLt: {
    title: 'Dokumentų sutikrinimas su DI: sąskaitos, važtaraščiai, CMR',
    description:
      'DI palygina sąskaitas, važtaraščius, CMR, brėžinius ir sertifikatus ir pažymi, kas nesutampa. Kiekvieną eilutę tvirtina žmogus. Dirbame nuotoliu.',
    keywords: [
      'dokumentų sutikrinimas',
      'dokumentų nesutapimai',
      'važtaraščio ir sąskaitos palyginimas',
      'CMR tikrinimas',
      'DI dokumentų tikrinimas',
      'dirbtinis intelektas verslui',
    ],
    canonical: '/lt/dokumentu-sutikrinimas',
    modifiedTime: '2026-12-22',
  },
  // Free in-browser tool, Lithuanian only, same /lt/ rules as the page above
  listCompareLt: {
    title: 'Kaip palyginti du Excel stulpelius nemokamai | Maxwell',
    description:
      'Įklijuokite du „Excel“ stulpelius ar sąrašus iš PDF ir iš karto pamatysite, kurie kodai ar kiekiai nesutampa. Veikia naršyklėje, duomenys nesiunčiami.',
    keywords: [
      'kaip palyginti du stulpelius excel',
      'sąrašų palyginimas',
      'Excel sąrašų palyginimas',
      'sąskaitos ir važtaraščio palyginimas',
      'kiekių palyginimas',
      'nemokamas įrankis',
    ],
    canonical: '/lt/sarasu-palyginimas',
    modifiedTime: '2026-12-24',
  },
  // Lithuanian guides for people who move orders and invoices into their system or fill in consignment notes, live since
  // 24 Dec 2026; src/app/components/guides/guides.ts
  rivileImportLt: {
    title: 'Rivilė: duomenų importas, API ir užsakymų įkėlimas | Maxwell',
    description:
      'Kaip į „Rivilę“ įkelti užsakymus: EIP failas, „Rivile GAMA“ API, „Rivile ERP“, reikalavimai, kainos, būtini laukai ir ką išbandyti pirmiausia.',
    keywords: ['rivilė duomenų importas', 'rivilė importas', 'rivilė API', 'rivilė GAMA API', 'rivilė API kaina', 'užsakymų importas į rivilę'],
    canonical: '/lt/rivile-importas',
    publishedTime: '2026-12-24',
    modifiedTime: '2026-12-25',
  },
  rivileInvoicesLt: {
    title: 'Rivilė: sąskaitų importas failu, per API ar iš PDF | Maxwell',
    description:
      'Kaip tiekėjų sąskaitas įkelti į „Rivile GAMA“ ir „Rivile ERP“: EIP failas, API, PDF skaitmeninimas, būtini laukai, kodai ir ką patikrina žmogus.',
    keywords: ['rivilė sąskaitų importas', 'sąskaitų importas į rivilę', 'rivilė pirkimo sąskaitos', 'rivilė OCR', 'sąskaitų skaitmenizavimas rivilė'],
    canonical: '/lt/rivile-saskaitu-importas',
    publishedTime: '2026-12-24',
    modifiedTime: '2026-12-25',
  },
  finvaldaImportLt: {
    title: 'Finvalda: importas iš Excel, API ir užsakymai | Maxwell',
    description:
      'Kaip į „Finvaldą“ įkelti klientų užsakymus: operacijų importas iš „Excel“, būtini duomenys, „Finvaldos“ API, reikalingi moduliai ir dažnos klaidos.',
    keywords: ['finvalda importas', 'finvalda API', 'finvalda importas iš excel', 'pardavimo rezervavimas finvalda'],
    canonical: '/lt/finvalda-importas',
    publishedTime: '2026-12-24',
    modifiedTime: '2026-12-25',
  },
  orderIntakeLt: {
    title: 'Užsakymų valdymas: nuo el. laiško iki sistemos | Maxwell',
    description:
      'Užsakymų priėmimas laišku, PDF, „Excel“ forma, savitarna ar EDI: kada kuris būdas tinka, prekių užsakymo formos pavyzdys ir ko reikia sistemai.',
    keywords: ['užsakymų valdymas', 'užsakymų valdymo sistema', 'užsakymų priėmimas', 'užsakymo forma pavyzdys', 'prekių užsakymo forma'],
    canonical: '/lt/uzsakymu-valdymas',
    publishedTime: '2026-12-24',
    modifiedTime: '2026-12-25',
  },
  cmrGuideLt: {
    title: 'CMR važtaraštis: pavyzdys, pildymas ir klaidos | Maxwell',
    description:
      'Užpildytas CMR važtaraščio pavyzdys langelis po langelio, tuščia forma PDF ir „Excel“, dažnos klaidos, pretenzijų terminai ir 0 proc. PVM įrodymai.',
    keywords: ['cmr važtaraštis', 'cmr važtaraštis pavyzdys', 'cmr pildymas', 'cmr forma pdf', 'cmr blankas excel', 'krovinio važtaraštis'],
    canonical: '/lt/cmr-vaztarastis',
    publishedTime: '2026-12-24',
    modifiedTime: '2026-12-25',
  },
  waybillLt: {
    title: 'Krovinio važtaraštis: forma, pavyzdys ir i.VAZ | Maxwell',
    description:
      'Krovinio važtaraščio forma PDF ir „Excel“, užpildytas pavyzdys, privalomi duomenys, kiek egzempliorių reikia ir kada duomenis teikti į i.VAZ.',
    keywords: ['krovinio važtaraštis', 'krovinio važtaraštis forma', 'krovinio važtaraštis pavyzdys', 'krovinio važtaraštis pdf', 'i.VAZ'],
    canonical: '/lt/krovinio-vaztarastis',
    publishedTime: '2026-12-24',
    modifiedTime: '2026-12-25',
  },
  packingListLt: {
    title: 'Pakavimo lapas (packing list): pavyzdys ir forma | Maxwell',
    description:
      'Užpildytas pakavimo lapo (packing list) pavyzdys lietuvių ir anglų kalbomis, tuščia „Excel“ forma ir kas turi sutapti su sąskaita ir CMR važtaraščiu.',
    keywords: ['pakavimo lapas', 'pakavimo lapas pavyzdys', 'packing list pavyzdys'],
    canonical: '/lt/pakavimo-lapas',
    publishedTime: '2026-12-26',
    modifiedTime: '2026-12-26',
  },
  vatInvoiceLt: {
    title: 'PVM sąskaita faktūra: pavyzdys ir Excel forma | Maxwell',
    description:
      'Užpildytas PVM sąskaitos faktūros pavyzdys, privalomi rekvizitai pagal PVM įstatymo 80 straipsnį ir tuščia „Excel“ forma lietuvių ir anglų kalbomis.',
    keywords: [
      'pvm sąskaita faktūra pavyzdys',
      'sąskaita faktūra pavyzdys',
      'pvm sąskaita faktūra pavyzdys excel',
      'saskaita faktura sablonas excel',
      'privalomi pvm sąskaitos faktūros rekvizitai',
      'pvm sąskaitos faktūros rekvizitai 80 str',
      'saskaita faktura anglu kalba sablonas',
    ],
    canonical: '/lt/pvm-saskaita-faktura-pavyzdys',
    publishedTime: '2026-12-26',
    modifiedTime: '2026-12-26',
  },
  pdfToExcelLt: {
    title: 'Kaip konvertuoti PDF į Excel: keturi būdai | Maxwell',
    description:
      'Kaip PDF lentelę perkelti į „Excel“: pačiame „Excel“, per „Word“, iš paveikslėlio ar per „Google“ diską, ir ką patikrinti po konvertavimo.',
    keywords: ['pdf į excel', 'konvertuoti pdf į excel', 'kaip konvertuoti pdf į excel', 'pdf į excel nemokamai'],
    canonical: '/lt/pdf-i-excel',
    publishedTime: '2026-12-24',
    modifiedTime: '2026-12-25',
  },
  // Free Windows app; its privacy policy is a page of its own, as the Microsoft Store listing links to one
  readAloudForCode: {
    title: 'Read Aloud for Code: Free Windows App',
    description:
      'Free Windows app that reads Claude Code replies aloud as they arrive, plus any snipped screen area or selection. Natural voices, nothing collected.',
    keywords: [
      'read aloud for code',
      'Claude Code text to speech',
      'read aloud Windows app',
      'text to speech for developers',
      'read screen text aloud',
      'offline text to speech Windows',
    ],
    canonical: '/read-aloud-for-code',
    modifiedTime: '2026-12-25',
    lt: {
      title: 'Read Aloud for Code: nemokama Windows programa',
      description:
        'Nemokama Windows programa, garsiai skaitanti Claude Code atsakymus, kai tik jie pasirodo, taip pat iškirptą ekrano sritį ar pažymėtą tekstą. Niekas nerenkama.',
    },
  },
  readAloudPrivacy: {
    title: 'Read Aloud for Code Privacy Policy',
    description:
      'Read Aloud for Code collects nothing. What it reads, what stays on your PC, the online Microsoft voices, and the optional Azure voice.',
    keywords: ['read aloud for code privacy', 'privacy policy'],
    canonical: '/read-aloud-for-code/privacy',
    modifiedTime: READ_ALOUD_PRIVACY_UPDATED.iso,
    lt: {
      title: 'Read Aloud for Code privatumo politika',
      description:
        'Read Aloud for Code nieko nerenka. Ką ji skaito, kas lieka jūsų kompiuteryje, kaip veikia internetiniai Microsoft balsai ir pasirenkamas Azure balsas.',
    },
  },
};

// ============================================================================
// Blog Posts Registry
// ============================================================================

/**
 * Central registry of all blog posts. `title` is the visible H1 (headline, og:title); `seoTitle` is the shorter
 * <title> where the H1 is too long. `publishedTime` is the date shown on the post.
 * @constant
 */
export const BLOG_POSTS: Record<string, BlogPostMeta> = {
  'solid-principles': {
    slug: 'solid-principles',
    title: 'SOLID Principles: The Foundation of Clean Code',
    seoTitle: 'SOLID Principles: The Foundation of Clean Code',
    description:
      'Master the five SOLID principles that form the foundation of clean, maintainable, and scalable software architecture.',
    excerpt:
      'Learn how Single Responsibility, Open-Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion principles create robust software.',
    keywords: [...KEYWORD_SETS.architecture, 'SOLID', 'object-oriented design', 'software principles'],
    canonical: '/blog/solid-principles',
    ogType: 'article' as const,
    author: 'Maxwell Software Solutions',
    publishedTime: '2024-12-19T00:00:00.000Z',
    modifiedTime: CONTENT_UPDATED,
    readTime: '3 min read',
    category: 'Software Architecture',
    tags: ['SOLID', 'Clean Code', 'Architecture', 'Design Patterns'],
  },
  'test-driven-development': {
    slug: 'test-driven-development',
    title: 'Test-Driven Development: Building Business Confidence Through Code Quality',
    seoTitle: 'Test-Driven Development: A Practical Guide',
    description:
      'Discover how TDD reduces costs, improves reliability, and delivers business value. Learn why leading companies invest in test-driven development.',
    excerpt:
      'Discover the Red-Green-Refactor cycle and how TDD improves code quality, reduces bugs, and accelerates development.',
    keywords: [...KEYWORD_SETS.testing, 'TDD tutorial', 'red green refactor', 'unit testing'],
    canonical: '/blog/test-driven-development',
    ogType: 'article',
    author: 'Maxwell Software Solutions',
    publishedTime: '2024-12-19T00:00:00.000Z',
    modifiedTime: '2026-12-11',
    readTime: '4 min read',
    category: 'Business Value',
    tags: ['TDD', 'Testing', 'Quality Assurance', 'Best Practices'],
  },
  'refactoring-legacy-code': {
    slug: 'refactoring-legacy-code',
    title: 'Refactoring Legacy Code: Complete Guide to Modernizing Your Software Architecture',
    seoTitle: 'Refactoring Legacy Code Safely, Step by Step',
    description:
      'How to refactor old code without breaking it: tests and rollback first, then small steps, with the Strangler Fig pattern, a worked example and common mistakes.',
    excerpt: 'Transform unmaintainable legacy code into clean, testable systems without breaking production.',
    keywords: [...KEYWORD_SETS.core, 'legacy code refactoring', 'code modernization', 'technical debt'],
    canonical: '/blog/refactoring-legacy-code',
    ogType: 'article',
    author: 'Maxwell Software Solutions',
    publishedTime: '2024-12-19T00:00:00.000Z',
    modifiedTime: '2026-12-17',
    readTime: '6 min read',
    category: 'Software Modernization',
    tags: ['Refactoring', 'Legacy Code', 'Technical Debt', 'Code Quality'],
  },
  'microservices-architecture': {
    slug: 'microservices-architecture',
    title: 'Microservices Architecture: When to Use & How to Succeed',
    seoTitle: 'Microservices Architecture: When and How to Use It',
    description:
      'Learn when microservices make sense, common patterns, pitfalls to avoid, and proven strategies for building distributed systems that scale.',
    excerpt:
      'Navigate the complexity of microservices with practical guidance on service boundaries, communication patterns, and operational excellence.',
    keywords: [...KEYWORD_SETS.architecture, 'microservices', 'distributed systems', 'API design'],
    canonical: '/blog/microservices-architecture',
    ogType: 'article',
    author: 'Maxwell Software Solutions',
    publishedTime: '2024-12-21T00:00:00.000Z',
    modifiedTime: CONTENT_UPDATED,
    readTime: '5 min read',
    category: 'Software Architecture',
    tags: ['Microservices', 'Architecture', 'Distributed Systems', 'Scalability'],
  },
  'ci-cd-pipelines': {
    slug: 'ci-cd-pipelines',
    title: 'Modern CI/CD Pipelines: Automating Your Software Delivery',
    // Search Console, 28 days to 15 Dec 2026: "ci cd automation", "ci/cd automation", "modern ci cd pipeline"
    seoTitle: 'CI/CD Automation: Stages of a Modern Pipeline',
    description:
      'A modern CI/CD pipeline stage by stage: build, tests, security scans, staging and release, with blue-green and canary deployment, and DORA metrics to watch.',
    excerpt:
      'Master continuous integration and deployment with practical examples of pipeline configuration, testing strategies, and deployment automation.',
    keywords: [...KEYWORD_SETS.devops, 'pipeline automation', 'deployment strategies', 'build automation'],
    canonical: '/blog/ci-cd-pipelines',
    ogType: 'article',
    author: 'Maxwell Software Solutions',
    publishedTime: '2024-12-22T00:00:00.000Z',
    // 22 Dec 2026: sources, the 2016 DevOps report sentence and today's DORA metrics
    modifiedTime: '2026-12-22',
    readTime: '6 min read',
    category: 'DevOps & Automation',
    tags: ['CI/CD', 'DevOps', 'Automation', 'Deployment'],
  },
  'api-design-best-practices': {
    slug: 'api-design-best-practices',
    title: 'API Design Best Practices: Building RESTful APIs That Scale',
    // Search Console, 28 days to 15 Dec 2026: "api design principles", "api design", "api design best practices",
    // "rest api best practices", "best practices for rest api design"
    seoTitle: 'API Design Principles and REST Best Practices',
    description:
      'API design principles with REST examples: how to name resources, which HTTP methods and status codes to use, and how to handle versions, errors and security.',
    excerpt:
      'Create APIs that developers love with clear naming conventions, proper versioning, comprehensive documentation, and robust error handling.',
    keywords: [...KEYWORD_SETS.architecture, 'API design', 'REST API', 'API best practices', 'web services'],
    canonical: '/blog/api-design-best-practices',
    ogType: 'article',
    author: 'Maxwell Software Solutions',
    publishedTime: '2024-12-20T00:00:00.000Z',
    // 22 Dec 2026: sources for REST and the status codes, 422 under its current name
    modifiedTime: '2026-12-22',
    readTime: '4 min read',
    category: 'API Development',
    tags: ['API Design', 'REST', 'Web Services', 'Best Practices'],
  },
  'code-health-audit-business-impact': {
    slug: 'code-health-audit-business-impact',
    title: 'How to Know When Your Codebase Is Slowing Down Your Business',
    seoTitle: 'Is Your Codebase Slowing Down Your Business?',
    description:
      'Technical debt has a real business cost: missed estimates, slow onboarding and growing maintenance. The symptoms, and what a code health audit shows.',
    excerpt:
      'Technical debt and code health audit guide for CTOs and engineering leaders: the real symptoms and business costs of an unhealthy codebase.',
    keywords: [...KEYWORD_SETS.core, 'code health audit', 'technical debt cost'],
    canonical: '/blog/code-health-audit-business-impact',
    ogType: 'article',
    author: 'Maxwell Software Solutions',
    publishedTime: '2026-03-28T00:00:00.000Z',
    modifiedTime: CONTENT_UPDATED,
    readTime: '6 min read',
    category: 'Code Health',
    tags: ['Code Health', 'Technical Debt', 'Code Quality'],
  },
  'what-to-expect-2-week-sprint': {
    slug: 'what-to-expect-2-week-sprint',
    title: 'What to Expect From a 2-Week Software Sprint (And When It Makes Sense)',
    seoTitle: 'What to Expect From a 2-Week Software Sprint',
    description:
      'What fits in a 2-week software sprint, what does not, how a well-run sprint works and when an MVP sprint makes sense for your team.',
    excerpt:
      'Rapid software development guide: what fits in a 2-week sprint, how the Maxwell Sprint-in-a-Box works, and when it makes sense for your team.',
    keywords: ['2-week sprint', 'MVP sprint', 'rapid software development', 'sprint delivery'],
    canonical: '/blog/what-to-expect-2-week-sprint',
    ogType: 'article',
    author: 'Maxwell Software Solutions',
    publishedTime: '2026-03-28T00:00:00.000Z',
    modifiedTime: CONTENT_UPDATED,
    readTime: '6 min read',
    category: 'Rapid Development',
    tags: ['Sprint', 'MVP', 'Rapid Development'],
  },
  // The 8 AI posts by Mantas Maxwell Brasiunas, English and Lithuanian (./blog-ai-posts.ts holds their text)
  ...AI_BLOG_POSTS,
};

// ============================================================================
// Service Offerings
// ============================================================================

/**
 * The six core AI services, keyed by their section id on /services, then the services outside the catalog
 * (MORE_SERVICE_KEYS). Feeds the Service nodes of the structured data.
 * @constant
 */
export const SERVICES: Readonly<Record<ServiceKey, ServiceOffering>> = {
  'custom-ai-solutions': {
    serviceType: 'Custom AI development',
    pageKey: 'customAiSolutions',
    en: {
      name: 'Custom AI solutions for business',
      description:
        'AI built around one business problem, from the first use case to a system the team uses every day.',
    },
    lt: {
      name: 'Individualūs DI sprendimai verslui',
      description:
        'DI sprendimas, sukurtas vienai konkrečiai verslo problemai spręsti: nuo pirmojo taikymo atvejo iki sistemos, kuria komanda naudojasi kasdien.',
    },
  },
  'ai-agents': {
    serviceType: 'AI agent development',
    pageKey: 'aiAgents',
    en: {
      name: 'AI agents and automation',
      description:
        'Agents that do real work in your CRM, ERP, documents and ticketing, with people approving the steps that matter.',
    },
    lt: {
      name: 'DI agentai ir automatizavimas',
      description:
        'Agentai, kurie atlieka konkrečias užduotis jūsų CRM, ERP, dokumentų ir užklausų valdymo sistemose, o svarbius veiksmus tvirtina žmonės.',
    },
  },
  'process-automation': {
    serviceType: 'Business process automation',
    pageKey: 'processAutomation',
    en: {
      name: 'Business process automation with AI',
      description:
        'Repetitive office work such as e-mails, orders, invoices and requests handled by AI, with people approving the steps that matter.',
    },
    lt: {
      name: 'Verslo procesų automatizavimas su DI',
      description:
        'Pasikartojantį biuro darbą, pavyzdžiui, el. laiškų, užsakymų, sąskaitų ir užklausų tvarkymą, atlieka DI, o svarbius veiksmus tvirtina žmonės.',
    },
  },
  'document-checking': {
    serviceType: 'Document processing and data extraction',
    pageKey: 'documentChecking',
    en: {
      name: 'AI document checking and data extraction',
      description:
        'AI that reads contracts, invoices and forms, checks them against lists and rules, and fills the results into spreadsheets or business systems.',
    },
    lt: {
      name: 'Dokumentų tikrinimas ir duomenų išgavimas su DI',
      description:
        'DI perskaito sutartis, sąskaitas ir formas, sutikrina jas su sąrašais ir taisyklėmis, o rezultatus perkelia į skaičiuokles ar verslo sistemas.',
    },
  },
  'ai-strategy': {
    serviceType: 'AI consulting',
    pageKey: 'aiStrategy',
    en: {
      name: 'AI adoption and strategy',
      description:
        'Find the use cases worth doing, check that your data and systems are ready, plan the roadmap and governance, and train your team.',
    },
    lt: {
      name: 'DI diegimas ir strategija',
      description:
        'Atrenkame vertingas DI taikymo galimybes, įvertiname duomenų ir sistemų pasirengimą, parengiame veiksmų planą bei valdymo taisykles ir mokome jūsų komandą.',
    },
  },
  'ai-products': {
    serviceType: 'AI product development',
    pageKey: 'aiProductDevelopment',
    en: {
      name: 'AI product development',
      description:
        'LLM features, knowledge assistants and integrations with the major model providers, or with open and local models.',
    },
    lt: {
      name: 'DI produktų kūrimas',
      description:
        'LLM pagrįstos funkcijos, žinių asistentai ir integracijos su pagrindiniais modelių tiekėjais arba su atviraisiais ir vietoje veikiančiais modeliais.',
    },
  },
  // Outside the catalog of six (MORE_SERVICE_KEYS); the owner's facts of 18 Dec 2026
  'ai-training': {
    serviceType: 'AI literacy training for employees',
    pageKey: 'aiTraining',
    en: {
      name: 'AI training for companies',
      description:
        'Live online training by video call, in Lithuanian or English: safe use of AI at work, company AI rules, AI for managers and hands-on practice, in a 2-hour session for all staff or a half-day workshop for managers or one team.',
    },
    lt: {
      name: 'Dirbtinio intelekto mokymai įmonėms',
      description:
        'Gyvi nuotoliniai mokymai vaizdo skambučiu, lietuvių arba anglų kalba: saugus DI naudojimas darbe, įmonės DI naudojimo taisyklės, DI vadovams ir praktika. Formatai: 2 valandų užsiėmimas visiems darbuotojams arba pusės dienos dirbtuvės vadovams ar vienai komandai.',
    },
  },
  // Outside the catalog of six (MORE_SERVICE_KEYS), part of document checking. Name: the page's service and breadcrumb
  // name; description: the page's meta description
  'invoice-checking': {
    serviceType: 'Invoice processing and checking',
    pageKey: 'invoiceChecking',
    partOf: 'document-checking',
    availableLanguage: ['lt', 'en'],
    en: {
      name: 'AI invoice processing and checking',
      description: PAGES.invoiceChecking!.description,
    },
    lt: {
      name: 'Sąskaitų faktūrų skaitmenizavimas ir tikrinimas su DI',
      description: PAGES.invoiceChecking!.lt!.description,
    },
  },
};

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Validate that a page key exists in the registry
 * @param key - Page key to validate
 * @returns true if page exists
 */
export function isValidPageKey(key: string): key is keyof typeof PAGES {
  return key in PAGES;
}

/**
 * Validate that a blog slug exists in the registry
 * @param slug - Blog post slug to validate
 * @returns true if blog post exists
 */
export function isValidBlogSlug(slug: string): slug is keyof typeof BLOG_POSTS {
  return slug in BLOG_POSTS;
}

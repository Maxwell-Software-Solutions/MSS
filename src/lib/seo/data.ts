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
import { CONTACT_EMAIL } from '@/app/[lang]/contact/contact.constants';
import { LEGAL_UPDATED } from '@/lib/legal/company';

// ============================================================================
// Dates
// ============================================================================

/**
 * Day the site's content last changed (YYYY-MM-DD, Vilnius). Feeds the sitemap lastmod, og modified time and schema
 * dateModified of every page and post except the legal pages (those follow LEGAL_UPDATED). Set it to the real day of
 * the change; never compute it at build time (every deploy would then look like an edit).
 */
export const CONTENT_UPDATED = '2026-12-10';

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
  /** Estimated reading time */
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
 * One core service, in both languages
 */
export interface ServiceOffering {
  /** schema.org serviceType (English, the same in both languages) */
  serviceType: string;
  en: { name: string; description: string };
  lt: { name: string; description: string };
}

/**
 * FAQ item structure
 */
export interface FAQItem {
  /** Question text */
  question: string;
  /** Answer text */
  answer: string;
}

/**
 * Content calendar item for planning future blog posts
 */
export interface ContentIdea {
  /** Post title */
  title: string;
  /** URL-friendly slug */
  slug: string;
  /** Primary target keyword */
  targetKeyword: string;
  /** Monthly search volume */
  searchVolume: number;
  /** Keyword difficulty */
  difficulty: 'easy' | 'medium' | 'hard';
  /** Content category */
  category: string;
  /** Content tags */
  tags: string[];
  /** Publication status */
  status: 'planned' | 'in-progress' | 'published';
  /** Planned/actual publish date (ISO 8601) */
  publishDate?: string;
  /** Editorial priority */
  priority: 'high' | 'medium' | 'low';
  /** Estimated reading time */
  estimatedReadTime: string;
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
  // Same segment as the root layout, so no " | Maxwell" template: the title is used whole
  home: {
    title: 'Custom AI Solutions and Automation in Vilnius, Lithuania',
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
    modifiedTime: CONTENT_UPDATED,
    lt: {
      title: 'DI sprendimai verslui Lietuvoje ir ES | Maxwell',
      description:
        'Dirbtinio intelekto (AI) sprendimai verslui Lietuvoje ir ES: DI agentai, verslo procesų automatizavimas, dokumentų tikrinimas. Įmonė Vilniuje.',
    },
  },
  // Child pages get " | Maxwell" from the root title template
  about: {
    title: 'About Us: AI Company in Vilnius, Lithuania',
    description:
      'Maxwell software solutions, MB is an AI software company in Vilnius, Lithuania, founded in 2025. Meet the founders and see our company facts.',
    keywords: [...KEYWORD_SETS.ai, 'AI engineers Vilnius', 'AI development team Lithuania', 'software consultancy Vilnius'],
    canonical: '/about',
    modifiedTime: CONTENT_UPDATED,
    lt: {
      title: 'Dirbtinio intelekto įmonė Vilniuje: apie mus',
      description:
        'Maxwell software solutions, MB yra dirbtinio intelekto įmonė Vilniuje, įkurta 2025 m. Susipažinkite su steigėjais ir pagrindiniais įmonės duomenimis.',
    },
  },
  services: {
    title: 'AI Development and Consulting Services in Vilnius',
    description:
      'AI services for companies in Lithuania and the EU: custom AI solutions, AI agents, process automation, document checking, AI strategy and AI products.',
    keywords: [...KEYWORD_SETS.ai, 'AI agents Vilnius', 'AI services Lithuania', ...KEYWORD_SETS.core, 'code quality audit Vilnius'],
    canonical: '/services',
    modifiedTime: CONTENT_UPDATED,
    lt: {
      title: 'Individualūs DI sprendimai ir diegimas įmonėms',
      description:
        'DI paslaugos įmonėms Lietuvoje ir ES: individualūs DI sprendimai, DI agentai, verslo procesų automatizavimas, dokumentų tikrinimas ir DI diegimas.',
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
  blog: {
    title: 'Software Engineering Insights and Guides',
    description:
      'Practical guides on building reliable software: testing, refactoring, CI/CD, API design, architecture and code health, from our team in Vilnius.',
    keywords: [...KEYWORD_SETS.architecture, ...KEYWORD_SETS.testing, 'software engineering blog'],
    canonical: '/blog',
    modifiedTime: CONTENT_UPDATED,
    lt: {
      title: 'Straipsniai apie programinės įrangos kūrimą',
      description:
        'Praktiniai straipsniai apie patikimą programinę įrangą: testavimas, refaktoringas, CI/CD, API projektavimas, architektūra ir kodo kokybė.',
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
        'Kaip pranešti Maxwell software solutions, MB apie spragą, ko tikėtis, apsauga sąžiningiems tyrėjams ir kaip saugome duomenis.',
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
        'Kas valdo Maxwell Software Solutions svetainę ir jos naudojimo sąlygos: intelektinė nuosavybė, atsakomybės apribojimas, Lietuvos teisė ir teismai.',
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
    modifiedTime: CONTENT_UPDATED,
    lt: {
      title: 'Tikras DI darbas: atvejų studijos',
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
    modifiedTime: CONTENT_UPDATED,
  },
  servicesPackages: {
    title: 'Service Packages: Audit, Sprint, Retainer, CTO',
    description:
      'Compare our five engineering packages: Code Health Audit, Sprint-in-a-Box, Engineering Partner Retainer, CI/CD Accelerator and Fractional CTO.',
    keywords: ['engineering service packages', 'code audit package', 'software retainer', ...KEYWORD_SETS.core],
    canonical: '/services/packages',
    modifiedTime: CONTENT_UPDATED,
  },
  advisory: {
    title: 'CTO-in-a-Box: Async Advice for Startup Founders',
    description:
      'Senior technical advice on a monthly subscription: async video reviews, a monthly strategy call and quick answers on Slack or e-mail. Cancel anytime.',
    keywords: ['fractional CTO', 'startup CTO advisory', 'async technical advisory', 'CTO as a service', ...KEYWORD_SETS.core],
    canonical: '/advisory',
    modifiedTime: CONTENT_UPDATED,
  },
  codeHealthScore: {
    title: 'Code Health Score: Free Self-Assessment Quiz',
    description:
      'Rate your codebase in 2 minutes: 15 questions on testing, deployment, security and engineering practice, with an instant score and next steps.',
    keywords: ['code health score', 'codebase assessment', 'engineering practices quiz', 'technical debt assessment', ...KEYWORD_SETS.core],
    canonical: '/code-health-score',
    modifiedTime: CONTENT_UPDATED,
  },
  codeAudit: {
    title: 'Code Audit and Technical Debt Assessment',
    description:
      'An independent code audit of architecture, testing, CI/CD, security, performance and maintainability, with a prioritised roadmap in 5 business days.',
    keywords: ['code audit services', 'code review service', 'technical debt assessment', 'code quality review', ...KEYWORD_SETS.core],
    canonical: '/services/code-audit',
    modifiedTime: CONTENT_UPDATED,
  },
  fractionalCTO: {
    title: 'Fractional CTO: Part-Time Technical Leadership',
    description:
      'Part-time CTO for startups and scale-ups in Lithuania and the EU: architecture, hiring, vendor choices and investor due diligence, month to month.',
    keywords: ['fractional cto europe', 'fractional cto lithuania', 'part-time cto startup', 'fractional cto services', ...KEYWORD_SETS.core],
    canonical: '/services/fractional-cto',
    modifiedTime: CONTENT_UPDATED,
  },
  hireDeveloper: {
    title: 'Hire Senior React and Node.js Developers',
    description:
      'Add senior React, Next.js and Node.js engineers from Lithuania to your team without recruitment fees. Start in 1 to 2 weeks, on a sprint or retainer.',
    keywords: ['hire react developer lithuania', 'hire next.js developer', 'outsource development europe', 'hire senior developer', ...KEYWORD_SETS.core],
    canonical: '/services/hire-developer',
    modifiedTime: CONTENT_UPDATED,
  },
  websiteScanner: {
    title: 'Free Website Scanner: Performance, Security, SEO',
    description:
      'Scan any website for free. Get instant scores for performance (Core Web Vitals), security headers, SEO, and accessibility. Powered by Google PageSpeed Insights.',
    keywords: ['website scanner', 'website health check', 'site speed test', 'security headers check', 'SEO audit tool', 'web performance', ...KEYWORD_SETS.core],
    canonical: '/website-scanner',
    modifiedTime: CONTENT_UPDATED,
  },
  // Lithuanian-only page on its own /lt/ address; the title is used whole (no brand suffix), see the page file
  documentCrossCheckLt: {
    title: 'Dokumentų tikrinimas su DI: sąskaitos, važtaraščiai, CMR',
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
    modifiedTime: CONTENT_UPDATED,
  },
  // Free in-browser tool, Lithuanian only, same /lt/ rules as the page above
  listCompareLt: {
    title: 'Nemokamas sąrašų palyginimas iš Excel ir PDF | Maxwell',
    description:
      'Įklijuokite du sąrašus iš Excel ar PDF ir iš karto pamatykite, kurie kodai ar kiekiai nesutampa. Veikia naršyklėje, duomenys niekur nesiunčiami.',
    keywords: [
      'sąrašų palyginimas',
      'Excel sąrašų palyginimas',
      'sąskaitos ir važtaraščio palyginimas',
      'kiekių palyginimas',
      'nemokamas įrankis',
    ],
    canonical: '/lt/sarasu-palyginimas',
    modifiedTime: CONTENT_UPDATED,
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
    readTime: '8 min read',
    category: 'Software Architecture',
    section: 'Software Engineering',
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
    modifiedTime: CONTENT_UPDATED,
    readTime: '10 min read',
    category: 'Testing',
    section: 'Software Engineering',
    tags: ['TDD', 'Testing', 'Quality Assurance', 'Best Practices'],
  },
  'refactoring-legacy-code': {
    slug: 'refactoring-legacy-code',
    title: 'Refactoring Legacy Code: Complete Guide to Modernizing Your Software Architecture',
    seoTitle: 'Refactoring Legacy Code: Where to Start',
    description:
      'Learn proven strategies for refactoring legacy code, reducing technical debt, and improving software maintainability. Expert tips for modernizing old codebases.',
    excerpt: 'Transform unmaintainable legacy code into clean, testable systems without breaking production.',
    keywords: [...KEYWORD_SETS.core, 'legacy code refactoring', 'code modernization', 'technical debt'],
    canonical: '/blog/refactoring-legacy-code',
    ogType: 'article',
    author: 'Maxwell Software Solutions',
    publishedTime: '2024-12-19T00:00:00.000Z',
    modifiedTime: CONTENT_UPDATED,
    readTime: '12 min read',
    category: 'Refactoring',
    section: 'Software Engineering',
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
    readTime: '15 min read',
    category: 'Architecture',
    section: 'Software Engineering',
    tags: ['Microservices', 'Architecture', 'Distributed Systems', 'Scalability'],
  },
  'ci-cd-pipelines': {
    slug: 'ci-cd-pipelines',
    title: 'Modern CI/CD Pipelines: Automating Your Software Delivery',
    seoTitle: 'Modern CI/CD Pipelines: Automating Delivery',
    description:
      'Learn how to build modern CI/CD pipelines with automated testing, deployment strategies, and DevOps best practices for faster, safer releases.',
    excerpt:
      'Master continuous integration and deployment with practical examples of pipeline configuration, testing strategies, and deployment automation.',
    keywords: [...KEYWORD_SETS.devops, 'pipeline automation', 'deployment strategies', 'build automation'],
    canonical: '/blog/ci-cd-pipelines',
    ogType: 'article',
    author: 'Maxwell Software Solutions',
    publishedTime: '2024-12-22T00:00:00.000Z',
    modifiedTime: CONTENT_UPDATED,
    readTime: '11 min read',
    category: 'DevOps',
    section: 'Software Engineering',
    tags: ['CI/CD', 'DevOps', 'Automation', 'Deployment'],
  },
  'api-design-best-practices': {
    slug: 'api-design-best-practices',
    title: 'API Design Best Practices: Building RESTful APIs That Scale',
    seoTitle: 'API Design Best Practices for RESTful APIs',
    description:
      'Learn essential API design principles, RESTful best practices, versioning strategies, and documentation standards for building scalable, maintainable APIs.',
    excerpt:
      'Create APIs that developers love with clear naming conventions, proper versioning, comprehensive documentation, and robust error handling.',
    keywords: [...KEYWORD_SETS.architecture, 'API design', 'REST API', 'API best practices', 'web services'],
    canonical: '/blog/api-design-best-practices',
    ogType: 'article',
    author: 'Maxwell Software Solutions',
    publishedTime: '2024-12-20T00:00:00.000Z',
    modifiedTime: CONTENT_UPDATED,
    readTime: '9 min read',
    category: 'API Design',
    section: 'Software Engineering',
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
    readTime: '9 min read',
    category: 'Code Health',
    section: 'Software Engineering',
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
    readTime: '8 min read',
    category: 'Rapid Development',
    section: 'Software Engineering',
    tags: ['Sprint', 'MVP', 'Rapid Development'],
  },
};

// ============================================================================
// Service Offerings
// ============================================================================

/**
 * The six core AI services, keyed by their section id on /services. Feeds the Service nodes of the structured data.
 * @constant
 */
export const SERVICES: Readonly<Record<ServiceAnchor, ServiceOffering>> = {
  'custom-ai-solutions': {
    serviceType: 'Custom AI development',
    en: {
      name: 'Custom AI solutions for business',
      description:
        'AI built around one business problem, from the first use case to a system the team uses every day.',
    },
    lt: {
      name: 'Individualūs DI sprendimai verslui',
      description:
        'DI sprendimas, sukurtas vienai konkrečiai verslo problemai: nuo pirmojo taikymo atvejo iki sistemos, kuria komanda naudojasi kasdien.',
    },
  },
  'ai-agents': {
    serviceType: 'AI agent development',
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
    en: {
      name: 'AI adoption and strategy',
      description:
        'Find the use cases worth doing, check that your data and systems are ready, plan the roadmap and governance, and train your team.',
    },
    lt: {
      name: 'DI diegimas ir strategija',
      description:
        'Atrenkame vertingas DI taikymo galimybes, įvertiname duomenų ir sistemų pasirengimą, parengiame veiksmų planą bei valdymo taisykles ir apmokome jūsų komandą.',
    },
  },
  'ai-products': {
    serviceType: 'AI product development',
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
};

// ============================================================================
// FAQ Data
// ============================================================================

/**
 * Frequently asked questions organized by category (old developer-only answers; unused, removed at integration once
 * nothing imports them)
 * @constant
 */
export const FAQS: Record<string, ReadonlyArray<FAQItem>> = {
  general: [
    {
      question: 'What is a code quality audit?',
      answer:
        'A code quality audit is a comprehensive analysis of your codebase to identify technical debt, security vulnerabilities, performance bottlenecks, and maintainability issues. We examine code structure, testing coverage, documentation, and adherence to best practices, delivering actionable recommendations for improvement.',
    },
    {
      question: 'What technologies do you support?',
      answer:
        'We have expertise across modern technology stacks including TypeScript/JavaScript, Python, Java, Go, React, Node.js, and major cloud platforms (AWS, Azure, GCP). Our engineering principles apply regardless of specific technology choices.',
    },
  ],
  services: [
    {
      question: 'How long does a typical engagement last?',
      answer:
        'Engagement duration varies based on project scope. Code quality audits typically take 2-4 weeks, while ongoing reliability engineering or CI/CD optimization projects can range from 2-6 months. We work with you to define clear milestones and deliverables.',
    },
    {
      question: 'Can you help with legacy code?',
      answer:
        'Absolutely. Legacy code transformation is one of our specialties. We use proven refactoring techniques, incremental migration strategies, and comprehensive testing to modernize codebases while minimizing risk to production systems.',
    },
  ],
  process: [
    {
      question: 'Do you work with remote teams?',
      answer:
        'Yes, we work with teams worldwide. Our consultants are experienced in remote collaboration and can integrate seamlessly with your existing processes, whether you prefer daily standups, async communication, or hybrid models.',
    },
    {
      question: 'Do you provide training for our team?',
      answer:
        'Yes, knowledge transfer is a core part of our engagements. We provide hands-on training, documentation, and mentoring to ensure your team can maintain and build upon the improvements we implement together.',
    },
  ],
  pricing: [
    {
      question: 'How do you measure success?',
      answer:
        'We establish concrete metrics at the start of each engagement, such as defect reduction percentage, test coverage improvement, deployment frequency increase, MTTR reduction, or performance gains. Every recommendation includes measurable success criteria.',
    },
  ],
};

// ============================================================================
// Content Calendar (P3-1: Content Strategy)
// ============================================================================

/**
 * Content calendar - planned blog posts
 * Move items to BLOG_POSTS when published
 * Track keyword targets, priorities, and publishing schedule
 */
export const CONTENT_CALENDAR: ContentIdea[] = [
  // High Priority - Q1 2026
  {
    title: 'Code Review Checklist: 15 Things Every Reviewer Should Check',
    slug: 'code-review-checklist',
    targetKeyword: 'code review checklist',
    searchVolume: 2400,
    difficulty: 'easy',
    category: 'Code Quality',
    tags: ['Code Review', 'Best Practices', 'Quality Assurance'],
    status: 'planned',
    priority: 'high',
    estimatedReadTime: '10 min read',
  },
  {
    title: 'Technical Debt: How to Identify, Measure, and Pay It Down',
    slug: 'technical-debt-guide',
    targetKeyword: 'technical debt',
    searchVolume: 3600,
    difficulty: 'medium',
    category: 'Refactoring',
    tags: ['Technical Debt', 'Code Quality', 'Maintenance'],
    status: 'planned',
    priority: 'high',
    estimatedReadTime: '12 min read',
  },
  {
    title: 'The Software Testing Pyramid: A Practical Guide',
    slug: 'testing-pyramid-guide',
    targetKeyword: 'testing pyramid',
    searchVolume: 1900,
    difficulty: 'easy',
    category: 'Testing',
    tags: ['Testing Strategy', 'Unit Testing', 'Integration Testing'],
    status: 'planned',
    priority: 'high',
    estimatedReadTime: '11 min read',
  },

  // Medium Priority - Q2 2026
  {
    title: 'DevOps Security Best Practices: Shift-Left Security',
    slug: 'devops-security-best-practices',
    targetKeyword: 'devops security best practices',
    searchVolume: 1200,
    difficulty: 'medium',
    category: 'DevOps',
    tags: ['Security', 'DevOps', 'CI/CD'],
    status: 'planned',
    priority: 'medium',
    estimatedReadTime: '13 min read',
  },
  {
    title: 'Comparing CI/CD Tools: Jenkins vs GitLab CI vs GitHub Actions',
    slug: 'cicd-tools-comparison',
    targetKeyword: 'ci/cd tools comparison',
    searchVolume: 890,
    difficulty: 'medium',
    category: 'DevOps',
    tags: ['CI/CD', 'Tools', 'Comparison'],
    status: 'planned',
    priority: 'medium',
    estimatedReadTime: '15 min read',
  },

  // Long-tail keywords - Q3 2026
  {
    title: 'How to Reduce Technical Debt in Legacy Systems',
    slug: 'reduce-technical-debt-legacy-systems',
    targetKeyword: 'how to reduce technical debt legacy systems',
    searchVolume: 320,
    difficulty: 'easy',
    category: 'Refactoring',
    tags: ['Legacy Code', 'Technical Debt', 'Refactoring'],
    status: 'planned',
    priority: 'medium',
    estimatedReadTime: '14 min read',
  },
  {
    title: 'What is Observability in Software Engineering?',
    slug: 'what-is-observability',
    targetKeyword: 'what is observability software',
    searchVolume: 450,
    difficulty: 'easy',
    category: 'Reliability',
    tags: ['Observability', 'Monitoring', 'DevOps'],
    status: 'planned',
    priority: 'low',
    estimatedReadTime: '9 min read',
  },
];

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Get all FAQ items flattened into a single array
 * @returns All FAQ items across all categories
 */
export function getAllFAQs(): FAQItem[] {
  return Object.values(FAQS).flat();
}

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

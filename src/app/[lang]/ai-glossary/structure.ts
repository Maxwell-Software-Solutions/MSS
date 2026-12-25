/**
 * Language-neutral structure of the AI glossary: /ai-glossary in English, /ai-glossary?lang=lt in Lithuanian.
 *
 * The sections in reading order, the terms of each section in reading order, and the pages each term points to. The
 * text of both languages lives in content/en.ts and content/lt.ts, keyed by these ids, so both versions list the same
 * terms in the same order under the same anchors (/ai-glossary#rag and /ai-glossary?lang=lt#rag). Other pages can link
 * a definition as /ai-glossary#<id>; LocalLink adds ?lang=lt on Lithuanian pages and keeps the anchor.
 */

export const GLOSSARY_SECTIONS = [
  {
    id: 'ai-basics',
    terms: [
      'artificial-intelligence',
      'generative-ai',
      'large-language-model',
      'token',
      'hallucination',
      'open-weight-model',
    ],
  },
  {
    id: 'prompts-context-and-knowledge',
    terms: ['prompt', 'context', 'context-window', 'rag', 'embeddings-and-vector-search', 'fine-tuning'],
  },
  {
    id: 'agents-and-safeguards',
    terms: ['ai-agent', 'tool-use', 'mcp', 'human-in-the-loop', 'guardrails', 'prompt-injection'],
  },
  {
    id: 'automation-and-documents',
    terms: [
      'business-process-automation',
      'rpa',
      'workflow-orchestration',
      'ocr',
      'document-data-extraction',
      'document-cross-checking',
    ],
  },
  {
    id: 'from-idea-to-production',
    terms: ['use-case', 'proof-of-concept', 'pilot', 'evaluation', 'model-monitoring'],
  },
  {
    id: 'data-protection-and-eu-rules',
    terms: [
      'gdpr',
      'data-processing-agreement',
      'dpia',
      'data-residency',
      'eu-ai-act',
      'provider-and-deployer',
      'high-risk-ai-system',
      'ai-literacy',
      'transparency-obligations',
    ],
  },
] as const;

export type GlossarySectionId = (typeof GLOSSARY_SECTIONS)[number]['id'];
export type GlossaryTermId = (typeof GLOSSARY_SECTIONS)[number]['terms'][number];

/** Every term id in reading order */
export const GLOSSARY_TERM_IDS: readonly GlossaryTermId[] = GLOSSARY_SECTIONS.flatMap((section) => section.terms);

/**
 * The pages a term can point to: the AI service pages and the AI posts, all in the sitemap and all with a
 * Lithuanian version, so LocalLink keeps a Lithuanian reader in Lithuanian.
 */
export const GLOSSARY_LINK_TARGETS = [
  '/services/custom-ai-solutions',
  '/services/ai-agents',
  '/services/process-automation',
  '/services/document-checking',
  '/services/invoice-checking',
  '/services/ai-strategy',
  '/services/ai-product-development',
  '/services/ai-training',
  '/blog/ai-act-for-companies',
  '/blog/choosing-ai-tools-for-business',
  '/blog/ai-context-engineering',
  '/blog/working-with-ai',
  '/blog/ai-security-risks',
  '/blog/data-security-for-ai',
  '/blog/datadog-ai-security-monitoring',
  '/blog/ai-business-process-automation',
  '/blog/ai-agents-for-business',
  '/blog/ai-in-software-development',
] as const;

export type GlossaryHref = (typeof GLOSSARY_LINK_TARGETS)[number];

/** A service page or an article: the small word after each link */
export function linkKind(href: GlossaryHref): 'service' | 'article' {
  return href.startsWith('/services/') ? 'service' : 'article';
}

/** Where each term fits: one or two service pages or AI posts, the closest match first */
export const TERM_LINKS: Readonly<Record<GlossaryTermId, readonly GlossaryHref[]>> = {
  'artificial-intelligence': ['/services/custom-ai-solutions', '/blog/working-with-ai'],
  'generative-ai': ['/services/ai-product-development', '/blog/working-with-ai'],
  'large-language-model': ['/services/ai-product-development', '/blog/ai-security-risks'],
  token: ['/blog/ai-context-engineering'],
  hallucination: ['/blog/ai-context-engineering', '/blog/ai-in-software-development'],
  'open-weight-model': ['/services/ai-product-development', '/blog/data-security-for-ai'],
  prompt: ['/blog/ai-context-engineering', '/blog/working-with-ai'],
  context: ['/blog/ai-context-engineering', '/services/custom-ai-solutions'],
  'context-window': ['/blog/ai-context-engineering'],
  rag: ['/blog/ai-context-engineering', '/services/ai-product-development'],
  'embeddings-and-vector-search': ['/blog/ai-context-engineering', '/blog/ai-security-risks'],
  'fine-tuning': ['/services/ai-product-development', '/blog/data-security-for-ai'],
  'ai-agent': ['/services/ai-agents', '/blog/ai-agents-for-business'],
  'tool-use': ['/services/ai-agents', '/blog/ai-agents-for-business'],
  mcp: ['/blog/ai-context-engineering', '/services/ai-agents'],
  'human-in-the-loop': ['/blog/ai-agents-for-business', '/services/process-automation'],
  guardrails: ['/blog/ai-security-risks', '/services/ai-agents'],
  'prompt-injection': ['/blog/ai-security-risks', '/blog/datadog-ai-security-monitoring'],
  'business-process-automation': ['/services/process-automation', '/blog/ai-business-process-automation'],
  rpa: ['/blog/ai-business-process-automation', '/services/process-automation'],
  'workflow-orchestration': ['/services/process-automation', '/blog/ai-agents-for-business'],
  ocr: ['/services/document-checking', '/services/invoice-checking'],
  'document-data-extraction': ['/services/document-checking', '/services/invoice-checking'],
  'document-cross-checking': ['/services/document-checking'],
  'use-case': ['/services/ai-strategy', '/blog/ai-business-process-automation'],
  'proof-of-concept': ['/services/ai-product-development', '/services/custom-ai-solutions'],
  pilot: ['/blog/ai-business-process-automation', '/services/ai-strategy'],
  evaluation: ['/blog/datadog-ai-security-monitoring', '/blog/ai-context-engineering'],
  'model-monitoring': ['/blog/datadog-ai-security-monitoring'],
  gdpr: ['/blog/data-security-for-ai'],
  'data-processing-agreement': ['/blog/data-security-for-ai'],
  dpia: ['/blog/data-security-for-ai', '/services/ai-strategy'],
  'data-residency': ['/blog/data-security-for-ai', '/blog/choosing-ai-tools-for-business'],
  'eu-ai-act': ['/blog/ai-act-for-companies', '/services/ai-strategy'],
  'provider-and-deployer': ['/blog/ai-act-for-companies', '/services/custom-ai-solutions'],
  'high-risk-ai-system': ['/blog/ai-act-for-companies', '/blog/data-security-for-ai'],
  'ai-literacy': ['/services/ai-training', '/blog/ai-act-for-companies'],
  'transparency-obligations': ['/blog/ai-act-for-companies', '/services/ai-product-development'],
};

import { SERVICES } from '@/lib/seo/data';
import { SERVICE_PAGE_ANCHOR, type ServicePageSlug } from './slugs';
import type { ServicePageContent, ServicePageLang } from './types';
import customAiSolutionsEn from './content/en/custom-ai-solutions';
import customAiSolutionsLt from './content/lt/custom-ai-solutions';
import aiAgentsEn from './content/en/ai-agents';
import aiAgentsLt from './content/lt/ai-agents';
import processAutomationEn from './content/en/process-automation';
import processAutomationLt from './content/lt/process-automation';
import documentCheckingEn from './content/en/document-checking';
import documentCheckingLt from './content/lt/document-checking';
import aiStrategyEn from './content/en/ai-strategy';
import aiStrategyLt from './content/lt/ai-strategy';
import aiProductDevelopmentEn from './content/en/ai-product-development';
import aiProductDevelopmentLt from './content/lt/ai-product-development';
import aiTrainingEn from './content/en/ai-training';
import aiTrainingLt from './content/lt/ai-training';
import invoiceCheckingEn from './content/en/invoice-checking';
import invoiceCheckingLt from './content/lt/invoice-checking';

export { SERVICE_PAGE_ANCHOR, SERVICE_PAGE_SLUGS, type ServicePageSlug } from './slugs';
export type { ServicePageContent, ServicePageLang } from './types';
export { inlineText } from './types';

/** The text of every service page, both languages */
export const SERVICE_PAGE_CONTENT: Readonly<Record<ServicePageSlug, Readonly<Record<ServicePageLang, ServicePageContent>>>> = {
  'custom-ai-solutions': { en: customAiSolutionsEn, lt: customAiSolutionsLt },
  'ai-agents': { en: aiAgentsEn, lt: aiAgentsLt },
  'process-automation': { en: processAutomationEn, lt: processAutomationLt },
  'document-checking': { en: documentCheckingEn, lt: documentCheckingLt },
  'ai-strategy': { en: aiStrategyEn, lt: aiStrategyLt },
  'ai-product-development': { en: aiProductDevelopmentEn, lt: aiProductDevelopmentLt },
  'ai-training': { en: aiTrainingEn, lt: aiTrainingLt },
  'invoice-checking': { en: invoiceCheckingEn, lt: invoiceCheckingLt },
};

/**
 * Fixed words around the reviewed text: the eyebrow over the H1, the first two breadcrumb names (the hub's) and the
 * screen reader note on links to other sites (the AI posts' and the glossary's words)
 */
export const SERVICE_PAGE_TEXT: Readonly<
  Record<ServicePageLang, { eyebrow: string; home: string; services: string; newTab: string }>
> = {
  en: { eyebrow: 'Services', home: 'Home', services: 'Services', newTab: '(opens in a new tab)' },
  lt: { eyebrow: 'Paslaugos', home: 'Pradžia', services: 'Paslaugos', newTab: '(atsidaro naujame skirtuke)' },
};

/**
 * The contact button of each page, at the top and in the closing band. The services hub's call to action of the same
 * service, word for word, where that one leads to /contact; the Lithuanian document checking section of the hub leads
 * to /lt/dokumentu-sutikrinimas instead, so its page has its own label, and AI training and invoice checking have no hub
 * section of their own.
 */
export const SERVICE_PAGE_CTA: Readonly<Record<ServicePageSlug, Readonly<Record<ServicePageLang, string>>>> = {
  'custom-ai-solutions': { en: 'Discuss your AI project', lt: 'Aptarti DI projektą' },
  'ai-agents': { en: 'Discuss an AI agent', lt: 'Aptarti DI agentą' },
  'process-automation': { en: 'Talk about a process to automate', lt: 'Aptarti procesą' },
  'document-checking': { en: 'Ask about document checking', lt: 'Aptarti dokumentų tikrinimą' },
  'ai-strategy': { en: 'Plan your first AI use case', lt: 'Suplanuoti pirmąjį DI pritaikymą' },
  'ai-product-development': { en: 'Discuss a product idea', lt: 'Aptarti produkto idėją' },
  'ai-training': { en: 'Ask about AI training', lt: 'Aptarti DI mokymus' },
  'invoice-checking': { en: 'Ask about invoice checking', lt: 'Aptarti sąskaitų tikrinimą' },
};

/** The registry key (PAGES) of a service page: its title, description, canonical and hreflang */
export function servicePageKey(slug: ServicePageSlug): string {
  return SERVICES[SERVICE_PAGE_ANCHOR[slug]].pageKey;
}

/** The page language from the route segment: Lithuanian for "lt", English otherwise */
export function servicePageLang(lang: string): ServicePageLang {
  return lang === 'lt' ? 'lt' : 'en';
}

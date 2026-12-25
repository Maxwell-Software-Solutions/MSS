import type { AiPostSlug } from '@/lib/seo/blog-ai-posts';
import type { AiPostContent, PostLang } from './types';
import actEn from './content/en/ai-act-for-companies';
import actLt from './content/lt/ai-act-for-companies';
import adoptionEn from './content/en/ai-adoption-lithuania';
import adoptionLt from './content/lt/ai-adoption-lithuania';
import agentsEn from './content/en/ai-agents-for-business';
import agentsLt from './content/lt/ai-agents-for-business';
import automationEn from './content/en/ai-business-process-automation';
import automationLt from './content/lt/ai-business-process-automation';
import choosingEn from './content/en/choosing-ai-tools-for-business';
import choosingLt from './content/lt/choosing-ai-tools-for-business';
import contextEn from './content/en/ai-context-engineering';
import contextLt from './content/lt/ai-context-engineering';
import softwareEn from './content/en/ai-in-software-development';
import softwareLt from './content/lt/ai-in-software-development';
import securityEn from './content/en/ai-security-risks';
import securityLt from './content/lt/ai-security-risks';
import dataEn from './content/en/data-security-for-ai';
import dataLt from './content/lt/data-security-for-ai';
import datadogEn from './content/en/datadog-ai-security-monitoring';
import datadogLt from './content/lt/datadog-ai-security-monitoring';
import workingEn from './content/en/working-with-ai';
import workingLt from './content/lt/working-with-ai';
import policyEn from './content/en/ai-use-policy';
import policyLt from './content/lt/ai-use-policy';

/** The text of every AI post, both languages */
export const AI_POST_CONTENT: Readonly<Record<AiPostSlug, Readonly<Record<PostLang, AiPostContent>>>> = {
  'ai-act-for-companies': { en: actEn, lt: actLt },
  'choosing-ai-tools-for-business': { en: choosingEn, lt: choosingLt },
  'ai-use-policy': { en: policyEn, lt: policyLt },
  'ai-adoption-lithuania': { en: adoptionEn, lt: adoptionLt },
  'ai-context-engineering': { en: contextEn, lt: contextLt },
  'working-with-ai': { en: workingEn, lt: workingLt },
  'ai-security-risks': { en: securityEn, lt: securityLt },
  'data-security-for-ai': { en: dataEn, lt: dataLt },
  'datadog-ai-security-monitoring': { en: datadogEn, lt: datadogLt },
  'ai-business-process-automation': { en: automationEn, lt: automationLt },
  'ai-agents-for-business': { en: agentsEn, lt: agentsLt },
  'ai-in-software-development': { en: softwareEn, lt: softwareLt },
};

export interface PostArt {
  /** SVG under /public/images/blog/ai/, 1200 x 630, no text in the image */
  src: string;
  alt: Record<PostLang, string>;
  /** Shown as a low band, so the first paragraph is on the first screen of a laptop: the data post leads with figures */
  wide?: boolean;
}

/** Hero and card art of the AI posts */
export const AI_POST_ART: Readonly<Record<AiPostSlug, PostArt>> = {
  'ai-act-for-companies': {
    src: '/images/blog/ai/ai-act-for-companies.svg',
    alt: {
      en: 'Abstract decision flow from one AI tool to four risk levels, the top one closed off and the others with gold check marks, representing what a company needs to do under the EU AI Act',
      lt: 'Abstrakti sprendimų schema nuo vieno DI įrankio iki keturių rizikos lygių: aukščiausias užtvertas, kiti su auksinėmis varnelėmis. Ji simbolizuoja, ką įmonei reikia padaryti pagal DI aktą',
    },
  },
  'choosing-ai-tools-for-business': {
    src: '/images/blog/ai/choosing-ai-tools-for-business.svg',
    alt: {
      en: 'Abstract table of four equal columns with one row framed in gold, representing a comparison of ChatGPT, Claude, Microsoft Copilot and Gemini plans for business',
      lt: 'Abstrakti keturių vienodų stulpelių lentelė su viena auksu įrėminta eilute, simbolizuojanti ChatGPT, Claude, Microsoft Copilot ir Gemini planų verslui palyginimą',
    },
  },
  'ai-use-policy': {
    src: '/images/blog/ai/ai-use-policy.svg',
    alt: {
      en: 'Abstract sheet of rules with gold check marks, linked to two approved tools while a third one is held back, representing an AI use policy',
      lt: 'Abstraktus taisyklių lapas su auksinėmis varnelėmis, sujungtas su dviem leidžiamais įrankiais, o trečiasis sustabdytas; simbolizuoja DI naudojimo tvarką',
    },
  },
  'ai-adoption-lithuania': {
    src: '/images/blog/ai/ai-adoption-lithuania.svg',
    wide: true,
    alt: {
      en: 'Abstract horizontal bars of different lengths, one in gold, beside a dashed reference line and two rising lines, representing AI use by companies in Lithuania compared with the EU and the region',
      lt: 'Abstrakčios skirtingo ilgio horizontalios juostos, viena iš jų auksinė, šalia brūkšninės atskaitos linijos ir dviejų kylančių kreivių, simbolizuojančios DI naudojimą Lietuvos įmonėse, palyginti su ES ir regionu',
    },
  },
  'ai-context-engineering': {
    src: '/images/blog/ai/ai-context-engineering.svg',
    alt: {
      en: 'Abstract documents and data blocks flowing into one focused frame, representing the context an AI model sees',
      lt: 'Abstraktūs dokumentai ir duomenų blokai, sutelkti į vieną rėmelį, simbolizuojantys DI modeliui pateikiamą kontekstą',
    },
  },
  'working-with-ai': {
    src: '/images/blog/ai/working-with-ai.svg',
    alt: {
      en: 'Abstract person and AI nodes passing work along a shared line with a checkpoint, representing people working with AI',
      lt: 'Abstraktūs žmogaus ir DI mazgai, perduodantys darbą bendra linija su patikros tašku, simbolizuojantys darbą su DI',
    },
  },
  'ai-security-risks': {
    src: '/images/blog/ai/ai-security-risks.svg',
    alt: {
      en: 'Abstract shield over a grid of ten cells, representing the OWASP Top 10 risks for LLM applications',
      lt: 'Abstraktus skydas virš dešimties langelių tinklelio, simbolizuojantis OWASP Top 10 LLM programų rizikas',
    },
  },
  'data-security-for-ai': {
    src: '/images/blog/ai/data-security-for-ai.svg',
    alt: {
      en: 'Abstract padlock over stacked data layers inside a boundary, representing company data kept safe when using AI',
      lt: 'Abstrakti spyna virš duomenų sluoksnių apibrėžtoje erdvėje, simbolizuojanti saugius įmonės duomenis naudojant DI',
    },
  },
  'datadog-ai-security-monitoring': {
    src: '/images/blog/ai/datadog-ai-security-monitoring.svg',
    alt: {
      en: 'Abstract monitoring charts with a trace timeline and an alert marker, representing AI systems watched in production',
      lt: 'Abstraktūs stebėsenos grafikai su sekimo laiko juosta ir įspėjimo žyma, simbolizuojantys veikiančių DI sistemų stebėseną',
    },
  },
  'ai-business-process-automation': {
    src: '/images/blog/ai/ai-business-process-automation.svg',
    alt: {
      en: 'Abstract process flow of connected steps with one approval point, representing business processes automated with AI',
      lt: 'Abstraktus sujungtų žingsnių procesas su vienu tvirtinimo tašku, simbolizuojantis verslo procesų automatizavimą su DI',
    },
  },
  'ai-agents-for-business': {
    src: '/images/blog/ai/ai-agents-for-business.svg',
    alt: {
      en: 'Abstract central agent node connected to business systems and tools, representing an AI agent at work',
      lt: 'Abstraktus centrinis agento mazgas, sujungtas su verslo sistemomis ir įrankiais, simbolizuojantis dirbantį DI agentą',
    },
  },
  'ai-in-software-development': {
    src: '/images/blog/ai/ai-in-software-development.svg',
    alt: {
      en: 'Abstract code lines beside a test check mark and a review marker, representing AI coding assistants used with care',
      lt: 'Abstrakčios kodo eilutės šalia testo varnelės ir peržiūros žymos, simbolizuojančios atsakingai naudojamus DI programavimo asistentus',
    },
  },
};

/** The page language from the [lang] route parameter */
export function postLang(value: string): PostLang {
  return value === 'lt' ? 'lt' : 'en';
}

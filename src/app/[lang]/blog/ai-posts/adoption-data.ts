import { SITE_CONFIG } from '@/lib/seo/data';
import { toSchemaDateTime, type JsonLdNode } from '@/lib/seo/structured-data';
import { ORG_ID, ref } from '@/lib/seo/structured-data/ids';
import { AI_POST_CONTENT } from '.';
import type { ImageBlock, PostLang } from './types';

/**
 * JSON-LD of the two files /blog/ai-adoption-lithuania offers for reuse: the chart of the 27 EU countries (ImageObject
 * with its licence) and the data file (Dataset). The licence covers our selection and our chart only: the figures are
 * Eurostat's, which allows reuse when the source is named and says it is not responsible for it
 * (https://ec.europa.eu/eurostat/web/main/help/copyright-notice). Reuse asks for credit, never for a link: Google
 * treats a required link as link spam.
 */

/** The data file, under /public; its name has no year, so next year's file replaces it */
export const ADOPTION_CSV = '/data/ai-adoption-lithuania-eu.csv';
/** The day the rows were selected from Eurostat's tables (those of 15 December 2026) */
const SELECTED = '2026-12-17';
const LICENSE = 'https://creativecommons.org/licenses/by/4.0/';
const TABLES = ['ISOC_E_AITS', 'ISOC_E_AITN', 'ISOC_E_AIPS', 'ISOC_E_AIAS', 'ISOC_E_AIMS', 'ISOC_E_AIRNUS'];

const creator = { '@type': 'Organization', '@id': ORG_ID, name: SITE_CONFIG.name, url: SITE_CONFIG.url };

const TEXT = {
  en: {
    method: 'source-and-method',
    name: 'AI use by companies in Lithuania, the region and the EU, 2021 to 2026',
    description:
      "Share of companies with 10 or more employees that use artificial intelligence, in percent, for survey years 2021 and 2023 to 2026. Total for all 27 EU countries; for Lithuania, Estonia, Latvia, Poland, Finland and the EU also by company size, type of AI technology, sector (NACE Rev. 2.1), purpose, way of getting AI and reason for not using it. Rows selected on 17 December 2026 from Eurostat tables isoc_e_aits, isoc_e_aitn, isoc_e_aips, isoc_e_aias, isoc_e_aims and isoc_e_airnus (updated 15 December 2026). Values, flags and indicator labels are Eurostat's, unchanged; we chose the rows, named the columns and added the topic column, and the licence covers that selection. Eurostat is not responsible for it.",
    datasetCredit: `Eurostat data, selection by ${SITE_CONFIG.name}`,
    chartCredit: `Eurostat data, chart by ${SITE_CONFIG.name}`,
    places: ['Lithuania', 'European Union'],
    file: 'AI use by companies in Lithuania and the EU (CSV)',
  },
  lt: {
    method: 'saltinis-ir-metodika',
    name: 'DI naudojimas Lietuvos, regiono šalių ir ES įmonėse 2021-2026 m.',
    description:
      'Dirbtinį intelektą naudojančių įmonių, turinčių 10 ar daugiau darbuotojų, dalis procentais 2021 ir 2023-2026 tyrimo metais. Pateikiamas kiekvienos iš 27 ES šalių bendras rodiklis, o Lietuvos, Estijos, Latvijos, Lenkijos, Suomijos ir ES duomenys pateikiami ir pagal įmonės dydį, DI technologiją, sektorių (NACE 2.1 red.), naudojimo tikslą, DI įsigijimo būdą ir nenaudojimo priežastį. Eilutės 2026 m. gruodžio 17 d. atrinktos iš Eurostato lentelių isoc_e_aits, isoc_e_aitn, isoc_e_aips, isoc_e_aias, isoc_e_aims ir isoc_e_airnus (atnaujintų 2026 m. gruodžio 15 d.). Reikšmės, žymos ir angliški rodiklių pavadinimai yra Eurostato, jų nekeitėme: mes tik atrinkome eilutes, pavadinome stulpelius ir pridėjome stulpelį „topic“, o licencija taikoma mūsų atrinktoms eilutėms. Eurostatas už jas neatsako.',
    datasetCredit: `Eurostato duomenys, atrinko ${SITE_CONFIG.name}`,
    chartCredit: `Eurostato duomenys, ${SITE_CONFIG.name} diagrama`,
    places: ['Lietuva', 'Europos Sąjunga'],
    file: 'DI naudojimas Lietuvos ir ES įmonėse (CSV, anglų kalba)',
  },
} as const satisfies Record<PostLang, unknown>;

/** What the percentages in the data file measure, and what each is a percentage of */
const VARIABLES = [
  ['Share of companies using at least one AI technology', 'percent of companies'],
  ['Share of companies using each type of AI technology', 'percent of companies'],
  ['Share of companies using AI for each purpose', 'percent of companies using AI'],
  ['Share of companies getting AI in each way', 'percent of companies using AI, and of all companies'],
  ['Share of companies whose AI software was modified', 'percent of companies using AI, and of all companies'],
  ['Share of companies without AI that have considered using it', 'percent of companies not using AI'],
  ['Share of companies naming each reason for not using AI', 'percent of companies that considered AI'],
] as const;

/**
 * @param lang - Language of the page version
 * @param url - Absolute address of that version
 * @param englishUrl - Absolute address of the English version, which the Lithuanian Dataset node names as the same data
 */
export function adoptionDataSchemas(lang: PostLang, url: string, englishUrl: string): JsonLdNode[] {
  const text = TEXT[lang];
  const charts = AI_POST_CONTENT['ai-adoption-lithuania'][lang].body.filter((block): block is ImageBlock => block.type === 'image');

  return [
    ...charts.map(
      (chart): JsonLdNode => ({
        '@context': 'https://schema.org',
        '@type': 'ImageObject',
        '@id': `${url}#${chart.id}`,
        contentUrl: `${SITE_CONFIG.url}${chart.src}`,
        width: chart.width,
        height: chart.height,
        caption: chart.caption,
        inLanguage: lang,
        license: LICENSE,
        acquireLicensePage: `${url}#${text.method}`,
        creditText: text.chartCredit,
        creator,
        copyrightNotice: SITE_CONFIG.name,
      })
    ),
    {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      '@id': `${url}#dataset`,
      name: text.name,
      description: text.description,
      url,
      ...(lang === 'lt' ? { sameAs: englishUrl } : {}),
      // Eurostat's English labels, whatever the page language
      inLanguage: 'en',
      license: LICENSE,
      isAccessibleForFree: true,
      creator,
      publisher: ref(ORG_ID),
      creditText: text.datasetCredit,
      isBasedOn: TABLES.map((table) => `https://doi.org/10.2908/${table}`),
      measurementTechnique:
        'EU survey on ICT usage and e-commerce in enterprises (companies with 10 or more employees and self-employed persons, without the financial sector)',
      variableMeasured: VARIABLES.map(([name, unitText]) => ({ '@type': 'PropertyValue', name, unitText })),
      temporalCoverage: '2021/2026',
      spatialCoverage: text.places.map((name) => ({ '@type': 'Place', name })),
      datePublished: toSchemaDateTime(SELECTED),
      dateModified: toSchemaDateTime(SELECTED),
      version: SELECTED,
      distribution: [
        { '@type': 'DataDownload', name: text.file, contentUrl: `${SITE_CONFIG.url}${ADOPTION_CSV}`, encodingFormat: 'text/csv' },
      ],
    },
  ];
}

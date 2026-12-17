import { buildDocx, type DocxBlock, type DocxRun } from '@/lib/docx';
import { SITE_CONFIG } from '@/lib/seo/data';
import { AI_POST_CONTENT } from '.';
import type { Inline, PostLang } from './types';

/**
 * The Word file each version of /blog/ai-use-policy offers: the text to copy (from the post's H3 to the next H2), the
 * sample list of approved tools and a sheet for signatures. Built at build time from the post's own blocks, so the file
 * always says what the page says (src/app/data/<file>/route.ts serves it).
 */

/** Where each version's file is served */
export const POLICY_DOCX: Readonly<Record<PostLang, string>> = {
  en: '/data/ai-use-policy.docx',
  lt: '/data/di-naudojimo-tvarka.docx',
};

/** The file's own words, which the page does not have */
const TEXT = {
  en: {
    lang: 'en-US',
    note: `Template from ${SITE_CONFIG.url}/blog/ai-use-policy, not legal advice. In Lithuania, the text employees sign must be in Lithuanian; a Lithuanian version is at ${SITE_CONFIG.url}/data/di-naudojimo-tvarka.docx. Adapt it to your company, show it to your lawyer or data protection officer and delete this note.`,
    separate: 'Keep the list as a separate document, not as an annex to the policy.',
    sheet: 'Signature sheet',
    sheetNote: 'If you log the use of AI tools (rule 9) or record meetings, give employees the information on that processing required by Article 13 of the GDPR together with this sheet, and delete this note.',
    confirm: 'I have read the policy on the use of artificial intelligence and will follow it.',
    head: ['No.', 'Name', 'Role', 'Date', 'Signature'],
  },
  lt: {
    lang: 'lt-LT',
    note: `Pavyzdinis tekstas iš ${SITE_CONFIG.url}/blog/ai-use-policy?lang=lt, o ne teisinė konsultacija. Pritaikykite jį savo įmonei, parodykite teisininkui ar duomenų apsaugos pareigūnui ir šią pastabą ištrinkite.`,
    separate: 'Sąrašą laikykite atskirame dokumente, o ne tvarkos priede.',
    sheet: 'Susipažinimo su tvarka lapas',
    sheetNote: 'Jei registruojate DI įrankių naudojimą (9 taisyklė) ar įrašote susitikimus, kartu su šiuo lapu darbuotojams pateikite BDAR 13 straipsnyje nurodytą informaciją apie šį duomenų tvarkymą, o šią pastabą ištrinkite.',
    confirm: 'Su Dirbtinio intelekto naudojimo tvarkos aprašu susipažinau ir įsipareigoju jo laikytis.',
    head: ['Nr.', 'Vardas, pavardė', 'Pareigos', 'Data', 'Parašas'],
  },
} as const;

/** Inline runs as Word runs; a link keeps its text */
const runs = (inline: readonly Inline[]): DocxRun[] =>
  inline.map((run) =>
    typeof run === 'string' ? run : 'strong' in run ? { bold: run.strong } : 'em' in run ? { italic: run.em } : run.link
  );

/** The blocks of the Word file, in reading order */
export function policyBlocks(lang: PostLang): DocxBlock[] {
  const { body } = AI_POST_CONTENT['ai-use-policy'][lang];
  const start = body.findIndex((block) => block.type === 'h3');
  const end = body.findIndex((block, index) => index > start && block.type === 'h2');
  const title = body[start];
  const list = body.find((block) => block.type === 'table');
  if (title?.type !== 'h3' || end === -1 || list?.type !== 'table') throw new Error('ai-use-policy: text or list not found');
  const words = TEXT[lang];
  const signatures = Array.from({ length: 12 }, (_, index) => [`${index + 1}.`, '', '', '', '']);
  return [
    { note: words.note },
    { title: title.text },
    ...body.slice(start + 1, end).flatMap((block) => (block.type === 'p' ? [{ paragraph: runs(block.content) }] : [])),
    { pageBreak: true },
    { heading: list.caption ?? '' },
    { note: words.separate },
    { table: [list.head, ...list.rows], widths: [3, 4, 4, 3, 3, 2] },
    { pageBreak: true },
    { heading: words.sheet },
    { note: words.sheetNote },
    { paragraph: [words.confirm] },
    { table: [[...words.head], ...signatures], widths: [1, 5, 4, 3, 4], rowHeight: 567 },
  ];
}

/** The Word file of one version */
export function policyDocx(lang: PostLang): Buffer {
  const title = AI_POST_CONTENT['ai-use-policy'][lang].body.find((block) => block.type === 'h3');
  return buildDocx({
    title: title?.type === 'h3' ? title.text : '',
    lang: TEXT[lang].lang,
    blocks: policyBlocks(lang),
  });
}

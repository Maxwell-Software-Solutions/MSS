/** @jest-environment node */
import { GET as englishFile } from '@/app/data/ai-use-policy.docx/route';
import { GET as lithuanianFile } from '@/app/data/di-naudojimo-tvarka.docx/route';
import { DOCX_TYPE } from '@/lib/docx';
import { AI_POST_CONTENT } from '.';
import { POLICY_DOCX, policyDocx } from './policy-docx';
import { inlineText, type AiPostContent, type Block, type Inline, type PostLang } from './types';

/**
 * The AI use policy post (/blog/ai-use-policy): checks that keep the corrections of the legal and editorial reviews of
 * 17 December 2026 in place. The generic checks of every AI post are in ai-posts.test.tsx.
 */
const post = AI_POST_CONTENT['ai-use-policy'];
const langs = ['en', 'lt'] as const;

const plain = (runs: readonly Inline[]): string =>
  runs.map((run) => (typeof run === 'string' ? run : 'strong' in run ? run.strong : 'em' in run ? run.em : run.link)).join('');

function blockText(block: Block): string {
  if (block.type === 'h2' || block.type === 'h3') return block.text;
  if (block.type === 'p') return plain(block.content);
  if (block.type === 'ul' || block.type === 'ol') return block.items.map(plain).join(' ');
  if (block.type === 'table') return [...block.head, ...block.rows.flat()].join(' ');
  return '';
}

/** The text to copy: the blocks between the H3 that names the document and the next H2 */
function policyText(content: AiPostContent): Block[] {
  const start = content.body.findIndex((block) => block.type === 'h3');
  const end = content.body.findIndex((block, index) => index > start && block.type === 'h2');
  return content.body.slice(start + 1, end);
}

/** The body split at each H2, as text */
const sections = (content: AiPostContent): string[] =>
  content.body.reduce<string[]>((parts, block) => {
    if (block.type === 'h2') parts.push('');
    parts[parts.length - 1] += ` ${blockText(block)}`;
    return parts;
  }, []);

/** The numbers a text uses (days, articles, dates), in order of size */
const numbers = (text: string): string[] => (text.match(/\d+/g) ?? []).sort();

describe('AI use policy post', () => {
  it('gives the same numbers in both languages: days, articles and dates, section by section', () => {
    const [en, lt] = [post.en, post.lt];
    expect(numbers(en.intro.map(plain).join(' '))).toEqual(numbers(lt.intro.map(plain).join(' ')));
    expect(numbers(en.summary.items.map(plain).join(' '))).toEqual(numbers(lt.summary.items.map(plain).join(' ')));
    expect(sections(en).map(numbers)).toEqual(sections(lt).map(numbers));
    expect(en.keyPoints.items.map(numbers)).toEqual(lt.keyPoints.items.map(numbers));
    expect(en.faq.items.map((item) => numbers(inlineText(item.answer)))).toEqual(lt.faq.items.map((item) => numbers(inlineText(item.answer))));
  });

  it.each(langs)('%s: numbers the ten rules in their own text, so a plain-text paste keeps them', (lang) => {
    const rules = policyText(post[lang]).filter((block) => block.type === 'p' && typeof block.content[0] !== 'string');
    expect(rules.map((block) => (block.type === 'p' && typeof block.content[0] === 'object' && 'strong' in block.content[0] ? block.content[0].strong : '').split('.')[0])).toEqual(
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']
    );
  });

  it.each(langs)('%s: keeps links and law references out of the text to copy', (lang) => {
    const text = policyText(post[lang]);
    expect(text.every((block) => block.type === 'p')).toBe(true);
    for (const block of text) {
      if (block.type !== 'p') continue;
      expect(block.content.some((run) => typeof run !== 'string' && 'link' in run)).toBe(false);
      expect(plain(block.content)).not.toMatch(/straipsn|Article|BDAR|GDPR/);
    }
  });

  it.each([
    ['en', 'with a signature or in another way that proves it'],
    ['lt', 'pasirašytinai ar kitu informavimo faktą įrodančiu būdu'],
  ] as const)('%s: says that logging and recordings need information employees confirm, as the law asks', (lang, words) => {
    const content = post[lang];
    const rule9 = policyText(content).find((block) => block.type === 'p' && blockText(block).startsWith('9.'));
    expect(rule9 && blockText(rule9)).toContain(words);
    expect(content.faq.items.at(-1)?.answer).toContain(words);
    expect(content.body.filter((block) => blockText(block).includes(words)).length).toBeGreaterThanOrEqual(3);
  });

  it('no AI post calls staff training a legal duty: the AI Act asks for AI literacy measures, not training', () => {
    const all = JSON.stringify(AI_POST_CONTENT);
    expect(all).not.toMatch(/legal duty|AI Act duty|teisinė pareiga|DI akto\) nustatyta DI sistemų tiekėjų ir diegėjų pareiga/);
  });
});

describe.each(langs)('AI use policy Word file (%s)', (lang: PostLang) => {
  const file = policyDocx(lang);
  // The archive stores its parts uncompressed, so the document XML can be read as it is
  const xml = file.toString('utf8');

  it('is a Word package with the parts Word needs', () => {
    expect(file.subarray(0, 4)).toEqual(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
    for (const part of ['[Content_Types].xml', '_rels/.rels', 'word/document.xml', 'word/styles.xml', 'word/settings.xml']) {
      expect(xml).toContain(part);
    }
    expect(xml).not.toMatch(/[–—]/);
    // Word opens it without Compatibility Mode, and in the right language: Lithuanian, or US English (never en-GB)
    expect(xml).toContain('w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"');
    expect(xml).toContain(`<w:lang w:val="${lang === 'lt' ? 'lt-LT' : 'en-US'}"/>`);
    expect(xml).not.toContain('en-GB');
  });

  it('holds the page text to copy and the sample list, word for word', () => {
    const escape = (text: string): string => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    for (const block of policyText(post[lang])) {
      if (block.type !== 'p') continue;
      for (const run of block.content) if (typeof run === 'string') expect(xml).toContain(escape(run));
    }
    const list = post[lang].body.find((block) => block.type === 'table');
    if (list?.type === 'table') for (const cell of list.rows.flat()) expect(xml).toContain(escape(cell));
  });

  it('is served at the address the page links, as a download that stays out of search results', async () => {
    expect(JSON.stringify(post[lang].body)).toContain(POLICY_DOCX[lang]);
    const response = (lang === 'en' ? englishFile : lithuanianFile)();
    expect(response.headers.get('Content-Type')).toBe(DOCX_TYPE);
    expect(response.headers.get('Content-Disposition')).toBe(`attachment; filename="${POLICY_DOCX[lang].slice(6)}"`);
    expect(response.headers.get('X-Robots-Tag')).toBe('noindex');
    expect(Buffer.from(await response.arrayBuffer())).toEqual(file);
  });
});

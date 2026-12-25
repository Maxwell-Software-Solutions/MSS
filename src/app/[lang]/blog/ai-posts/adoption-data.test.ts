/** @jest-environment node */
import { existsSync, readFileSync } from 'fs';
import { join } from 'path';
import { AI_BLOG_POSTS } from '@/lib/seo/blog-ai-posts';
import { AI_POST_CONTENT } from '.';
import { AI_POST_SUMMARIES } from './summaries';
import { ADOPTION_CSV, adoptionDataSchemas } from './adoption-data';
import data from './content/ai-adoption-lithuania.data.json';
import { aiPostUrl } from './seo';
import type { AiPostContent, Block, Inline, PostLang } from './types';

/**
 * The figures of the two posts that cite Eurostat, against the figures as published. The JSON file holds each value
 * under a key (table part, area, code, survey year) and, for each part of a post, the keys of its figures in reading
 * order, so a wrong digit, a swapped pair or a value from another year fails here. It also says for each gap to the EU
 * (or Estonia) whether it is larger than the survey's margin of error, so the text names a lead only where there is
 * one. It comes from the saved Eurostat responses (data-study/scripts/build.py); next year's update starts by
 * replacing it.
 */

const SLUG = 'ai-adoption-lithuania';
const LANGS = ['en', 'lt'] as const;
const EU = 'EU27_2020';
const values: Readonly<Record<string, string>> = data.values;
const value = (key: string): string => {
  const found = values[key];
  if (found === undefined) throw new Error(`no value for ${key}`);
  return found;
};

const file = (path: string): string => readFileSync(join(process.cwd(), path), 'utf8').replace(/\r\n/g, '\n');
const plain = (runs: readonly Inline[]): string =>
  runs.map((run) => (typeof run === 'string' ? run : 'strong' in run ? run.strong : 'em' in run ? run.em : run.link)).join('');

/** The visible text of a block, in reading order */
function blockText(block: Block): string {
  switch (block.type) {
    case 'h2':
    case 'h3':
      return block.text;
    case 'p':
      return plain(block.content);
    case 'ul':
    case 'ol':
      return block.items.map(plain).join('\n');
    case 'table':
      return [block.caption ?? '', ...block.head, ...block.rows.flat()].join('\n');
    case 'barChart':
      return [block.title, block.unit, ...block.bars.flatMap((bar) => [bar.label, bar.display]), block.source].join('\n');
    case 'image':
      return [block.alt, block.caption, ...block.table.head, ...block.table.rows.flat()].join('\n');
  }
}

/** A post by part: opening, summary, one part per H2 (s1, s2 and so on), key points, FAQ */
function parts(content: AiPostContent): Record<string, string> {
  const sections: Record<string, string> = {};
  let section = 0;
  for (const block of content.body) {
    if (block.type === 'h2') section += 1;
    sections[`s${section}`] = `${sections[`s${section}`] ?? ''}${blockText(block)}\n`;
  }
  return {
    intro: content.intro.map(plain).join('\n'),
    summary: content.summary.items.map(plain).join('\n'),
    ...sections,
    keyPoints: content.keyPoints.items.join('\n'),
    faq: content.faq.items.flatMap((item) => [item.question, item.answer]).join('\n'),
  };
}

/** Every figure with decimals, with a decimal point, as the data has it; the versions in "NACE Rev. 2.1" and "CC BY 4.0" are none */
const figures = (text: string): string[] =>
  (text.replace(/(?:NACE|EVRK)(?: Rev\.)? 2\.1|CC BY 4\.0/g, '').match(/(?<![\w.,])\d+[.,]\d{1,2}(?!\d)/g) ?? []).map((figure) =>
    figure.replace(',', '.')
  );

describe('figures in the text', () => {
  const expected = Object.entries(data.figures).flatMap(([slug, byPart]) =>
    LANGS.flatMap((lang) =>
      Object.keys(byPart)
        .filter((part) => !part.includes('.'))
        .map((part) => {
          const lists: Readonly<Record<string, string[]>> = byPart;
          return [slug as keyof typeof AI_POST_CONTENT, lang, part, lists[`${part}.${lang}`] ?? lists[part]!] as const;
        })
    )
  );

  it.each(expected)('%s (%s), %s: every figure is the published one', (slug, lang, part, keys) => {
    expect(figures(parts(AI_POST_CONTENT[slug][lang])[part] ?? '')).toEqual(keys.map(value));
  });

  it.each(LANGS)('the data post (%s) has no figure outside the parts checked above', (lang) => {
    const checked = new Set(Object.keys(data.figures[SLUG]));
    const unchecked = Object.entries(parts(AI_POST_CONTENT[SLUG][lang])).filter(([part]) => !checked.has(part));
    for (const [, text] of unchecked) expect(figures(text)).toEqual([]);
  });

  it.each(LANGS)('the charts (%s) draw the value they print', (lang) => {
    const charts = AI_POST_CONTENT[SLUG][lang].body.filter((block) => block.type === 'barChart');
    expect(charts).toHaveLength(2);
    for (const bar of charts.flatMap((chart) => chart.bars)) expect(bar.value).toBe(Number(bar.display.replace(',', '.')));
  });

  it('the card, the description and llms.txt give the same two totals', () => {
    const totals = [value('use.LT.2026'), value(`use.${EU}.2026`)];
    const { description, excerpt, lt } = AI_BLOG_POSTS[SLUG];
    const lines = file('public/llms.txt')
      .split('\n')
      .filter((line) => line.includes(`/blog/${SLUG}`));
    expect(lines).toHaveLength(2);
    for (const text of [description, excerpt, lt.description, lt.excerpt, ...lines]) expect(figures(text)).toEqual(totals);
  });
});

describe('places and comparisons in words', () => {
  const text = (lang: PostLang): string => Object.values(parts(AI_POST_CONTENT[SLUG][lang])).join('\n');
  const countries = Object.keys(values)
    .filter((key) => /^use\.[A-Z]{2}\.2026$/.test(key))
    .map((key) => key.split('.')[1]!);
  const use = (geo: string, year = 2026): number => Number(value(`use.${geo}.${year}`));

  it.each([
    ['rank.LT.2024', 20, '20th place in 2024', 'Lietuva 2024 m. buvo dvidešimta'],
    ['rank.LT.2025', 12, '12th in 2025', '2025 m. pakilo į dvyliktą vietą'],
    ['rank.LT.2026', 11, '11th in 2026', 'o 2026 m. į vienuoliktą'],
    ['rank_tech.LT.ASR.2026', 19, 'speech recognition (19th)', 'šnekos atpažinimas (19 vieta)'],
    ['rank_tech.LT.ML.2026', 18, 'machine learning for data analysis (18th)', 'mašininis mokymasis duomenų analizei (18 vieta)'],
    ['rank_tech.LT.NLG.2026', 17, 'generating text, speech or code (17th)', 'teksto, šnekos ar programinio kodo generavimas (17 vieta)'],
    ['rank_tech.LT.AR.2026', 3, '(3.6% against 1.7%) and the third-highest in the EU', '(3,6 proc.; ES 1,7 proc.) ir trečias pagal dydį ES'],
    ['countries.reason.2024', 21, 'the 21 countries that reported, without France and Italy', '21 šalį, pateikusią duomenis (be Prancūzijos ir Italijos)'],
    ['countries.considered.2025', 22, '14.2% in the EU (22 countries, without France)', '14,2 proc. (22 šalys, be Prancūzijos)'],
    ['rank_sourcing.LT.AI_DEV_EPROV.2026', 3, 'the third-highest share in the EU after Denmark', 'trečias pagal dydį rodiklis ES po Danijos'],
    ['rank_sourcing.LT.OSAI_USE.2026', 2, 'second only to Czechia', 'daugiau tik Čekijoje'],
    ['rank_tech.LT.RPA.2026', 5, 'the fifth-highest share in the EU', 'penktas pagal dydį rodiklis ES'],
    ['countries.purpose.2026', 18, 'only 18 of the 27 have 2026 results', 'paskelbti tik 18 iš 27 šalių rezultatai'],
  ])('%s is %i', (key, number, english, lithuanian) => {
    expect(value(key)).toBe(String(number));
    expect(text('en')).toContain(english);
    expect(text('lt')).toContain(lithuanian);
  });

  it.each(LANGS)('the table of places (%s) has the places of its five rows', (lang) => {
    const caption = lang === 'lt' ? 'Kuo Lietuva išsiskiria' : 'Where Lithuania stands out';
    const table = AI_POST_CONTENT[SLUG][lang].body.flatMap((block) => (block.type === 'table' && block.caption?.startsWith(caption) ? [block] : []))[0]!;
    const keys = ['sourcing.LT.AI_DEV_EPROV', 'sourcing.LT.OSAI_USE', 'tech.LT.RPA', 'tech.LT.ASR', 'tech.LT.NLG'];
    expect(table.rows.map((row) => parseInt(row[3]!, 10))).toEqual(keys.map((key) => Number(value(`rank_${key}.2026`))));
  });

  it('first, third and last place in the EU, and the years Lithuania was below it', () => {
    expect(countries).toHaveLength(27);
    const ranked = [...countries].sort((a, b) => use(b) - use(a));
    expect(ranked.slice(0, 2).sort()).toEqual(['DK', 'NL']);
    expect(use('DK')).toBe(use('NL'));
    expect(ranked[2]).toBe('FI');
    expect(ranked.at(-1)).toBe('RO');
    expect(ranked.indexOf('LT')).toBe(10);
    expect([2021, 2023, 2024, 2025, 2026].map((year) => use('LT', year) > use(EU, year))).toEqual([false, false, false, true, true]);
    expect([2024, 2025, 2026].map((year) => use('LT', year) > use('EE', year))).toEqual([false, false, true]);
  });

  it('says where years or countries cannot be compared like for like', () => {
    const [en, lt] = [parts(AI_POST_CONTENT[SLUG].en), parts(AI_POST_CONTENT[SLUG].lt)];
    expect(en.s1).toContain('in 2025 the survey added AI that generates pictures, video or sound to its list');
    expect(lt.s1).toContain('2025 m. į tyrimo technologijų sąrašą įtrauktas paveikslėlių, vaizdo ar garso įrašų generavimas');
    for (const post of [en, lt]) expect(post.s10).toMatch(/vehicle repair|automobilių remontą/);
    expect(en.s6).toContain('so the table shows 2026 only');
    expect(lt.s6).toContain('tik 2026 m. duomenys');
    expect(en.s7).toContain('These figures cannot be compared with earlier years');
    expect(lt.s7).toContain('Su ankstesnių metų duomenimis šių rodiklių lyginti negalima');
    expect(en.s10).toContain("Eurostat's news release rounds the same figure to 20.0%");
    expect(lt.s10).toContain('Eurostato pranešime tas pats skaičius suapvalintas iki 20,0 proc.');
  });
});

describe("leads and lags, against the survey's margin of error", () => {
  const margins: Readonly<Record<string, { gap: number; margin: number; reads: string }>> = data.margins;
  const reads = (key: string): string => margins[key]!.reads;
  const post = (lang: PostLang): Record<string, string> => parts(AI_POST_CONTENT[SLUG][lang]);

  it('Lithuania is level with Estonia and at the edge of a real lead over the EU, wherever the site compares them', () => {
    expect([reads('use.LT_EE.2026'), reads('use.LT.2026'), reads('use.LT.2025')]).toEqual(['inside', 'edge', 'inside']);
    const { en, lt } = { en: post('en'), lt: post('lt') };
    for (const part of ['intro', 's1', 'keyPoints', 'faq']) expect(en[part]).toMatch(/level with (Estonia|Lithuania)/);
    for (const part of ['intro', 's1', 'keyPoints', 'faq']) expect(lt[part]).toMatch(/praktiškai (toks pat|lygi su Estija)/);
    const automation = { en: parts(AI_POST_CONTENT['ai-business-process-automation'].en), lt: parts(AI_POST_CONTENT['ai-business-process-automation'].lt) };
    for (const text of [en.s1, en.s10, en.faq, automation.en.s2, automation.en.faq, AI_POST_SUMMARIES[SLUG].en]) expect(text).toMatch(/at (its|the) edge/);
    for (const text of [lt.s1, lt.s10, lt.faq, automation.lt.s2, automation.lt.faq, AI_POST_SUMMARIES[SLUG].lt]) expect(text).toMatch(/ties (jos|tyrimo paklaidos|paklaidos) riba/);
  });

  it('no text claims a lead the survey does not show', () => {
    const everything = JSON.stringify([AI_POST_CONTENT[SLUG], AI_POST_CONTENT['ai-business-process-automation'], AI_POST_SUMMARIES, AI_BLOG_POSTS[SLUG]]) + file('public/llms.txt');
    expect(everything).not.toMatch(/slightly (ahead|above)|ahead of Estonia|just behind|overt(ake|ook)|lenk(ia|ė) Estij|šiek tiek (lenk|viršij)/i);
  });

  it('names as above the EU exactly the sectors whose gap is larger than the margin', () => {
    const beyond = Object.keys(margins).filter((key) => key.startsWith('sector.') && reads(key) === 'beyond');
    expect(beyond).toEqual(['sector.LT.C.2026', 'sector.LT.F.2026']);
    expect(post('en').s6).toContain('Lithuania is above the EU in manufacturing (34.7% against 29.7%) and construction (31.1% against 22.8%). In the other sectors the gap is within');
    expect(post('lt').s6).toContain('Apdirbamojoje gamyboje (34,7 proc., ES 29,7 proc.) ir statyboje (31,1 proc., ES 22,8 proc.) Lietuvos rodiklis didesnis nei ES. Kituose sektoriuose skirtumas neviršija');
  });

  it('size classes are level with the EU; of the technologies compared in the text, only recognising images is', () => {
    const sizes = Object.keys(margins).filter((key) => key.startsWith('size.'));
    expect(sizes.map((key) => [reads(key), margins[key]!.gap <= 2])).toEqual(sizes.map(() => ['inside', true]));
    const technologies = Object.keys(margins).filter((key) => key.startsWith('tech.') && reads(key) !== 'beyond');
    expect(technologies).toEqual(['tech.LT.IR.2026']);
    expect(post('en').s4).toContain('Lithuania is level with the EU in recognising objects or people in images');
    expect(post('lt').s4).toContain('maždaug taip pat dažnai kaip visoje ES (7,0 proc.');
  });
});

describe('chart of the 27 countries', () => {
  /** Eurostat's codes; ISO, which the country names come from, writes Greece GR */
  const codes = ['DK', 'NL', 'FI', 'BE', 'LU', 'SE', 'AT', 'SI', 'DE', 'CZ', 'LT', 'EE', 'ES', EU, 'MT', 'FR', 'IT', 'IE', 'SK', 'HR', 'CY', 'PT', 'LV', 'EL', 'HU', 'PL', 'BG', 'RO'];

  it.each(LANGS)('its data table (%s) has every country by name, with its value, from the highest share to the lowest', (lang) => {
    const { table } = AI_POST_CONTENT[SLUG][lang].body.find((block) => block.type === 'image')!;
    const names = new Intl.DisplayNames([lang], { type: 'region' });
    const name = (code: string): string => (code === EU ? (lang === 'lt' ? 'ES (27 šalys)' : 'EU (27 countries)') : names.of(code === 'EL' ? 'GR' : code)!);
    expect(table.rows.map(([label]) => label)).toEqual(codes.map(name));
    expect(table.rows.map(([, share]) => share.replace(',', '.'))).toEqual(codes.map((code) => value(`use.${code}.2026`)));
    const shares = table.rows.map(([, share]) => Number(share.replace(',', '.')));
    expect(shares).toEqual([...shares].sort((a, b) => b - a));
  });
});

describe('hero art', () => {
  it('draws the bars and the EU line to the 2026 values', () => {
    const svg = file('public/images/blog/ai/ai-adoption-lithuania.svg');
    const width = (top: number): number => Number(new RegExp(`<rect x="190" y="${top}" width="(\\d+)"`).exec(svg)?.[1]);
    const bars = ['FI', 'LT', 'EE', 'LV', 'PL'].map((geo, row) => [width(196 + row * 55), value(`use.${geo}.2026`)] as const);
    for (const [units, share] of bars) expect(Math.abs(units - Number(share) * 9.6)).toBeLessThanOrEqual(0.5);
    expect(svg).toContain(`M${190 + Number(value(`use.${EU}.2026`)) * 9.6} 186`);
  });
});

describe('data file and its markup', () => {
  const csv = file(`public${ADOPTION_CSV}`);
  const rows = csv.trimEnd().split('\n').slice(1);

  it('has the rows the text counts, and no en or em dash', () => {
    expect(rows).toHaveLength(1224);
    expect(parts(AI_POST_CONTENT[SLUG].en).s10).toContain('1,224 rows');
    // Lithuanian numbers keep together across a line end
    expect(parts(AI_POST_CONTENT[SLUG].lt).s10).toContain('1\u00a0224 eilutės');
    expect(parts(AI_POST_CONTENT[SLUG].lt).s10).toContain('173\u00a0000');
    expect(csv).not.toMatch(/[–—]/);
  });

  it('has the 12 rows on modified software and only the two flags the text explains', () => {
    const modified = rows.filter((row) => row.includes(',isoc_e_aims,'));
    expect(modified).toHaveLength(12);
    for (const row of modified) expect(row.startsWith('AI software modified,')).toBe(true);
    expect(parts(AI_POST_CONTENT[SLUG].en).s10).toContain('12 rows from isoc_e_aims');
    expect(parts(AI_POST_CONTENT[SLUG].lt).s10).toContain('12 eilučių iš lentelės isoc_e_aims');
    const flags = new Set(rows.map((row) => /,(\d{4}),[\d.]+,([a-z]*),PC_ENT/.exec(row)![2]));
    expect([...flags].sort()).toEqual(['', 'b', 'e']);
    expect(parts(AI_POST_CONTENT[SLUG].en).s10).toContain('Flag e means estimated by Eurostat, flag b a break in the time series.');
  });

  it('gives the totals of all 27 countries and the EU that the post uses', () => {
    const totals = rows.filter((row) => row.startsWith('any AI technology,'));
    expect(totals).toHaveLength(28 * 5);
    for (const row of totals) {
      const [geo, year, share] = /,([A-Z]{2}(?:27_2020)?),[^,]+,(\d{4}),([\d.]+),/.exec(row)!.slice(1);
      expect(share).toBe(value(`use.${geo}.${year}`));
    }
  });

  it.each(LANGS)('%s: Dataset and ImageObject name files that exist, the licence and the credit, and ask for no link', (lang) => {
    const url = aiPostUrl(SLUG, lang);
    const content = AI_POST_CONTENT[SLUG][lang];
    const nodes = adoptionDataSchemas(lang, url, aiPostUrl(SLUG, 'en'));
    expect(nodes).toHaveLength(2);
    const [image, dataset] = [nodes[0]!, nodes[1]!];
    const chart = content.body.find((block) => block.type === 'image')!;
    const license = 'https://creativecommons.org/licenses/by/4.0/';
    const site = new URL(url).origin;

    expect(image).toMatchObject({
      '@type': 'ImageObject',
      '@id': `${url}#${chart.id}`,
      contentUrl: `${site}${chart.src}`,
      caption: chart.caption,
      license,
      creditText: lang === 'lt' ? 'Eurostato duomenys, Maxwell Software Solutions diagrama' : 'Eurostat data, chart by Maxwell Software Solutions',
    });
    expect(existsSync(join(process.cwd(), 'public', chart.src))).toBe(true);
    const anchor = String(image['acquireLicensePage']).split('#')[1];
    expect(content.body.some((block) => block.type === 'h2' && block.id === anchor)).toBe(true);

    expect(dataset).toMatchObject({
      '@type': 'Dataset',
      '@id': `${url}#dataset`,
      url,
      license,
      creditText:
        lang === 'lt' ? 'Eurostato duomenys, atrinko Maxwell Software Solutions' : 'Eurostat data, selection by Maxwell Software Solutions',
      distribution: [{ '@type': 'DataDownload', contentUrl: `${site}${ADOPTION_CSV}`, encodingFormat: 'text/csv' }],
    });
    expect(dataset['sameAs']).toBe(lang === 'lt' ? aiPostUrl(SLUG, 'en') : undefined);
    const description = String(dataset['description']);
    expect(description.length).toBeGreaterThanOrEqual(50);
    expect(description.length).toBeLessThanOrEqual(5000);
    expect(JSON.stringify([image, dataset])).not.toMatch(/[–—]/);

    // Credit is the condition; a link is welcome, never required
    const welcome = lang === 'lt' ? 'Interneto nuoroda į šį straipsnį pageidautina, bet neprivaloma.' : 'A link is welcome, not required.';
    expect(chart.caption).toContain(welcome);
    expect(parts(content).s10).toContain(welcome);
    expect(parts(content).s10).toContain(lang === 'lt' ? 'Eurostatas ir Valstybės duomenų agentūra neatsako už' : 'Eurostat and Statistics Lithuania are not responsible for');
  });
});

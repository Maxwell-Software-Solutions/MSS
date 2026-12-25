/** @jest-environment node */
import { readdirSync, readFileSync } from 'fs';
import { join, relative, sep } from 'path';
import * as ts from 'typescript';

/**
 * Owner rule: no en dash (U+2013) and no em dash (U+2014) in anything a visitor sees, in English or Lithuanian.
 * Checked: the translations, the legal texts, the SEO registry, llms.txt, every string and JSX text in src/app, and the
 * text drawn inside the SVG images in public/. Comments and tests are not visitor text; the retired pages that are never
 * served are left out.
 */

const ROOT = process.cwd();
const DASH = /[\u2013\u2014]|&[mn]dash;|&#821[12];|&#x201[34];/i;
const NEVER_SERVED = ['src/app/[lang]/pricing/', 'src/app/[lang]/free-audit/', 'src/app/[lang]/consulting-process/'];
const TEST_FILE = /\.(test|spec)\.tsx?$|\/__(mocks|tests)__\//;

const posix = (path: string): string => relative(ROOT, path).split(sep).join('/');

function filesUnder(dir: string, extensions: RegExp): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return filesUnder(path, extensions);
    return extensions.test(entry.name) ? [path] : [];
  });
}

/** Every string literal, template part and JSX text of a source file (escapes decoded), with its line. */
function visibleStrings(path: string): Array<{ line: number; text: string }> {
  const source = ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true);
  const found: Array<{ line: number; text: string }> = [];
  const visit = (node: ts.Node): void => {
    if (
      ts.isStringLiteralLike(node) ||
      ts.isTemplateHead(node) ||
      ts.isTemplateMiddle(node) ||
      ts.isTemplateTail(node) ||
      ts.isJsxText(node)
    ) {
      found.push({ line: source.getLineAndCharacterOfPosition(node.getStart()).line + 1, text: node.text });
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

function dashesInSource(path: string): string[] {
  return visibleStrings(path)
    .filter(({ text }) => DASH.test(text))
    .map(({ line, text }) => `${posix(path)}:${line}: ${text.trim().slice(0, 120)}`);
}

const sourceFiles = [
  ...filesUnder(join(ROOT, 'src', 'app'), /\.tsx?$/),
  ...filesUnder(join(ROOT, 'src', 'lib', 'legal'), /\.ts$/),
  join(ROOT, 'src', 'lib', 'seo', 'data.ts'),
].filter((path) => !TEST_FILE.test(posix(path)) && !NEVER_SERVED.some((dir) => posix(path).startsWith(dir)));

describe('no en or em dashes in visitor text', () => {
  it.each(['en', 'lt'])('translations (%s.json)', (language) => {
    const dictionary = JSON.parse(
      readFileSync(join(ROOT, 'src', 'lib', 'translations', `${language}.json`), 'utf8')
    ) as Record<string, string>;
    expect(Object.entries(dictionary).filter(([, value]) => DASH.test(value))).toEqual([]);
  });

  it('public/llms.txt', () => {
    const lines = readFileSync(join(ROOT, 'public', 'llms.txt'), 'utf8').split('\n');
    expect(lines.map((line, index) => `${index + 1}: ${line}`).filter((line) => DASH.test(line))).toEqual([]);
  });

  it('pages, components, legal texts and the SEO registry', () => {
    expect(sourceFiles.length).toBeGreaterThan(50);
    expect(sourceFiles.flatMap(dashesInSource)).toEqual([]);
  });

  it('text drawn inside the SVG images (text, tspan, title and desc elements; comments left out)', () => {
    const images = filesUnder(join(ROOT, 'public'), /\.svg$/i);
    expect(images.length).toBeGreaterThan(30);
    const found = images.flatMap((path) => {
      const svg = readFileSync(path, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
      return [...svg.matchAll(/<(text|tspan|title|desc)\b[^>]*>([\s\S]*?)<\/\1>/g)]
        .map((match) => match[2]!.replace(/<[^>]+>/g, ''))
        .filter((text) => DASH.test(text))
        .map((text) => `${posix(path)}: ${text.trim().slice(0, 120)}`);
    });
    expect(found).toEqual([]);
  });

  it('finds dashes in strings, escapes and JSX text but not in comments', () => {
    const sample = join(ROOT, 'src', 'test', '__mocks__', 'dash-sample.tsx');
    const source = ts.createSourceFile(
      sample,
      [
        '// a comment \u2014 ignored',
        "const a = 'plain';",
        "const b = 'escaped \\u2013 dash';",
        'const c = <p>text \u2014 here</p>;',
        '/* block \u2013 ignored */',
      ].join('\n'),
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX
    );
    const texts: string[] = [];
    const visit = (node: ts.Node): void => {
      if (ts.isStringLiteralLike(node) || ts.isJsxText(node)) texts.push(node.text);
      ts.forEachChild(node, visit);
    };
    visit(source);
    expect(texts.filter((text) => DASH.test(text))).toEqual(['escaped \u2013 dash', 'text \u2014 here']);
  });
});

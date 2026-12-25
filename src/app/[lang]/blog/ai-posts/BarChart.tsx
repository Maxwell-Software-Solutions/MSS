import type { ReactElement } from 'react';
import type { BarChartBlock, PostLang } from './types';

/** Fixed words around a chart, per language */
const TEXT: Record<PostLang, { table: string }> = {
  en: { table: 'Data table' },
  lt: { table: 'Duomenų lentelė' },
};

interface DataTableProps {
  caption: string;
  head: readonly [string, string];
  rows: ReadonlyArray<readonly [string, string]>;
  lang: PostLang;
}

/** The figures of a chart or a chart picture as text, folded under it */
export function DataTable({ caption, head, rows, lang }: DataTableProps): ReactElement {
  return (
    <details className="mt-3">
      <summary>{TEXT[lang].table}</summary>
      <div className="table-scroll" tabIndex={0}>
        <table className="table">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <th scope="col">{head[0]}</th>
              <th scope="col">{head[1]}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

/**
 * Drawing width in SVG units. The chart fills the column up to MAX_WIDTH pixels, so labels stay about 12px on a
 * phone and about 17px on a desktop.
 */
const WIDTH = 400;
const MAX_WIDTH = 460;
/** One bar: its label on the first line, the bar and its value under it */
const ROW = 54;
const LABEL_BASELINE = 17;
const BAR_TOP = 25;
const BAR_HEIGHT = 18;
/** Room to the right of the longest bar for its value */
const VALUE_ROOM = 52;
const FONT_SIZE = 15;

/** The axis ends at the next multiple of 10 above the largest value, so bars compare on one scale */
function axisEnd(values: readonly number[]): number {
  return Math.max(10, Math.ceil(Math.max(...values) / 10) * 10);
}

interface BarChartProps {
  chart: BarChartBlock;
  lang: PostLang;
}

/**
 * A horizontal bar chart drawn on the server as SVG: no script and no chart library. Screen readers get the whole
 * chart as one image label (title, unit and every value); the same figures are in the data table under it, and each
 * figure also appears in the post text. Colours come from the theme tokens, so the chart follows light and dark mode.
 */
export default function BarChart({ chart, lang }: BarChartProps): ReactElement {
  const scale = (WIDTH - VALUE_ROOM) / axisEnd(chart.bars.map((bar) => bar.value));
  const height = chart.bars.length * ROW;
  const label = `${chart.title} (${chart.unit}): ${chart.bars.map((bar) => `${bar.label} ${bar.display}`).join(', ')}`;

  return (
    <figure id={chart.id} className="my-8">
      <figcaption>
        <strong>{chart.title}</strong>
        <span className="block text-sm">{chart.unit}</span>
      </figcaption>
      <svg
        viewBox={`0 0 ${WIDTH} ${height}`}
        width="100%"
        role="img"
        aria-label={label}
        style={{ display: 'block', maxWidth: MAX_WIDTH, height: 'auto', marginTop: '1rem' }}
      >
        {chart.bars.map((bar, index) => {
          const top = index * ROW;
          const length = Math.max(2, bar.value * scale);
          return (
            <g key={bar.label}>
              <text x={0} y={top + LABEL_BASELINE} style={{ fill: 'var(--color-text-secondary)', fontSize: FONT_SIZE }}>
                {bar.label}
              </text>
              <rect
                x={0}
                y={top + BAR_TOP}
                width={length}
                height={BAR_HEIGHT}
                rx={3}
                style={{ fill: bar.highlight ? 'var(--color-accent)' : 'var(--color-muted)' }}
              />
              <text
                x={length + 8}
                y={top + BAR_TOP + BAR_HEIGHT - 4}
                style={{ fill: 'var(--color-text)', fontSize: FONT_SIZE, fontWeight: bar.highlight ? 600 : 400 }}
              >
                {bar.display}
              </text>
            </g>
          );
        })}
      </svg>
      <DataTable caption={chart.title} head={chart.head} rows={chart.bars.map((bar) => [bar.label, bar.display])} lang={lang} />
      <p className="mt-2 text-sm">{chart.source}</p>
    </figure>
  );
}

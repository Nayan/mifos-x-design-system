/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import type { CSSProperties } from 'react';
import { Bar, BarChart, Cell, LabelList, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartCard, ChartFrame, SERIES, STILL, tooltipProps, useChart } from './Chart.tsx';
import type { ChartFormat, ChartProps } from './Chart.tsx';

/* One bar per named row from a shared start line, the figure at the bar's end. Branches, products, arrears by days late.
 * The names are Kasturi's (a column of text, so they wrap, truncate and become links natively); Recharts draws the bars
 * in the next column, one row band per name, so each bar sits level with its name. Bars grow from the start edge in either direction. */

export interface BarListRow { label: string; sub?: string; value: number }

export interface BarListProps extends ChartProps {
  rows: BarListRow[];
  format?: ChartFormat;
  /** desc: largest first. none: the order given (arrears buckets keep theirs). */
  sort?: 'desc' | 'none';
  /** accent: one colour. series: the series colours. ageing: the ageing colours, for buckets given in order and ending at 91+ days:
   * five rows take buckets 1 to 5, four rows (arrears only, no Current) take 2 to 5. */
  tone?: 'accent' | 'ageing' | 'series';
  /** Each name becomes a button, and its bar opens it too. */
  onOpenRow?: (row: BarListRow) => void;
}

/** Room past the longest bar for its figure (Ksh 999,999 or Ksh 18.4M at 13px). */
const ROW = 44, BAR = 14, FIGURE = 88;

export function BarList({ rows, format = 'money', sort = 'desc', tone = 'accent', onOpenRow, ...props }: BarListProps) {
  const { w, short, exact, isRtl } = useChart(props, format);
  const colorOf = (i: number) => tone === 'ageing' ? `var(--kasturi-color-age-${Math.max(1, 5 - rows.length + 1 + i)})` : tone === 'series' ? SERIES[i % 4] : 'var(--color-accent)';
  const given = rows.map((r, i) => ({ ...r, color: colorOf(i) }));
  const data = sort === 'desc' ? given.sort((a, b) => b.value - a.value) : given;
  const max = Math.max(0, ...data.map((r) => r.value));
  const height = data.length * ROW;

  return (
    <ChartFrame {...props} kind="bar-list" height={height || ROW * 3} noData={w.noData} isEmpty={max <= 0}
      sentence={`${props.title}: ${data.map((r) => `${r.label} ${short(r.value)}`).join(', ')}`}
      rows={data.map((r) => ({ label: r.label, cells: [exact(r.value), ...(r.sub ? [r.sub] : [])] }))}>
      <div className="kasturi-bar-list" style={{ '--kasturi-chart-row': `${ROW}px` } as CSSProperties}>
        <ul className="kasturi-bar-list-names">
          {data.map((r, i) => (
            <li key={i}>
              {onOpenRow ? <button type="button" className="kasturi-chart-link" onClick={() => onOpenRow(r)}><bdi>{r.label}</bdi></button> : <span><bdi>{r.label}</bdi></span>}
              {r.sub ? <span className="kasturi-meta"><bdi>{r.sub}</bdi></span> : null}
            </li>
          ))}
        </ul>
        <div className="kasturi-bar-list-bars">
          <BarChart layout="vertical" data={data} responsive style={{ width: '100%', height }} margin={{ top: 0, bottom: 0, left: isRtl ? FIGURE : 0, right: isRtl ? 0 : FIGURE }}
            barCategoryGap={(ROW - BAR) / 2} cursor={onOpenRow ? 'pointer' : undefined}>
            {/* A reversed axis mirrors the bars, their rounded end and their figures. */}
            <XAxis type="number" hide domain={[0, max]} reversed={isRtl} />
            <YAxis type="category" dataKey="label" hide />
            <Tooltip {...tooltipProps} content={({ active, payload }) => {
              const r = payload?.[0]?.payload as (typeof data)[number] | undefined;
              return active && r ? <ChartCard color={r.color} title={r.label} value={exact(r.value)} meta={r.sub} /> : null;
            }} />
            <Bar dataKey="value" barSize={BAR} radius={[0, 4, 4, 0]} {...STILL}
              onClick={onOpenRow ? (d) => onOpenRow(d.payload as BarListRow) : undefined}>
              {data.map((r, i) => <Cell key={i} fill={r.color} />)}
              <LabelList dataKey="value" position="right" className="kasturi-chart-figure" fill="var(--color-text-primary)" formatter={(v) => short(Number(v))} />
            </Bar>
          </BarChart>
        </div>
      </div>
    </ChartFrame>
  );
}

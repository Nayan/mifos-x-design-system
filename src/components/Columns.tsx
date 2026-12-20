/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Bar, BarChart, CartesianGrid, Cell, LabelList, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartCard, ChartFrame, STILL, tooltipProps, useChart } from './Chart.tsx';
import type { ChartFormat, ChartProps } from './Chart.tsx';

/* Columns on one baseline, a hairline grid at the half and the top, and a figure printed only where it matters:
 * by default on the largest column and the current one. A period still running is lighter. Drawn by Recharts (BarChart);
 * in a right-to-left tenant the first column is on the right and the scale on the right. In a narrow column some period labels drop out,
 * the first and the last always stay. */

export interface Column {
  label: string;
  value: number;
  /** The period is still running: drawn lighter, "so far" in its tooltip. */
  isPartial?: boolean;
  /** Today, this week, this month: its label is bold and its figure printed. */
  isCurrent?: boolean;
  /** Print this column's figure, or not, whatever the default. */
  showValue?: boolean;
}

export interface ColumnsProps extends ChartProps {
  columns: Column[];
  format?: ChartFormat;
  height?: number;
}

/** The scale's top: the next round number at or above the largest value. */
export const niceMax = (v: number) => { const p = 10 ** Math.floor(Math.log10(v)); return ([1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((m) => m * p >= v) ?? 10) * p; };

export function Columns({ columns, format = 'number', height = 160, ...props }: ColumnsProps) {
  const { w, short, exact, isRtl } = useChart(props, format);
  const max = Math.max(0, ...columns.map((c) => c.value));
  const top = max > 0 ? niceMax(max) : 1;
  const largest = columns.findIndex((c) => c.value === max);
  const data = columns.map((c, i) => ({ ...c, isPrinted: c.showValue ?? (i === largest || !!c.isCurrent) }));

  return (
    <ChartFrame {...props} kind="columns" height={height} noData={w.noData} isEmpty={max <= 0}
      sentence={`${props.title}: ${data.map((c) => `${c.label} ${short(c.value)}`).join(', ')}`}
      rows={data.map((c) => ({ label: c.label, cells: [exact(c.value) + (c.isPartial ? ` (${w.soFar})` : '')] }))}>
      <BarChart data={data} responsive style={{ width: '100%', height }} margin={{ top: 20, right: 0, bottom: 0, left: 0 }} barCategoryGap="20%">
        <CartesianGrid vertical={false} stroke="var(--color-border)" />
        <XAxis dataKey="label" reversed={isRtl} interval="preserveStartEnd" minTickGap={6} tickLine={false} axisLine={{ stroke: 'var(--color-border-emphasized)' }}
          tick={({ x, y, index, payload }) => <text x={x} y={Number(y) + 12} textAnchor="middle" className="kasturi-chart-tick" data-current={data[index]?.isCurrent ? '' : undefined}>{payload.value}</text>} />
        <YAxis orientation={isRtl ? 'right' : 'left'} domain={[0, top]} ticks={[0, top / 2, top]} tickFormatter={(v) => short(Number(v))} width={52} axisLine={false} tickLine={false} />
        <Tooltip {...tooltipProps} content={({ active, payload }) => {
          const c = payload?.[0]?.payload as (typeof data)[number] | undefined;
          return active && c ? <ChartCard title={c.label} value={exact(c.value)} meta={c.isPartial ? w.soFar : undefined} /> : null;
        }} />
        <Bar dataKey="value" maxBarSize={24} radius={[4, 4, 0, 0]} {...STILL}>
          {data.map((c, i) => <Cell key={i} fill={c.isPartial ? 'color-mix(in oklab, var(--color-accent) 40%, var(--color-background-surface))' : 'var(--color-accent)'} />)}
          <LabelList dataKey="value" content={({ x, y, width, index, value }) => data[Number(index)]?.isPrinted
            ? <text x={Number(x) + Number(width) / 2} y={Number(y) - 6} textAnchor="middle" className="kasturi-chart-figure">{short(Number(value))}</text> : null} />
        </Bar>
      </BarChart>
    </ChartFrame>
  );
}

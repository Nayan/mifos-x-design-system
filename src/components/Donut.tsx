/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import type { ReactNode } from 'react';
import { Cell, Pie, PieChart, Tooltip } from 'recharts';
import { ChartCard, ChartFrame, SERIES, STILL, Swatch, tooltipProps, useChart } from './Chart.tsx';
import type { ChartFormat, ChartProps } from './Chart.tsx';

/* Parts of one whole: a ring of slices with the total in the middle, and a legend that names each part with its amount and share.
 * Recharts draws the ring (PieChart); the middle and the legend are Kasturi's. At most five slices: from the sixth part on,
 * the smallest fold into one "Other". The legend wraps under the ring when the column is narrow (below about 560 px). */

export interface DonutPart { label: string; sub?: string; value: number }

export interface DonutProps extends ChartProps {
  parts: DonutPart[];
  format?: ChartFormat;
  /** The middle: a word under the total, and the total itself when it is not the sum of the parts. */
  center?: { label?: ReactNode; value?: number };
}

const SIZE = 180, MAX = 5;

export function Donut({ parts, format = 'money', center, ...props }: DonutProps) {
  const { w, short, exact, share, isRtl } = useChart(props, format);
  const given = parts.filter((p) => p.value > 0);
  const sorted = [...given].sort((a, b) => b.value - a.value);
  const shown = given.length <= MAX ? given
    : [...sorted.slice(0, MAX - 1), { label: w.other, value: sorted.slice(MAX - 1).reduce((s, p) => s + p.value, 0) }];
  const data = shown.map((p, i) => ({ ...p, color: SERIES[Math.min(i, MAX - 1)] }));
  const total = center?.value ?? data.reduce((s, p) => s + p.value, 0);

  return (
    <ChartFrame {...props} kind="donut" height={SIZE} noData={w.noData} isEmpty={!data.length}
      sentence={`${props.title}: ${data.map((p) => `${p.label} ${share(p.value, total)}`).join(', ')}`}
      rows={data.map((p) => ({ label: p.label, cells: [exact(p.value), share(p.value, total)] }))}>
      <div className="kasturi-donut">
        <div className="kasturi-donut-plot">
          <PieChart width={SIZE} height={SIZE} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
            <Pie data={data} dataKey="value" nameKey="label" innerRadius={64} outerRadius={86} startAngle={90} endAngle={isRtl ? 450 : -270}
              paddingAngle={data.length > 1 ? 1.5 : 0} stroke="none" {...STILL}>
              {data.map((p) => <Cell key={p.label} fill={p.color} />)}
            </Pie>
            <Tooltip {...tooltipProps} content={({ active, payload }) => {
              const p = payload?.[0]?.payload as (typeof data)[number] | undefined;
              return active && p ? <ChartCard color={p.color} title={p.label} value={exact(p.value)} meta={[share(p.value, total), p.sub].filter(Boolean).join(' · ')} /> : null;
            }} />
          </PieChart>
          <div className="kasturi-donut-center" aria-hidden="true">
            <span className="kasturi-donut-total">{short(total)}</span>
            {center?.label ? <span className="kasturi-meta">{center.label}</span> : null}
          </div>
        </div>
        <ul className="kasturi-chart-legend">
          {data.map((p) => (
            <li key={p.label}>
              <Swatch color={p.color} />
              <span className="kasturi-chart-legend-name"><span><bdi>{p.label}</bdi></span>{'sub' in p && p.sub ? <span className="kasturi-meta"><bdi>{p.sub}</bdi></span> : null}</span>
              <span className="kasturi-num">{short(p.value)}</span>
              <span className="kasturi-meta kasturi-num">{share(p.value, total)}</span>
            </li>
          ))}
        </ul>
      </div>
    </ChartFrame>
  );
}

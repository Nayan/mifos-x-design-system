/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { useId } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { Skeleton } from '@astryxdesign/core/Skeleton';
import { VisuallyHidden } from '@astryxdesign/core/VisuallyHidden';
import { formatMoney, formatNumber, formatRate, KasturiWords } from '../format/index.ts';
import { useTenant } from './TenantProvider.tsx';

/* What every Kasturi chart shares: a name, a sentence and a table for a screen reader, amounts in the tenant's form,
 * a loading shape in the chart's own size, and one line when there is nothing to draw.
 * Recharts draws the marks of Donut, BarList, Columns and the instalment rail; Kasturi wraps it, so an app never imports Recharts.
 * Recharts draws in the browser only: a server render has Kasturi's parts (legend, labels, table) and an empty plot of the right size. */

export type ChartFormat = 'money' | 'number' | 'percent';

export interface ChartProps {
  /** Names the chart for a screen reader. The visible heading stays in the Section around it. */
  title: string;
  /** Replaces the sentence made from the data. */
  summary?: string;
  isLoading?: boolean;
  /** The line shown when there is nothing to draw. Default: "Nothing in this period", in the tenant's language. */
  empty?: ReactNode;
  currency?: string;
  locale?: string;
  className?: string;
  style?: CSSProperties;
}

/** The series colours, in order. The fifth is neutral: a donut's "Other". */
export const SERIES = [1, 2, 3, 4, 5].map((n) => `var(--kasturi-color-series-${n})`);
/** A colour as it looks before it is paid: the same hue, faded into the surface. */
export const pale = (c: string) => `color-mix(in oklab, ${c} 28%, var(--color-background-surface))`;
/** Fills the {n}-style holes in a word. */
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w)\}/g, (_, k) => String(v[k] ?? ''));
/** No Recharts animation: a money value never animates (src/theme.ts, motion). */
export const STILL = { isAnimationActive: false } as const;

/** The tenant, its words, and the three ways a chart prints a figure: short on the chart, exact in the tooltip and the table, and as a share. */
export function useChart({ currency, locale }: Pick<ChartProps, 'currency' | 'locale'>, format: ChartFormat = 'number') {
  const tenant = useTenant({ currency, locale });
  const w = KasturiWords.lookup(tenant.locale);
  const compact = new Intl.NumberFormat(tenant.locale, { notation: 'compact', maximumFractionDigits: 1, numberingSystem: tenant.numberingSystem });
  const short = (v: number) => {
    if (format === 'percent') return formatRate(v, null, { tenant, precision: 0 });
    if (format === 'number') return compact.format(v);
    const scaled = formatMoney(v, { tenant, scale: 'auto', precision: 1 });
    return (scaled?.isScaled ? scaled : formatMoney(v, { tenant, precision: 0 }))?.text ?? '—';
  };
  const exact = (v: number) => format === 'money' ? formatMoney(v, { tenant })?.text ?? '—'
    : format === 'percent' ? formatRate(v, null, { tenant, precision: 1 }) : formatNumber(v, { tenant, precision: Number.isInteger(v) ? 0 : 2 });
  const share = (v: number, total: number) => formatRate(total ? (v / total) * 100 : 0, null, { tenant, precision: 1 });
  return { tenant, w, short, exact, share, isRtl: tenant.dir === 'rtl' };
}

/** One row of the hidden table: the mark's name, then its figures. */
export interface ChartRow { label: string; cells: string[] }

interface FrameProps extends ChartProps {
  kind: string;
  /** The plot's height, kept while loading and when empty, so the page does not jump. */
  height: number;
  /** The sentence made from the data. */
  sentence: string;
  rows: ChartRow[];
  isEmpty: boolean;
  noData: string;
  children: ReactNode;
}

/** The figure around every chart. The drawn chart is not hidden from assistive technology (its tooltip works by keyboard);
 * the sentence and the table give the same figures in words. */
export function ChartFrame({ kind, height, sentence, rows, isEmpty, noData, title, summary, isLoading, empty, className, style, children }: FrameProps) {
  const id = useId();
  const shared = { role: 'group', 'aria-label': title, 'data-kind': kind, className: className ? `kasturi-chart ${className}` : 'kasturi-chart', style };
  if (isLoading) return <figure {...shared} aria-busy="true"><Skeleton width="100%" height={height} radius={1} /></figure>;
  if (isEmpty) return <figure {...shared}><p className="kasturi-chart-empty" style={{ minBlockSize: height }}>{empty ?? noData}</p></figure>;
  return (
    <figure {...shared} aria-describedby={id}>
      <VisuallyHidden as="div">
        <p id={id}>{summary ?? sentence}</p>
        <table>
          <caption>{title}</caption>
          <tbody>{rows.map((r, i) => <tr key={i}><th scope="row">{r.label}</th>{r.cells.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
        </table>
      </VisuallyHidden>
      {children}
    </figure>
  );
}

/** A colour chip for a legend, a key or a tooltip. */
export const Swatch = ({ color }: { color: string }) => <span aria-hidden="true" className="kasturi-chart-swatch" style={{ background: color }} />;

/** The card a tooltip shows: the mark's name, its exact figure, and a quieter line. */
export function ChartCard({ color, title, value, meta }: { color?: string; title: ReactNode; value?: ReactNode; meta?: ReactNode }) {
  return (
    <div className="kasturi-chart-card">
      <span className="kasturi-chart-card-title">{color ? <Swatch color={color} /> : null}{title}</span>
      {value != null ? <span className="kasturi-chart-card-value">{value}</span> : null}
      {meta ? <span className="kasturi-meta">{meta}</span> : null}
    </div>
  );
}

/** Recharts' tooltip, with Kasturi's card inside: shows on hover and on keyboard focus, Esc closes it. */
export const tooltipProps = {
  ...STILL,
  cursor: false,
  wrapperStyle: { outline: 'none', zIndex: 'var(--kasturi-z-tooltip)' as unknown as number },
} as const;

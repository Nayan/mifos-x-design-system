/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { Bar, BarChart, Cell, LabelList, Tooltip, XAxis, YAxis } from 'recharts';
import { VisuallyHidden } from '@astryxdesign/core/VisuallyHidden';
import { formatDate, formatNumber } from '../format/index.ts';
import { ChartFrame, SERIES, STILL, Swatch, fill, pale, tooltipProps, useChart } from './Chart.tsx';
import type { ChartProps } from './Chart.tsx';
import { INSTALMENT_STATES, StateSquare, stateWord } from './StateSquare.tsx';
import type { InstalmentState } from './StateSquare.tsx';

/* A loan's repayment schedule at a glance. Up to 18 instalments it is a rail: one column per instalment, its height what is due,
 * stacked principal, interest and fees, pale until paid, and the state square under it (Recharts draws the columns).
 * Above 18 it is a year grid: one row per year, one column per month, one square per instalment, each row ending with its counts
 * (Kasturi's markup). Both show the same card on hover and on keyboard focus, and the keys under them say what colour and fill mean. */

export interface Instalment {
  number: number;
  /** YYYY-MM-DD. */
  dueDate: string;
  principal: number;
  interest: number;
  /** Fees and penalties together. */
  fees?: number;
  state: InstalmentState;
  /** What has been paid against it. */
  paid?: number;
  /** YYYY-MM-DD: when it was paid off. */
  paidOn?: string;
  /** Paid late: the days late it was paid. Overdue: the days it is overdue today. */
  daysLate?: number;
}

export interface InstalmentChartProps extends ChartProps {
  instalments: Instalment[];
  /** auto: a rail up to 18 instalments, the year grid above. */
  layout?: 'auto' | 'rail' | 'grid';
  /** The keys under the chart. */
  hasKey?: boolean;
}

const RAIL_MAX = 18, RAIL_HEIGHT = 120;
const PARTS = ['principal', 'interest', 'fees'] as const;
const due = (p: Instalment) => p.principal + p.interest + (p.fees ?? 0);
const shareOf = (p: Instalment) => (due(p) ? Math.min(1, (p.paid ?? 0) / due(p)) : 0);
const isPaid = (p: Instalment) => p.state === 'paid' || p.state === 'paid-late';

export function InstalmentChart({ instalments: P, layout = 'auto', hasKey = true, ...props }: InstalmentChartProps) {
  const chart = useChart(props, 'money');
  const { tenant, w, exact, isRtl } = chart;
  const name = props.title;
  const date = (iso?: string) => (iso ? formatDate(iso, { tenant }) : '—');
  const n = (x: number) => formatNumber(x, { tenant });
  const nameOf = (p: Instalment) => fill(w.instalmentOf, { n: n(p.number), m: n(P.length) });
  const how = (p: Instalment) =>
    p.state === 'paid' ? (p.paidOn ? fill(w.paidOnTime, { d: date(p.paidOn) }) : w.statePaid)
    : p.state === 'paid-late' ? (p.paidOn ? fill(w.paidLateBy, { d: date(p.paidOn), n: n(p.daysLate ?? 0) }) : w.statePaidLate)
    : p.state === 'overdue' ? fill(w.overdueBy, { a: exact(p.paid ?? 0), n: n(p.daysLate ?? 0) })
    : p.state === 'written-off' || p.state === 'rescheduled' ? stateWord(w, p.state) : w.notPaid;
  const isRail = layout === 'rail' || (layout === 'auto' && P.length <= RAIL_MAX);
  const count = (s: InstalmentState) => P.filter((p) => p.state === s).length;
  const next = P.find((p) => p.state === 'next');

  /** What a hover or keyboard focus on an instalment shows: its split, and when and how it was paid. */
  const card = (p: Instalment) => (
    <div className="kasturi-chart-card" data-kind="instalment">
      <span className="kasturi-chart-card-title"><StateSquare state={p.state} share={shareOf(p)} size={14} isDecorative />{nameOf(p)}</span>
      <span className="kasturi-meta">{fill(w.dueOn, { d: date(p.dueDate) })}</span>
      <span className="kasturi-chart-card-rows">
        {PARTS.map((k, j) => (p[k] ?? 0) > 0 ? <span key={k}><Swatch color={SERIES[j]} /><span>{[w.principal, w.interest, w.fees][j]}</span><span className="kasturi-num">{exact(p[k] ?? 0)}</span></span> : null)}
        <span data-total=""><span /><span>{w.total}</span><span className="kasturi-num">{exact(due(p))}</span></span>
      </span>
      <span className="kasturi-meta" data-state={p.state}>{how(p)}</span>
    </div>
  );

  return (
    <ChartFrame {...props} kind="instalments" height={isRail ? RAIL_HEIGHT + 48 : 160} noData={w.noData} isEmpty={!P.length}
      sentence={[`${name}: ${n(P.length)} ${w.instalments}`, fill(w.ofPaid, { a: n(count('paid') + count('paid-late')), b: n(P.length) }),
        ...(count('overdue') ? [fill(w.nOverdue, { n: n(count('overdue')) })] : []), ...(next ? [`${w.stateNext} ${date(next.dueDate)}`] : [])].join(', ')}
      rows={P.map((p) => ({ label: nameOf(p), cells: [date(p.dueDate), exact(due(p)), stateWord(w, p.state), how(p)] }))}>
      {isRail ? <Rail P={P} card={card} isRtl={isRtl} nextWord={w.stateNext} locale={tenant.locale} />
        : <YearGrid P={P} card={card} name={name} n={n} w={w} locale={tenant.locale} isRtl={isRtl} />}
      {hasKey ? (
        <div className="kasturi-chart-keys">
          <span className="kasturi-chart-key">
            <span className="kasturi-chart-key-title">{w.eachSquare}</span>
            {INSTALMENT_STATES.filter(count).map((s) => <span key={s}><StateSquare state={s} share={s === 'overdue' ? 0.45 : 0} size={14} isDecorative />{stateWord(w, s)}</span>)}
            {count('overdue') ? <span className="kasturi-meta">{w.filledShare}</span> : null}
          </span>
          {isRail ? (
            <span className="kasturi-chart-key">
              <span className="kasturi-chart-key-title">{w.eachColumn}</span>
              {PARTS.map((k, j) => j < 2 || P.some((p) => (p.fees ?? 0) > 0) ? <span key={k}><Swatch color={SERIES[j]} />{[w.principal, w.interest, w.fees][j]}</span> : null)}
              {P.some((p) => !isPaid(p)) ? <span><Swatch color={pale(SERIES[0])} />{w.paleUnpaid}</span> : null}
            </span>
          ) : null}
        </div>
      ) : null}
    </ChartFrame>
  );
}

const monthShort = (iso: string, locale: string, month: 'short' | 'narrow' = 'short') => new Intl.DateTimeFormat(locale, { month, timeZone: 'UTC' }).format(new Date(iso.slice(0, 7) + '-01T00:00:00Z'));

/** Up to 18 instalments. The squares and month names are a row of Kasturi markup under the plot; the plot has no side margins,
 * so each square sits under its column in either direction. */
function Rail({ P, card, isRtl, nextWord, locale }: { P: Instalment[]; card: (p: Instalment) => ReactNode; isRtl: boolean; nextWord: string; locale: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const data = P.map((p) => ({ ...p, fees: p.fees ?? 0 }));
  // The topmost part with a value carries the "Next due" label.
  const topPart = (p: Instalment) => ((p.fees ?? 0) > 0 ? 2 : p.interest > 0 ? 1 : 0);
  return (
    <div className="kasturi-instalment-rail">
      <BarChart data={data} responsive style={{ width: '100%', height: RAIL_HEIGHT }} margin={{ top: 22, right: 0, bottom: 0, left: 0 }} barCategoryGap="22%"
        onMouseMove={(s) => setHover(s.activeTooltipIndex == null ? null : Number(s.activeTooltipIndex))} onMouseLeave={() => setHover(null)}>
        <XAxis dataKey="number" hide reversed={isRtl} />
        <YAxis hide domain={[0, 'dataMax']} />
        <Tooltip {...tooltipProps} content={({ active, payload }) => {
          const p = payload?.[0]?.payload as Instalment | undefined;
          return active && p ? card(p) : null;
        }} />
        {PARTS.map((k, j) => (
          <Bar key={k} dataKey={k} stackId="due" maxBarSize={24} radius={[3, 3, 0, 0]} stroke="var(--color-background-surface)" strokeWidth={1} {...STILL}>
            {data.map((p) => <Cell key={p.number} fill={isPaid(p) ? SERIES[j] : pale(SERIES[j])} />)}
            <LabelList dataKey={k} content={({ x, y, width, index }) => {
              const p = data[Number(index)];
              return p?.state === 'next' && topPart(p) === j ? <text x={Number(x) + Number(width) / 2} y={Number(y) - 8} textAnchor="middle" className="kasturi-chart-figure" data-strong="">{nextWord}</text> : null;
            }} />
          </Bar>
        ))}
      </BarChart>
      <div className="kasturi-instalment-rail-row" aria-hidden="true">
        {P.map((p, i) => <span key={p.number}><StateSquare state={p.state} share={shareOf(p)} size={16} isActive={hover === i} isDecorative /></span>)}
      </div>
      <div className="kasturi-instalment-rail-row kasturi-instalment-rail-months kasturi-meta" aria-hidden="true">
        {P.map((p, i) => <span key={p.number}>{i === 0 || p.dueDate.slice(0, 7) !== P[i - 1].dueDate.slice(0, 7) ? <><span>{monthShort(p.dueDate, locale)}</span><span>{monthShort(p.dueDate, locale, 'narrow')}</span></> : ''}</span>)}
      </div>
    </div>
  );
}

/** Above 18 instalments: one row per year, one column per month (a month with two instalments stacks them), each row ending
 * with what that year holds. One tab stop; the arrow keys move between instalments in schedule order, Home and End go to the
 * first and last, Escape closes the card. */
function YearGrid({ P, card, name, n, w, locale, isRtl }: { P: Instalment[]; card: (p: Instalment) => ReactNode; name: string; n: (x: number) => string; w: ReturnType<typeof useChart>['w']; locale: string; isRtl: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  const years = [...new Set(P.map((p) => p.dueDate.slice(0, 4)))];
  const year = new Intl.NumberFormat(locale, { useGrouping: false });
  const months = Array.from({ length: 12 }, (_, i) => `2026-${String(i + 1).padStart(2, '0')}-01`);
  const at = (y: string, m: number) => P.map((p, i) => ({ p, i })).filter(({ p }) => p.dueDate.slice(0, 7) === `${y}-${String(m + 1).padStart(2, '0')}`);
  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: isRtl ? -1 : 1, ArrowLeft: isRtl ? 1 : -1, ArrowDown: 1, ArrowUp: -1 }[e.key];
    const to = step ? Math.min(P.length - 1, Math.max(0, (active ?? -step) + step)) : e.key === 'Home' ? 0 : e.key === 'End' ? P.length - 1 : undefined;
    if (to !== undefined) { e.preventDefault(); setActive(to); } else if (e.key === 'Escape') setActive(null);
  };
  return (
    <div className="kasturi-year-grid-box"><div className="kasturi-year-grid" tabIndex={0} aria-label={name} onKeyDown={onKeyDown} onMouseLeave={() => setActive(null)}
      onFocus={(e) => { if (e.target === e.currentTarget && active == null) setActive(Math.max(0, P.findIndex((p) => p.state === 'next'))); }} onBlur={() => setActive(null)}>
      <span />
      {months.map((m) => <span key={m} className="kasturi-meta kasturi-year-grid-month"><span>{monthShort(m, locale)}</span><span>{monthShort(m, locale, 'narrow')}</span></span>)}
      <span />
      {years.map((y) => {
        const inYear = P.filter((p) => p.dueDate.startsWith(y));
        const paidN = inYear.filter(isPaid).length, lateN = inYear.filter((p) => p.state === 'paid-late').length, overN = inYear.filter((p) => p.state === 'overdue').length;
        return (
          <div key={y} className="kasturi-year-grid-row">
            <span className="kasturi-year-grid-year">{year.format(Number(y))}</span>
            {months.map((_, m) => (
              <span key={m} className="kasturi-year-grid-cell">
                {at(y, m).map(({ p, i }) => (
                  <span key={p.number} className="kasturi-year-grid-slot" onMouseEnter={() => setActive(i)}>
                    <StateSquare state={p.state} share={shareOf(p)} size={22} isActive={active === i} isDecorative />
                    {active === i ? card(p) : null}
                  </span>
                ))}
              </span>
            ))}
            <span className="kasturi-meta kasturi-year-grid-sum">
              {fill(w.ofPaid, { a: n(paidN), b: n(inYear.length) })}
              {lateN ? <> · {fill(w.nLate, { n: n(lateN) })}</> : null}
              {overN ? <> · <span data-state="overdue">{fill(w.nOverdue, { n: n(overN) })}</span></> : null}
            </span>
          </div>
        );
      })}
      <VisuallyHidden aria-live="polite">{active == null ? '' : `${fill(w.instalmentOf, { n: n(P[active].number), m: n(P.length) })}, ${stateWord(w, P[active].state)}`}</VisuallyHidden>
    </div></div>
  );
}

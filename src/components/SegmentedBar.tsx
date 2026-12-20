/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import type { ReactNode } from 'react';
import { ChartFrame, fill, useChart } from './Chart.tsx';
import type { ChartFormat, ChartProps } from './Chart.tsx';

/* One part of a loan (principal, interest, fees) as one bar: paid, overdue, not due yet, written off, with 2 px gaps,
 * and the figure at the end in words. Kasturi's own markup, like AgeingIndicator's strip: a single bar has no marks
 * to move between, so it needs no chart library, and it renders on the server. Written off is striped, so it reads without colour. */

export type SegmentKind = 'paid' | 'overdue' | 'later' | 'written-off';
export interface SegmentedBarPart { kind: SegmentKind; value: number }

export interface SegmentedBarProps extends ChartProps {
  parts: SegmentedBarPart[];
  format?: ChartFormat;
  /** The words at the end. Default: "Ksh 120,000.00 paid of Ksh 350,000.00". */
  end?: ReactNode;
}

export function SegmentedBar({ parts, format = 'money', end, ...props }: SegmentedBarProps) {
  const { w, exact } = useChart(props, format);
  const word = { paid: w.paid, overdue: w.stateOverdue, later: w.stateLater, 'written-off': w.stateWrittenOff };
  const shown = parts.filter((p) => p.value > 0);
  const total = shown.reduce((s, p) => s + p.value, 0);
  const paid = shown.filter((p) => p.kind === 'paid').reduce((s, p) => s + p.value, 0);
  return (
    <ChartFrame {...props} kind="segmented-bar" height={20} noData={w.noData} isEmpty={total <= 0}
      sentence={`${props.title}: ${shown.map((p) => `${word[p.kind]} ${exact(p.value)}`).join(', ')}`}
      rows={shown.map((p) => ({ label: word[p.kind], cells: [exact(p.value)] }))}>
      <div className="kasturi-segmented-bar">
        <span className="kasturi-segmented-bar-track" aria-hidden="true">
          {shown.map((p, i) => <span key={i} data-kind={p.kind} title={`${word[p.kind]}: ${exact(p.value)}`} style={{ flex: `${p.value} 0 0` }} />)}
        </span>
        <span className="kasturi-num">{end ?? fill(w.paidOf, { a: exact(paid), b: exact(total) })}</span>
      </div>
    </ChartFrame>
  );
}

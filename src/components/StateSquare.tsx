/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import type { CSSProperties } from 'react';
import { formatRate } from '../format/index.ts';
import type { Words } from '../format/index.ts';
import { useChart } from './Chart.tsx';

/* One instalment's state as a small square: the fill says how much is paid, the colour and the edge say the state.
 * Paid is solid; paid late is solid with a hole; overdue fills from the bottom by the share paid; next and later are empty
 * (next in the accent, later with a thin edge); written off is striped; rescheduled has a dashed edge. So no two states differ by colour alone.
 * The app decides the state (it needs the business date and the product's grace); Kasturi draws it. */

export type InstalmentState = 'paid' | 'paid-late' | 'overdue' | 'next' | 'later' | 'written-off' | 'rescheduled';

/** The states in the order a key lists them. */
export const INSTALMENT_STATES: InstalmentState[] = ['paid', 'paid-late', 'overdue', 'next', 'later', 'written-off', 'rescheduled'];

/** A state in the tenant's words. */
export const stateWord = (w: Words, s: InstalmentState) => ({
  paid: w.statePaid, 'paid-late': w.statePaidLate, overdue: w.stateOverdue, next: w.stateNext, later: w.stateLater, 'written-off': w.stateWrittenOff, rescheduled: w.stateRescheduled,
})[s];

export interface StateSquareProps {
  state: InstalmentState;
  /** 0 to 1: the share paid. Drawn for an overdue instalment. */
  share?: number;
  size?: number;
  /** Outlined: the instalment a hover card is showing. */
  isActive?: boolean;
  /** Beside words that already say the state (a key, a card): hidden from a screen reader. */
  isDecorative?: boolean;
  locale?: string;
  className?: string;
  style?: CSSProperties;
}

export function StateSquare({ state, share = 0, size = 16, isActive = false, isDecorative = false, locale, className, style }: StateSquareProps) {
  const { tenant, w } = useChart({ locale });
  const s = Math.min(1, Math.max(0, share));
  const label = stateWord(w, state) + (state === 'overdue' && s > 0 ? `, ${formatRate(s * 100, null, { tenant, precision: 0 })} ${w.paid.toLowerCase()}` : '');
  return (
    <span role={isDecorative ? undefined : 'img'} aria-label={isDecorative ? undefined : label} aria-hidden={isDecorative || undefined}
      className={className ? `kasturi-state-square ${className}` : 'kasturi-state-square'} data-state={state} data-active={isActive ? '' : undefined}
      style={{ '--kasturi-square-size': `${size}px`, '--kasturi-square-share': `${s * 100}%`, ...style } as CSSProperties} />
  );
}

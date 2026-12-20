/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import type { CSSProperties, ReactNode } from 'react';
import { formatRate } from '../format/index.ts';
import { useChart } from './Chart.tsx';

/* One share of a whole as an arc on a track, the figure in the middle: how much of a loan is repaid.
 * Kasturi's own SVG: one arc has no marks to point at, so it needs no chart library, and it renders on the server.
 * The arc runs clockwise from the top, anticlockwise in a right-to-left tenant. */

export interface RingProps {
  /** Named with the share for a screen reader: "Repaid: 62%". */
  title: string;
  /** 0 to 1. null: no arc (a loan not yet disbursed). */
  share: number | null;
  tone?: 'accent' | 'warning' | 'error' | 'neutral';
  size?: number;
  /** What the middle says. Shown, not read: the name carries the share. */
  children?: ReactNode;
  locale?: string;
  className?: string;
  style?: CSSProperties;
}

const STROKE = 10;

export function Ring({ title, share, tone = 'accent', size = 128, children, locale, className, style }: RingProps) {
  const { tenant, w, isRtl } = useChart({ locale });
  const s = share == null ? null : Math.min(1, Math.max(0, share));
  const c = size / 2, r = c - STROKE / 2 - 3, len = 2 * Math.PI * r;
  return (
    <div role="img" aria-label={`${title}: ${s == null ? w.na : formatRate(s * 100, null, { tenant, precision: 0 })}`}
      className={className ? `kasturi-ring ${className}` : 'kasturi-ring'} style={{ inlineSize: size, blockSize: size, ...style }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={c} cy={c} r={r} fill="none" stroke="var(--color-track)" strokeWidth={STROKE} />
        {s ? <circle cx={c} cy={c} r={r} fill="none" stroke={tone === 'neutral' ? 'var(--color-border-emphasized)' : `var(--color-${tone})`} strokeWidth={STROKE}
          strokeLinecap={s < 1 ? 'round' : 'butt'} strokeDasharray={`${s * len} ${len}`} transform={`rotate(-90 ${c} ${c})${isRtl ? ` translate(0 ${size}) scale(1 -1)` : ''}`} /> : null}
      </svg>
      <div className="kasturi-ring-center" aria-hidden="true">{children}</div>
    </div>
  );
}

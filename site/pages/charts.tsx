/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/* Charts: Kasturi's chart parts, from a dashboard's parts of a whole to one loan's repayment picture. */
import { BarList, Columns, Donut, INSTALMENT_STATES, InstalmentChart, Ring, SegmentedBar, StateSquare } from '@mifos/kasturi';
import type { Instalment } from '@mifos/kasturi';
import { Block, Demo, Page } from '../kit.tsx';

const PRODUCTS = [{ label: 'Biashara loan', sub: '112 loans', value: 8420500 }, { label: 'Asset finance', sub: '41 loans', value: 4918300 }, { label: 'School fees loan', sub: '88 loans', value: 3206450 }, { label: 'Emergency loan', sub: '95 loans', value: 1861000 }];
const BRANCHES = [{ label: 'Kisumu Central', sub: '248 loans · 31 in arrears', value: 18406250 }, { label: 'Kisumu West', sub: '173 loans · 19 in arrears', value: 12118400 }, { label: 'Siaya', sub: '121 loans · 22 in arrears', value: 7982600 }, { label: 'Homa Bay', sub: '96 loans · 9 in arrears', value: 6240300 }];
const ARREARS = [{ label: '1–30 days', sub: '2,110 loans', value: 421500 }, { label: '31–60 days', sub: '964 loans', value: 208300 }, { label: '61–90 days', sub: '612 loans', value: 139800 }, { label: '91+ days', sub: '701 loans', value: 162400 }];
const MONTHS = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct'];
const DISBURSED = [21, 14, 26, 24, 29, 22, 19, 25, 31, 27, 33, 6];
const WEEK = [['Wed 7', 96420], ['Thu 8', 61300], ['Fri 9', 88150], ['Sat 10', 0], ['Mon 12', 124800], ['Tue 13', 52300], ['Wed 14', 71900]] as const;

/** A fictional loan of Ksh 350,000 on business date 7 Oct 2026: paid up to `paidUpTo` (two paid 4 days late), the next one overdue
 * with 45% paid, then next due, then later. */
function schedule(n: number, start: [number, number], paidUpTo: number): Instalment[] {
  return Array.from({ length: n }, (_, i) => {
    const dueDate = new Date(Date.UTC(start[0], start[1] - 1 + i, 7)).toISOString().slice(0, 10);
    const principal = Math.round((350000 / n) * (0.92 + (i * 0.16) / n)), interest = Math.round(((n - i) * 4900) / n), fees = i === 0 ? 1500 : 0;
    const total = principal + interest + fees;
    const state = i < paidUpTo ? (i === 2 || i === 13 ? 'paid-late' : 'paid') : i === paidUpTo ? 'overdue' : i === paidUpTo + 1 ? 'next' : 'later';
    return { number: i + 1, dueDate, principal, interest, fees, state, paid: state === 'overdue' ? Math.round(total * 0.45) : state.startsWith('paid') ? total : 0,
      paidOn: state === 'paid-late' ? dueDate.slice(0, 8) + '11' : state === 'paid' ? dueDate : undefined, daysLate: state === 'paid-late' ? 4 : state === 'overdue' ? 30 : undefined };
  });
}
const RAIL = schedule(12, [2026, 1], 8), GRID = schedule(36, [2024, 9], 24);
const big = { fontSize: 20, fontWeight: 600 };

export function Charts() {
  return (
    <Page title="Charts" summary="Parts of a whole, rows to compare, counts per period, and one loan's repayment picture. Every chart names itself to a screen reader and carries a table of its figures, shows its tooltip on hover and on keyboard focus, mirrors right to left, and has a loading shape and an empty line.">
      <Block title="Donut" from="kasturi" card="components/donut/donut.card.html"
        note="Parts of one whole: the total in the middle, a legend with each part's amount and share. At most five slices; from the sixth part on, the smallest fold into Other. The legend goes under the ring in a narrow column.">
        <Demo layout="fill"><Donut title="Loan book by product" parts={PRODUCTS} center={{ label: 'outstanding' }} /></Demo>
        <Demo title="Loading and empty" note="the chart keeps its size; nothing to draw is one line, never an empty ring">
          <div className="site-fill"><Donut title="Loan book by product" parts={[]} isLoading /></div>
          <div className="site-fill"><Donut title="Loan book by product" parts={[]} /></div>
        </Demo>
      </Block>
      <Block title="BarList" from="kasturi" card="components/bar-list/bar-list.card.html"
        note="One bar per named row from a shared start line, the figure at the bar's end. Largest first unless the order means something; with onOpenRow each name is a button.">
        <Demo layout="fill"><div className="site-fill"><BarList title="By branch" rows={BRANCHES} onOpenRow={() => {}} /></div></Demo>
        <Demo title="Arrears by days late" note="tone ageing, order kept: four rows take buckets 2 to 5" layout="fill">
          <div className="site-fill"><BarList title="Arrears by days late" rows={ARREARS} sort="none" tone="ageing" /></div>
        </Demo>
      </Block>
      <Block title="Columns" from="kasturi" card="components/columns/columns.card.html"
        note="A count or amount per period on one baseline. Only the largest and the current column print their figure; the tooltip has every one. A period still running is lighter.">
        <Demo layout="fill"><div className="site-fill"><Columns title="Loans disbursed per month" columns={MONTHS.map((label, i) => ({ label, value: DISBURSED[i], ...(i === 11 ? { isPartial: true, isCurrent: true } : {}) }))} /></div></Demo>
        <Demo title="Due in the next 7 days" note="money; today is the current column" layout="fill">
          <div className="site-fill"><Columns title="Due in the next 7 days" format="money" columns={WEEK.map(([label, value], i) => ({ label, value, isCurrent: i === 0 }))} /></div>
        </Demo>
      </Block>
      <Block title="Ring" from="kasturi" card="components/ring/ring.card.html"
        note="One share of a whole as an arc, the figure in the middle. The tone is the loan's state, decided by the app. No share, no arc.">
        <Demo>
          <Ring title="Repaid" share={0.62}><span style={big}>62%</span><span className="kasturi-meta">repaid</span></Ring>
          <Ring title="Repaid" share={0.38} tone="warning"><span style={big}>38%</span><span className="kasturi-meta">30 days late</span></Ring>
          <Ring title="Repaid" share={null} size={96}><span className="kasturi-meta">Pending</span></Ring>
        </Demo>
      </Block>
      <Block title="SegmentedBar" from="kasturi" card="components/segmented-bar/segmented-bar.card.html"
        note="One part of a loan as paid, overdue and not due yet, the figure at the end in words. Written off is striped, so it reads without colour.">
        <Demo layout="stack">
          <SegmentedBar title="Principal" parts={[{ kind: 'paid', value: 120000 }, { kind: 'overdue', value: 8000 }, { kind: 'later', value: 222000 }]} />
          <SegmentedBar title="Interest" parts={[{ kind: 'paid', value: 30420 }, { kind: 'overdue', value: 2105 }, { kind: 'later', value: 19800 }]} />
          <SegmentedBar title="Principal, written off" parts={[{ kind: 'paid', value: 64000 }, { kind: 'written-off', value: 86000 }]} />
        </Demo>
      </Block>
      <Block title="InstalmentChart" from="kasturi" card="components/instalment-chart/instalment-chart.card.html"
        note="A loan's repayment schedule at a glance. Up to 18 instalments, a rail: one column per instalment, stacked principal, interest and fees, pale until paid, its state square under it. Above 18, a year grid. The app decides each state.">
        <Demo title="Rail" note="12 instalments: eight paid, one overdue with 45% paid, next due in October" layout="fill"
          code={'<InstalmentChart title="Instalments" instalments={instalments} />   // 12 instalments: a rail'}>
          <div className="site-fill"><InstalmentChart title="Instalments" instalments={RAIL} /></div>
        </Demo>
        <Demo title="Year grid" note="36 instalments; arrow keys move between them, Escape closes the card" layout="fill"
          code={'<InstalmentChart title="Instalments" instalments={instalments} />   // 36 instalments: the year grid'}>
          <div className="site-fill"><InstalmentChart title="Instalments" instalments={GRID} hasKey={false} /></div>
        </Demo>
      </Block>
      <Block title="StateSquare" from="kasturi" names="StateSquare, INSTALMENT_STATES" card="components/state-square/state-square.card.html"
        note="One instalment's state anywhere a schedule is shown. The fill is the share paid; the colour and the edge are the state, so no two states differ by colour alone.">
        <Demo>{INSTALMENT_STATES.map((s) => <StateSquare key={s} state={s} share={s === 'overdue' ? 0.45 : 0} />)}</Demo>
      </Block>
      <Block title="Series colours" note="--kasturi-color-series-1 to -4, in this order, for a chart's categories; -5 is the neutral Other. Distinct under the common colour-vision deficiencies in light and dark. Status, money direction and ageing keep their own colours.">
        <Demo>{[1, 2, 3, 4, 5].map((n) => <span key={n} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><span style={{ width: 28, height: 28, borderRadius: 4, background: `var(--kasturi-color-series-${n})` }} /><code>series-{n}</code></span>)}</Demo>
      </Block>
    </Page>
  );
}

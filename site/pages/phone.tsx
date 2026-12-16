/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/* Phone: what Kasturi adds for someone holding a phone. A shell, a density, a table that stacks, a sum that still foots. */
import { useContext } from 'react';
import { TextInput } from '@astryxdesign/core/TextInput';
import { Button, Footing, FootingRow, LedgerTable, Money, MoneyInput } from '@mifos/kasturi';
import type { LedgerColumn, LedgerRow } from '@mifos/kasturi';
import { Block, Demo, Frame, Page, PageLink, SettingsContext } from '../kit.tsx';

const COLUMNS: LedgerColumn[] = [
  { key: 'narration', header: 'Narration' },
  { key: 'valueDate', header: 'Value date', type: 'date' },
  { key: 'ref', header: 'Reference', type: 'id' },
  { key: 'amount', header: 'Amount', type: 'money', signDisplay: 'always' },
  { key: 'status', header: 'Status', type: 'status' },
  { key: 'teller', header: 'Teller', list: 'hidden' },
];
const ROWS: LedgerRow[] = [
  { id: 't1', narration: 'Cash deposit, till 1', valueDate: '2026-10-07', ref: 'TXN-2610070418', amount: 18450, teller: 'Akinyi O.' },
  { id: 't2', narration: 'Cheque deposit, Equity Bank', valueDate: '2026-10-05', ref: 'TXN-2610050118', amount: 2500, status: { family: 'status', tone: 'warning', label: 'In clearing', size: 'sm' }, teller: 'Akinyi O.' },
  { id: 't3', narration: 'Monthly ledger fee', valueDate: '2026-10-01', ref: 'TXN-2610010007', amount: -50, state: 'reversed', teller: 'System' },
];
/** A phone's width and density around a demo, so it shows what a phone shows. */
const phone = { maxWidth: 390, width: '100%' };

export function Phone() {
  const { theme, locale } = useContext(SettingsContext);
  return (
    <Page title="Phone" summary="The same parts in the hand: a shell with a tab bar, a touch density where every control is at least 44px, tables that stack into lists, and sums that still foot. For a client's self-service or a field officer's round, in a phone browser or an installed web app. Staff screens adapt by themselves.">
      <Block title="PhoneShell" from="kasturi" card="components/phone-shell/phone-shell.card.html"
        note={<>A top bar, the page, the screen's one primary action in reach of the thumb, and a tab bar of three to five destinations. Inside a flow the tab bar goes: a payment under way has one way forward and one way back. The frame is the Self-service home template, live; its tabs and buttons lead to the other six <PageLink to="screens">phone screens</PageLink>.</>}>
        <Frame src={`templates/self-service-home/index.html?theme=${theme}&locale=${locale}&frame=none`} title="Self-service home" width={390} height={844} />
      </Block>
      <Block title="Touch density"
        note={<>The third density, after Comfortable and Dense. <code>PhoneShell</code> sets <code>data-density="touch"</code> on its root, and inside it Astryx's own size and type tokens take new values: controls 44px, rows 56px, body text 16px (a phone zooms the page when a focused field is smaller). No component is rewritten for the phone.</>}>
        <Demo title="The same code at two densities" note="Comfortable, then Touch" layout="stack">
          <div data-density="comfortable" style={phone}><MoneyInput label="Amount" defaultValue={15000} /><TextInput label="What it is for" value="School uniform" width="100%" /><Button label="Check transfer" variant="primary" /></div>
          <div data-density="touch" style={phone}><MoneyInput label="Amount" defaultValue={15000} /><TextInput label="What it is for" value="School uniform" width="100%" /><Button label="Check transfer" variant="primary" /></div>
        </Demo>
      </Block>
      <Block title="LedgerTable as a list" from="kasturi" names="LedgerTable" card="components/ledger-table/ledger-table.card.html"
        note={<>A table with six columns does not fit a phone, and scrolling it sideways hides the amount. The ledger stacks each row instead, by itself, when it is narrower than 640px (<code>layout="list"</code> or <code>"table"</code> forces one): the first text column leads and the money column ends the row; under them, the full width of the row, come the status chips and the other columns as details. A column says <code>list: 'title'</code>, <code>'amount'</code> or <code>'hidden'</code> when those defaults do not fit, and <code>table: 'hidden'</code> to appear in the stacked row only. Totals, row states, loading, empty and error are the table's own.</>}>
        <Demo layout="fill" isFlush>
          <div data-density="touch" style={phone}>
            <LedgerTable layout="list" caption="Transactions" columns={COLUMNS} rows={ROWS} isSelectable={false} totals={[{ label: 'Money in', amount: 20950 }, { label: 'Money out', amount: 0 }]} totalsNote="Posted only · excludes 1 reversed" />
          </div>
        </Demo>
      </Block>
      <Block title="Staff screens on a phone" from="kasturi" names="AppShell" card="components/app-shell/app-shell.card.html"
        note={<>A staff screen is built once. <code>AppShell</code> measures itself, and narrower than 640px it lays itself out for a phone: the rail and the sidebar move into a drawer behind a menu button, the title sits above its actions, the right panel covers the page, the density is touch and the status bar keeps the business date. The frame is the Loan account template, the same file the desk uses; all eleven <PageLink to="screens">staff screens</PageLink> do this.</>}>
        <Frame src={`templates/loan-account/index.html?theme=${theme}&locale=${locale}&frame=none`} title="Loan account on a phone" width={390} height={844} />
      </Block>
      <Block title="Footing" from="kasturi" names="Footing, FootingRow" card="components/footing/footing.card.html"
        note="A figure shown as the sum of its parts, each with its operator, the total last. A client who is about to pay sees what the amount is made of: a transfer and its fee, a loan and its interest, a payoff quote. AccountBalance and TillSummary are built on it. The app adds nothing up: core banking returns the parts and the total.">
        <Demo layout="fill">
          <div data-density="touch" style={phone}>
            <Footing label="How the amount to close is made up">
              <FootingRow label="Principal outstanding" sub="After 8 of 24 instalments" value={<Money amount={70129.94} />} />
              <FootingRow op="+" label="Interest to today" value={<Money amount={935.07} />} />
              <FootingRow op="+" label="Early-closure charge" sub="2% of the principal outstanding" value={<Money amount={1402.6} />} />
              <FootingRow op="=" label="Amount to close" value={<Money amount={72467.61} />} isTotal />
            </Footing>
          </div>
        </Demo>
      </Block>
    </Page>
  );
}

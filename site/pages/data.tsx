/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/* Data display: tables, lists and the surfaces that hold them. Dense data is rows, edge to edge, with hairlines; cards are for widgets. */
import { useState } from 'react';
import { Card } from '@astryxdesign/core/Card';
import { Collapsible } from '@astryxdesign/core/Collapsible';
import { Heading } from '@astryxdesign/core/Heading';
import { Icon } from '@astryxdesign/core/Icon';
import { List, ListItem } from '@astryxdesign/core/List';
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList';
import { Table, useTableSortable, useTableSortableState } from '@astryxdesign/core/Table';
import type { TableColumn } from '@astryxdesign/core/Table';
import { Text } from '@astryxdesign/core/Text';
import { AgeingIndicator, AuditTrailRow, LedgerTable, Money, Section, StatusChip } from '@mifos/kasturi';
import { AS_OF, AS_OF_STALE, LEDGER_COLUMNS, LEDGER_ROWS, LEDGER_TOTALS, LOANS } from '../data.ts';
import type { Loan } from '../data.ts';
import { Block, Demo, Page, useFormat } from '../kit.tsx';
import { LoanTableView } from '../patterns/LoanTableView.tsx';
import loanTableViewSource from '../patterns/LoanTableView.tsx?raw';

const loanColumns: TableColumn<Loan>[] = [
  { key: 'client', header: 'Client', sortable: true },
  { key: 'product', header: 'Product', sortable: true },
  { key: 'dpd', header: 'Days past due', sortable: true, renderCell: (loan) => <AgeingIndicator variant="inline" dpd={loan.dpd} /> },
  { key: 'outstanding', header: 'Outstanding', align: 'end', sortable: true, renderCell: (loan) => <Money variant="column" amount={loan.outstanding} /> },
];
const SORTABLE_CODE = `const columns: TableColumn<Loan>[] = [
  { key: 'client', header: 'Client', sortable: true },
  { key: 'product', header: 'Product', sortable: true },
  { key: 'dpd', header: 'Days past due', sortable: true, renderCell: (loan) => <AgeingIndicator variant="inline" dpd={loan.dpd} /> },
  { key: 'outstanding', header: 'Outstanding', align: 'end', sortable: true, renderCell: (loan) => <Money variant="column" amount={loan.outstanding} /> },
];

const { sortedData, sortConfig } = useTableSortableState<Loan>({ data: loans, defaultSort: [{ sortKey: 'outstanding', direction: 'descending' }] });
const sort = useTableSortable<Loan>(sortConfig);

<Table data={sortedData} columns={columns} idKey="id" hasHover plugins={{ sort }} />`;

function SortableLoans() {
  const { sortedData, sortConfig } = useTableSortableState<Loan>({ data: LOANS.slice(0, 6), defaultSort: [{ sortKey: 'outstanding', direction: 'descending' }] });
  const sort = useTableSortable<Loan>(sortConfig);
  return <Table data={sortedData} columns={loanColumns} idKey="id" hasHover plugins={{ sort }} />;
}

const LEDGER_STATES = ['Rows', 'Loading', 'Empty', 'Error', 'Stale', 'Print'] as const;
const LEDGER_CODE = `<LedgerTable
  caption="Branch ledger, Kisumu Central"
  columns={columns}          // type: 'date' | 'id' | 'status' | 'money' …
  rows={rows}                // state: 'reversed' | 'flagged' | 'overdue'
  totals={totals}            // the band above the table; it must foot
  totalsNote="Posted only · excludes 1 pending, 1 failed, 1 reversed"
  asOf={{ asOf }}
  selectedIds={selected}
  onSelectionChange={setSelected}
  onOpenRow={(row) => open(row.id)}
  empty={{ title: 'No postings on 07 Oct 2026 for Kisumu Central', body: 'Change the value date to see earlier days.' }}
/>`;

function Ledger() {
  const [state, setState] = useState<(typeof LEDGER_STATES)[number]>('Rows');
  const [selected, setSelected] = useState(['r2']);
  return (
    <div className="site-fill">
      <p className="site-switch" role="group" aria-label="Ledger state">
        {LEDGER_STATES.map((s) => <button key={s} type="button" aria-pressed={state === s} onClick={() => setState(s)}>{s}</button>)}
      </p>
      <LedgerTable caption="Branch ledger, Kisumu Central" columns={LEDGER_COLUMNS} rows={state === 'Empty' ? [] : LEDGER_ROWS}
        totals={LEDGER_TOTALS} totalsNote="Posted only · excludes 1 pending, 1 failed, 1 reversed"
        asOf={state === 'Stale' ? { asOf: AS_OF_STALE, businessDate: '2026-10-06', state: 'stale', onRefresh: () => setState('Rows') } : { asOf: AS_OF }}
        isLoading={state === 'Loading'} isPrint={state === 'Print'} selectedIds={selected} onSelectionChange={setSelected}
        error={state === 'Error' ? { title: 'Ledger did not load', body: 'Core banking timed out after 30 s. Your filters are kept.', actionLabel: 'Try again', onAction: () => setState('Rows') } : undefined}
        empty={{ title: 'No postings on 07 Oct 2026 for Kisumu Central', body: 'Postings appear here once the branch day opens. Change the value date to see earlier days.', actionLabel: 'Show 06 Oct 2026', onAction: () => setState('Rows') }} />
    </div>
  );
}

export function Tables() {
  return (
    <Page title="Tables" summary="Money columns sit at the end edge with their decimal marks in line. Totals go in a band above the table and must foot. A row's state is an icon and a word, never a colour alone.">
      <Block title="LedgerTable" from="kasturi" card="components/ledger-table/ledger-table.card.html"
        note="The ledger: money, rate, date and identifier columns formatted for the tenant, a totals band, a sticky header, selection, row states, and j / k / space / enter on the keyboard. Try each state.">
        <Demo layout="fill" isFlush code={LEDGER_CODE}><Ledger /></Demo>
      </Block>
      <Block title="Table" from="astryx" note="Astryx's table for everything that is not a ledger. Cells take Kasturi's figures; the density follows the top bar.">
        <Demo title="Plain" layout="fill" isFlush>
          <Table data={LOANS.slice(0, 4)} idKey="id" columns={[{ key: 'client', header: 'Client' }, { key: 'product', header: 'Product' }, { key: 'officer', header: 'Loan officer' }]} />
        </Demo>
        <Demo title="Sortable" note="click a header; the plugin draws the arrows, the hook sorts the rows" layout="fill" isFlush code={SORTABLE_CODE}><SortableLoans /></Demo>
        <Demo title="Striped, compact, column dividers" layout="fill" isFlush>
          <Table data={LOANS.slice(0, 5)} idKey="id" density="compact" isStriped dividers="columns" columns={[{ key: 'id', header: 'Account' }, { key: 'client', header: 'Client' }, { key: 'product', header: 'Product' }]} />
        </Demo>
      </Block>
      <Block title="Table view" note="Search, filter, sort, select, act on the selection, and page: the whole worklist, composed. Its source is the pattern on the Table view page.">
        <Demo layout="fill" isFlush code={loanTableViewSource}><LoanTableView /></Demo>
      </Block>
    </Page>
  );
}

export function Lists() {
  const { date } = useFormat();
  return (
    <Page title="Lists and details" summary="A list is rows with one main line each. The details of a record are labels and values, read down the page. History is a trail of events that cannot be edited.">
      <Block title="List" from="astryx" names="List, ListItem" note="Rows with a label, a second line and something at the end.">
        <Demo layout="fill" isFlush>
          <List hasDividers>
            <ListItem label="Wanjiru Kamau" description="SA-0042-118736 · Savings" startContent={<Icon icon="kasturi:piggy-bank" />} endContent={<Money amount={61230.5} />} onClick={() => {}} />
            <ListItem label="Otieno Hardware Ltd" description="CA-0042-120914 · Current" startContent={<Icon icon="kasturi:wallet" />} endContent={<Money amount={-18400} />} onClick={() => {}} />
            <ListItem label="Achieng Odhiambo" description="LN-0042-131002 · Business loan" startContent={<Icon icon="kasturi:hand-coins" />} endContent={<StatusChip size="sm" tone="success" label="Active" />} onClick={() => {}} />
          </List>
        </Demo>
      </Block>
      <Block title="MetadataList" from="astryx" names="MetadataList, MetadataListItem" note="The facts of one record. Kasturi's CitedFigure uses it for provenance.">
        <Demo>
          <MetadataList title="Product terms">
            <MetadataListItem label="Product">Business loan</MetadataListItem>
            <MetadataListItem label="Principal"><Money amount={350000} /></MetadataListItem>
            <MetadataListItem label="Rate">14.5% p.a., reducing</MetadataListItem>
            <MetadataListItem label="Term">48 months</MetadataListItem>
            <MetadataListItem label="Disbursed">{date('2026-10-07')}</MetadataListItem>
          </MetadataList>
          <MetadataList columns={2} title="Two columns">
            <MetadataListItem label="Branch">Kisumu Central</MetadataListItem>
            <MetadataListItem label="Loan officer">J. Wekesa</MetadataListItem>
            <MetadataListItem label="Next due">{date('2026-11-07')}</MetadataListItem>
            <MetadataListItem label="Instalment"><Money amount={9652.4} /></MetadataListItem>
          </MetadataList>
        </Demo>
      </Block>
      <Block title="AuditTrailRow" from="kasturi" card="components/audit-trail-row/audit-trail-row.card.html"
        note="One event that cannot be changed: when, who (a person, the system or an agent), what, before and after, and why.">
        <Demo layout="fill">
          <div className="site-fill">
            <AuditTrailRow isFirst at="2026-10-07T08:42:00Z" actor={{ name: 'Grace Wambui', role: 'Branch operations manager' }} action="approved late-payment interest waiver on" target="LN-0042-104017"
              changes={[{ field: 'Late-payment interest', from: 4250, to: 0, kind: 'money' }]} reason="Bank-side return; client paid on time." status={{ tone: 'success', label: 'Approved' }} eventId="EVT-9E77C4" />
            <AuditTrailRow at="2026-10-07T08:05:00Z" actor={{ name: 'Collections agent', kind: 'agent', on: 'Grace Wambui' }} action="proposed late-payment interest waiver on" target="LN-0042-104017"
              reason="Return code R03 is bank-side; 3 prior instalments were on time." status={{ tone: 'info', label: 'Proposed' }} eventId="EVT-9E77C2" />
            <AuditTrailRow isLast at="2026-10-05T03:00:00Z" actor={{ name: 'Direct debit batch', kind: 'system' }} action="charged late-payment interest on" target="LN-0042-104017"
              changes={[{ field: 'Late-payment interest', from: 0, to: 4250, kind: 'money' }]} eventId="EVT-9E7701" />
          </div>
        </Demo>
      </Block>
      <Block title="Collapsible" from="astryx" note="Detail that most readers skip. Open by default when the content is needed to act.">
        <Demo layout="stack">
          <Collapsible trigger="Charges on this loan" defaultIsOpen={false}>
            <MetadataList>
              <MetadataListItem label="Processing fee"><Money amount={5000} /></MetadataListItem>
              <MetadataListItem label="Excise duty"><Money amount={900} /></MetadataListItem>
            </MetadataList>
          </Collapsible>
        </Demo>
      </Block>
    </Page>
  );
}

export function Surfaces() {
  return (
    <Page title="Sections and cards" summary="Page regions are square with hairline borders, and data runs edge to edge inside them. A rounded card is for a widget or a settings group, never for a table.">
      <Block title="Section" from="kasturi" card="components/section/section.card.html"
        note="A square region of a page with a header: title, count, as-of and actions. padding={0} lets a table or a KPI strip run to its edges.">
        <Demo layout="fill" isFlush>
          <Section title="Branch position" description="Deposits and loans held at Kisumu Central" asOf={AS_OF} actions={[{ label: 'Export', icon: <Icon icon="kasturi:download" /> }]}>
            <MetadataList columns={2}>
              <MetadataListItem label="Deposits"><Money amount={518204377.15} /></MetadataListItem>
              <MetadataListItem label="Loans"><Money amount={372741856.4} /></MetadataListItem>
            </MetadataList>
          </Section>
        </Demo>
        <Demo title="Agent tone" note="the one surface an agent speaks from" layout="fill" isFlush>
          <Section title="Agent" tone="agent" count="1 open">
            <Text>Dormancy agent found 312 savings accounts with no client-initiated activity for 12 months.</Text>
          </Section>
        </Demo>
      </Block>
      <Block title="Card" from="astryx" note="A widget or a settings group: surface fill, hairline, 12px radius, no shadow at rest.">
        <Demo>
          <Card width={260}>
            <Heading level={4}>Statement delivery</Heading>
            <Text type="supporting" color="secondary">Monthly, by email, on the first business day.</Text>
          </Card>
          <Card width={260} variant="muted">
            <Heading level={4}>Receipts</Heading>
            <Text type="supporting" color="secondary">By SMS to 0712 345 678.</Text>
          </Card>
        </Demo>
      </Block>
    </Page>
  );
}

/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/* Pattern: a worklist. Search and a filter narrow the rows, headers sort them, checkboxes select them,
 * a toolbar acts on the selection and states its total, and the list pages six rows at a time. */
import { useMemo, useState } from 'react';
import { EmptyState } from '@astryxdesign/core/EmptyState';
import { Selector } from '@astryxdesign/core/Selector';
import { HStack } from '@astryxdesign/core/Stack';
import { paginateData, Table, TableSelectionToolbar, useTablePagination, useTableSelection, useTableSelectionState, useTableSortable, useTableSortableState } from '@astryxdesign/core/Table';
import type { TableColumn } from '@astryxdesign/core/Table';
import { TextInput } from '@astryxdesign/core/TextInput';
import { useToast } from '@astryxdesign/core/Toast';
import { AgeingIndicator, Button, Money, Section, useTenant } from '@mifos/kasturi';
import { formatDate, formatMoney, formatRate } from '@mifos/kasturi/format';
import { AS_OF, LOANS, PRODUCTS } from '../data.ts';
import type { Loan } from '../data.ts';

const PAGE_SIZE = 6;

export function LoanTableView() {
  const tenant = useTenant();
  const showToast = useToast();
  const [query, setQuery] = useState('');
  const [product, setProduct] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set());

  // Money, rate and date columns sit at the end edge and go through the tenant's formatters.
  const columns = useMemo<TableColumn<Loan>[]>(() => [
    { key: 'client', header: 'Client', sortable: true, renderCell: (loan) => <span>{loan.client}<br /><small data-kasturi-id="">{loan.id}</small></span> },
    { key: 'product', header: 'Product', sortable: true },
    { key: 'dpd', header: 'Days past due', sortable: true, renderCell: (loan) => <AgeingIndicator variant="inline" dpd={loan.dpd} /> },
    { key: 'nextDue', header: 'Next due', sortable: true, renderCell: (loan) => formatDate(loan.nextDue, { tenant }) },
    { key: 'rate', header: 'Rate', align: 'end', sortable: true, renderCell: (loan) => formatRate(loan.rate, 'p.a.', { tenant }) },
    { key: 'outstanding', header: 'Outstanding', align: 'end', sortable: true, renderCell: (loan) => <Money variant="column" amount={loan.outstanding} /> },
  ], [tenant]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LOANS.filter((loan) => (!product || loan.product === product) && (!q || loan.client.toLowerCase().includes(q) || loan.id.toLowerCase().includes(q)));
  }, [query, product]);
  const { sortedData, sortConfig } = useTableSortableState<Loan>({ data: filtered, defaultSort: [{ sortKey: 'dpd', direction: 'descending' }] });
  const { selectionConfig, selectionState } = useTableSelectionState<Loan>({ data: filtered, idKey: 'id', selectedKeys, setSelectedKeys });
  const sort = useTableSortable<Loan>(sortConfig);
  const selection = useTableSelection<Loan>({ ...selectionConfig, getRowLabel: (loan) => loan.client });
  const pagination = useTablePagination<Loan>({ page, onPageChange: setPage, totalItems: filtered.length, pageSize: PAGE_SIZE });

  const narrow = <T,>(set: (value: T) => void) => (value: T) => { set(value); setPage(1); };
  const clear = () => { setQuery(''); setProduct(null); setPage(1); };
  const selectedTotal = LOANS.filter((loan) => selectedKeys.has(loan.id)).reduce((sum, loan) => sum + loan.outstanding, 0);

  return (
    <Section title="Loan accounts" count={filtered.length} asOf={AS_OF} padding={0}>
      <HStack gap={3} padding={3} vAlign="end" wrap="wrap">
        <TextInput label="Search" value={query} onChange={narrow(setQuery)} startIcon="search" placeholder="Client or account" hasClear width={260} />
        <Selector label="Product" options={PRODUCTS.map((p) => ({ value: p, label: p }))} value={product} onChange={narrow(setProduct)} placeholder="All products" hasClear width={200} />
      </HStack>
      <TableSelectionToolbar
        selection={selectionState}
        renderSelectionLabel={(count) => `${count} selected · ${formatMoney(selectedTotal, { tenant })?.text} outstanding`}
        startContent={<Button variant="ghost" label="Assign to officer" onClick={() => { showToast({ body: `${selectionState.selectedCount} loans assigned to P. Atieno.` }); selectionState.clearSelection(); }} />}
      />
      <Table
        data={paginateData(sortedData, page, PAGE_SIZE)}
        columns={columns}
        idKey="id"
        hasHover
        plugins={{ sort, selection, pagination }}
        emptyState={<EmptyState isCompact title="No loan matches these filters" description="Clear the search or choose another product." actions={<Button label="Clear filters" onClick={clear} />} />}
      />
    </Section>
  );
}

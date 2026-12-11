The surface of record for money: use LedgerTable for any list of postings, instalments, payments or balances.

```jsx
import { LedgerTable } from '@mifos/kasturi';
<LedgerTable
  caption="Branch ledger, Kisumu Central"
  density="comfortable"
  columns={[
    { key: 'valueDate', header: 'Value date', type: 'date' },
    { key: 'ref', header: 'Reference', type: 'id' },
    { key: 'party', header: 'Counterparty', secondaryKey: 'account' },
    { key: 'instalments', header: 'Instalments', type: 'number' },
    { key: 'par', header: 'PAR 30+', type: 'rate' },
    { key: 'status', header: 'Status', type: 'status' },
    { key: 'amount', header: 'Amount', type: 'money' },
  ]}
  rows={rows}
  totals={[{ label: 'Credits', amount: 94770.5 }, { label: 'Debits', amount: -350000 }, { label: 'Net', amount: -255229.5 }]}
  asOf={{ asOf: '2026-10-07T15:42:00Z' }}
  totalsNote="Posted only · excludes 1 pending, 1 failed, 1 reversed"
/>
```

- Column types: `money`, `number` (counts, tenant grouping), `rate` (percent with optional `basis`, one decimal), `date`, `id`, `status`. All three numeric types end-align with tabular digits; pass raw numbers, never pre-formatted strings.
- Totals sit in a band above, never in a footer row, and must foot; they count posted rows only, never pending, failed or reversed. Show `roundingLine` if display rounding breaks the sum.
- Row `state`: overdue (clock), flagged (flag), reversed (undo + struck, muted amount). Selected rows take the accent-muted fill.
- Keyboard: focus the body, j/k or arrows move, space selects, enter opens.
- On a phone the ledger stacks each row by itself, when it is narrower than 640px (`layout="list"` or `"table"` forces one; print is always a table). The first text column leads and the money column ends the row; under them, the full width of the row, come the status chips, a row state said in words, and the other columns as details. Override per column with `list: 'title' | 'amount' | 'hidden'`. A column with `table: 'hidden'` appears in the stacked row only: a statement keeps Debit and Credit on a desk and leads with one signed amount on a phone. Never let a ledger scroll sideways on a phone.
- `isPrint` forces stripes and removes the selection column, the sticky header and the height limit. `isSelectable={false}` hides selection; `isLoading`, `error` and `empty` are the three other states.
- Built from Astryx Table parts, CheckboxInput, EmptyState, Skeleton and IconButton.

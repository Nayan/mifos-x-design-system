Use InstalmentChart for a loan's repayment schedule at a glance (Loan 360's Position tab). Up to 18 instalments it is a rail of columns; above 18 a year grid.

```jsx
import { InstalmentChart } from '@mifos/kasturi';
<InstalmentChart title="Instalments" instalments={[
  { number: 1, dueDate: '2026-01-07', principal: 27410, interest: 4900, fees: 1500, state: 'paid', paid: 33810, paidOn: '2026-01-07' },
  { number: 9, dueDate: '2026-09-07', principal: 29944, interest: 1633, state: 'overdue', paid: 14210, daysLate: 30 },
  { number: 10, dueDate: '2026-10-07', principal: 30100, interest: 1300, state: 'next' },
]} />
```

- The app decides each `state`: `paid` · `paid-late` · `overdue` · `next` · `later` · `written-off` · `rescheduled`. The rule needs the business date and the product's grace, which Kasturi does not have.
- `daysLate`: for paid-late, how late it was paid; for overdue, how many days it is overdue today. `paid` is what has been paid against it; an overdue square fills by that share.
- `layout="rail" | "grid"` forces one. `hasKey={false}` drops the keys when the screen shows them once for several charts.
- Hover or focus shows the instalment's card (split, total, how it was paid). The year grid is one tab stop: arrow keys, Home, End, Escape.

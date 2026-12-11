Use StatusChip for any enumerated state in a row or header; pick the family by meaning, not by colour.

```jsx
import { StatusChip } from '@mifos/kasturi';
<StatusChip family="status" tone="success" label="Posted" />
<StatusChip family="status" tone="warning" label="KYC pending" />
<StatusChip family="direction" tone="debit" />            // − Debit (copper, not red)
<StatusChip family="ageing" tone={4} />                   // ring · 61–90 days
```

- Status = outcome of a process. Direction = inflow/outflow (a debit is not an error). Ageing = days past due, with shape dot → half → full → ring → square.
- Exports: `AGE_LABELS` and `AgeMark` (the shape alone, `<AgeMark step={4} />`) for legends and the Ageing indicator.
- `isDisabled` needs `disabledReason`, shown on hover and focus.

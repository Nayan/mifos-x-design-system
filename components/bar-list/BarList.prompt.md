Use BarList to compare named rows: branches, products, officers, arrears buckets. One bar per row from a shared start line, the figure at its end.

```jsx
import { BarList } from '@mifos/kasturi';
<BarList title="By branch" rows={[{ label: 'Kisumu Central', sub: '248 loans · 31 in arrears', value: 18406250 }, { label: 'Siaya', value: 7982600 }]}
  onOpenRow={(row) => openBranch(row.label)} />
<BarList title="Arrears by days late" sort="none" tone="ageing"
  rows={[{ label: '1–30 days', value: 421500 }, { label: '31–60 days', value: 208300 }, { label: '61–90 days', value: 139800 }, { label: '91+ days', value: 162400 }]} />
```

- `sort="desc"` (default) puts the largest first; `sort="none"` keeps your order, as buckets need.
- `tone="ageing"` takes the ageing colours for buckets given in order and ending at 91+: five rows are buckets 1–5, four rows (no Current) are 2–5. Put an AgeingIndicator strip above it when the share of the whole matters.
- `onOpenRow` makes each name a button (and its bar clickable). Without it the names are text.

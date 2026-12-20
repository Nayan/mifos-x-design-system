Use Donut for parts of one whole on a dashboard: the loan book by product, deposits by type. Put it in a Section that carries the visible heading.

```jsx
import { Donut } from '@mifos/kasturi';
<Donut title="Loan book by product" format="money" center={{ label: 'outstanding' }}
  parts={[{ label: 'Biashara loan', sub: '112 loans', value: 8420500 }, { label: 'Asset finance', sub: '41 loans', value: 4918300 }]} />
```

- At most five slices: from the sixth part on, the smallest fold into "Other". Zero parts are left out.
- The middle is the sum of the parts; pass `center.value` when the whole is more than the parts shown.
- `format`: `money` (default), `number` or `percent` (values are percentages, 6.4 not 0.064). Labels are short (Ksh 8.4M); the tooltip and the screen-reader table are exact.
- Not for change over time (use Columns) or for one share of a whole (use Ring).

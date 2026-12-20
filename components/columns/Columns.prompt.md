Use Columns for a count or amount per period: loans disbursed per month, new clients per week, due in the next 7 days.

```jsx
import { Columns } from '@mifos/kasturi';
<Columns title="Loans disbursed per month" format="number"
  columns={[{ label: 'Sept', value: 33 }, { label: 'Oct', value: 6, isPartial: true, isCurrent: true }]} />
```

- Only the largest column and the current one print their figure; `showValue` on a column overrides. The tooltip has every figure.
- `isPartial`: the period is still running; the column is lighter and its tooltip says "so far". `isCurrent`: its label is bold.
- The scale has three ticks (0, half, a round top). `height` defaults to 160.
- In a right-to-left tenant the first period is on the right and the scale on the right.

Use TillSummary on a cashier's till screen and at till close: expected cash from the day's postings beside the physical count.

```jsx
import { TillSummary } from '@mifos/kasturi';
<TillSummary opening={150000} cashIn={412850} cashOut={188200} cashInCount={46} cashOutCount={19} limit={500000}
  denominations={[{ value: 1000 }, { value: 500 }, { value: 200 }, { value: 100 }, { value: 50 }, { value: 20, kind: 'coin' as const }, { value: 10, kind: 'coin' as const }].map((d, i) => ({ ...d, count: counts[i] }))}
  onCountChange={(i, n) => setCount(i, n)} />
```

- Opening float + cash in − cash out = expected. Counted is the sum of denomination × count. Variance is stated in words: "Short by Ksh 29,430.00. Recount before you close the till."
- Expected and Counted are the two figures a cashier compares, so both sit as headline figures on one baseline.
- Pass `state="closed"` to show the recorded count read-only. The till-limit bar (Astryx ProgressBar) warns at 90%. The count fields are Astryx TextInput.

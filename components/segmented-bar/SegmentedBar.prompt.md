Use SegmentedBar for one part of a loan as paid, overdue and not due yet: Loan 360's "Paid and left", one bar each for principal, interest and fees.

```jsx
import { SegmentedBar } from '@mifos/kasturi';
<SegmentedBar title="Principal" parts={[{ kind: 'paid', value: 120000 }, { kind: 'overdue', value: 8000 }, { kind: 'later', value: 222000 }]} />
<SegmentedBar title="Principal" parts={[{ kind: 'paid', value: 64000 }, { kind: 'written-off', value: 86000 }]} />
```

- Kinds: `paid` (accent), `overdue` (warning), `later` (track), `written-off` (error stripes, so it reads without colour).
- The end says "Ksh 120,000.00 paid of Ksh 350,000.00" by default; `end` replaces it. The figure column has a fixed width, so bars stacked in one card share a scale; under 480px it goes below the bar.
- Kasturi's own markup, so it renders on the server.

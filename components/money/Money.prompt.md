The figure primitive: every amount on a Kasturi screen renders through Money so currency, scale, sign and precision are never improvised.

```jsx
import { Money } from '@mifos/kasturi';
<Money amount={1234567} />                                   // Ksh 1,234,567.00
<Money amount={-4567.25} variant="column" />                 // −Ksh 4,567.25, right-aligned 13/500
<Money amount={372741856.4} variant="kpi" />                 // Ksh 372.74M, exact on hover
<Money amount={124500} variant="delta" tone="positive" />    // +Ksh 124,500.00
<Money amount={2104.25} drcr />                              // Ksh 2,104.25 Cr
<Money amount={4471302.18} currency="USD" locale="en-US" variant="kpi" />  // $4.47M
<Money amount={null} />   // —   (not available; never 0)
<Money amount={undefined} /> // skeleton (not yet computed)
```

- U+2212 minus, never hyphen; sign is never colour.
- Minor units always shown unless the value is scaled; scaled values always expose the exact figure on hover/focus and to screen readers.
- Screen readers hear "minus 4,567.25 Kenyan shillings", not symbols.
- `isLoading` (or `amount={undefined}`) shows a skeleton; `isStruck` and `isMuted` mark a reversed entry; `hasExactOnHover={false}` drops the tooltip on a scaled figure.
- The formatters are in `@mifos/kasturi/format` (formatMoney, formatDate, formatDateTime, formatRate, formatNumber, parseAmount, MINUS) and need no React.

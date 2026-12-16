Use AccountBalance on any savings or current account screen so the available figure is never shown without the arithmetic behind it.

```jsx
import { AccountBalance } from '@mifos/kasturi';
<AccountBalance ledger={84250.4} uncleared={2500} holds={[{ label: 'Loan guarantee', amount: 5000, ref: 'LN-0042-131002' }]} minimumBalance={500} overdraftLimit={0}
  accruedInterest={312.18} interestRate={6} interestBasis="p.a., daily balance, posted monthly" lastPosted="2026-09-30" asOf="2026-10-07T15:42:00Z" />
<AccountBalance variant="compact" ledger={84250.4} available={75050.4} />
```

- Ledger − uncleared − holds − minimum + overdraft = available. The component foots the lines itself; pass `available` only when the core computed it, and the component warns when the two disagree.
- Every line is a Money figure in the tenant currency; holds are itemised with their reference in mono.
- `compact` shows the headline pair only (available, ledger) for panels and linked-account cards.

Use Footing wherever an amount must visibly add up: a payoff quote, the cost of a loan, what a transfer takes from an account, a settlement.

```jsx
import { Footing, FootingRow, Money } from '@mifos/kasturi';
<Footing label="How the amount to close is made up">
  <FootingRow label="Principal outstanding" sub="After 8 of 24 instalments" value={<Money amount={70129.94} />} />
  <FootingRow op="+" label="Interest to today" value={<Money amount={935.07} />} />
  <FootingRow op="+" label="Early-closure charge" sub="2% of the principal outstanding" value={<Money amount={1402.6} />} />
  <FootingRow op="=" label="Amount to close" value={<Money amount={72467.61} />} isTotal />
</Footing>
```

- One row per part, with its operator (`+`, `−`, `=`, `×`) before the label. The first row has none. The total is last, with `isTotal`.
- The parts and the total both come from core banking. The screen shows them and never adds them up itself. If they do not foot, that is a finding to show, not to hide.
- `sub` is a second, smaller line: the rate, the period, the reason for a charge. A charge always says what it is a percentage of.
- Every `value` is a `Money`, so the tenant's currency, digits and direction apply. An amount that is not known is `amount={null}` (a dash), never 0.
- `label` on `Footing` names the sum for a screen reader. The operators are decoration; the labels carry the meaning.
- `AccountBalance` (ledger − holds − minimum = available) and `TillSummary` (opening + in − out = expected) are built on it. Use those for a balance or a till, and Footing for every other sum.

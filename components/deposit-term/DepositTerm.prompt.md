Use DepositTerm for a fixed or recurring deposit: where the term stands today, what it earns, what it pays at maturity, and what closing early would pay instead.

```jsx
import { DepositTerm } from '@mifos/kasturi';
<DepositTerm kind="fixed" termLabel="12 months" principal={250000} rate={9.5} rateBasis="p.a., compounded quarterly"
  startDate="2026-03-14" maturityDate="2027-03-14" today="2026-10-07" interestToDate={13588.84} maturityAmount={274609.57}
  onMaturity="Renew principal for 12 months at the rate then in force; pay interest to SA-0042-118736"
  earlyClosure={{ amount: 258417.3, basis: 'Rate reduced by 1.0 pp for closing before term' }} />
<DepositTerm kind="recurring" termLabel="24 months" instalment={5000} paid={{ done: 9, total: 24, missed: 1, missedAt: [6] }} depositedToDate={45000} rate={8} … state="overdue" />
```

- Figures must foot: interest to date equals posted interest plus the accrued part of the current period; maturity amount equals principal plus every period's interest. Derive them from the schedule, never type a round number.
- The rate always carries its basis. Early closure states the payout and the rule that produced it.
- The recurring strip shows paid, missed and due instalments by shape and label as well as tint.

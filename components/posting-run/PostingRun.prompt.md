Use PostingRun for any batch that writes money to many accounts: interest posting, charge application, accrual runs.

```jsx
import { PostingRun } from '@mifos/kasturi';
<PostingRun title="Savings interest" product="6 products" period={{ from: '2026-09-01', to: '2026-09-30' }} state="review"
  accounts={{ total: 18902, done: 18899, exceptions: 3 }} amount={3402118.4} withheld={510317.76}
  stages={[{ label: 'Accrue', detail: 'Daily, 30 days', state: 'done' }, { label: 'Calculate', state: 'done' }, { label: 'Review', detail: '3 exceptions', state: 'current' }, { label: 'Post', state: 'todo' }]}
  exceptions={[{ account: 'SA-0042-088410', client: 'Fatuma Hassan', reason: 'Account blocked by court order', amount: 41.2 }]} />
```

- The strip shows gross, tax withheld and net to credit, so the figure on the Post button is visible before anyone presses it.
- States: scheduled · running · review · posted · failed. Nothing posts while exceptions remain; the component says so in words.
- Progress is a count of accounts, never an animated figure.
- The stages are an Astryx Stepper; the running bar is an Astryx ProgressBar.

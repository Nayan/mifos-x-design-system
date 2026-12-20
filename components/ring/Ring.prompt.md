Use Ring for one share of a whole with the figure in the middle: how much of a loan is repaid, how much of a target is met.

```jsx
import { Ring } from '@mifos/kasturi';
<Ring title="Repaid" share={0.62}><strong>62%</strong><span>repaid</span></Ring>
<Ring title="Repaid" share={0.38} tone="warning">…</Ring>   // a loan in arrears
<Ring title="Repaid" share={null}>Pending</Ring>             // no arc: not disbursed
```

- `share` is 0 to 1. `title` and the share are what a screen reader hears ("Repaid: 62%"); the middle is shown, not read.
- `tone`: accent (default), warning, error, neutral. The tone is the loan's state, decided by the app.
- Kasturi's own SVG, so it renders on the server. Not for parts of a whole (use Donut).

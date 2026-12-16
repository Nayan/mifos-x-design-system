Use KpiTile for a headline figure at the top of a dashboard region; 3–5 per row, one density.

```jsx
import { KpiTile } from '@mifos/kasturi';
<KpiTile label="Gross loan book" amount={372741856.4} delta={12450000} deltaBasis="vs 30 Sept 2026"
  provenance={{ source: 'Loan ledger', record: 'GL-1101 + GL-1102', formula: 'Σ principal outstanding, active loans', computedAt: '2026-10-07T15:42:00Z' }}
  asOf="2026-10-07T15:42:00Z" />
<KpiTile label="Portfolio at risk 30+" amount={6.4} unit="%" delta={0.3} deltaBasis="vs 30 Sept 2026" polarity="down-good" />
```

- Delta colour comes from `polarity`, never from sign: a rising portfolio at risk is unfavourable. Always give `deltaBasis`.
- Missing data → `unavailableReason`; never pass 0 for unknown. Not yet computed → `isLoading`.
- `variant="card"` is an Astryx Card; `variant="flush"` sits in a strip inside a Section with `padding={0}`.

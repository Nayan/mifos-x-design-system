Use Section for every content region on a page: a square surface with a hairline, a header, and an optional as-of.

```jsx
import { Section } from '@mifos/kasturi';
<Section title="Repayment schedule" description="Monthly, declining balance, 24 instalments" count="5 of 24" asOf={iso} padding={0} actions={[{ label: 'Full schedule', icon: <Icon icon="kasturi:arrow-right" /> }]}>
  <LedgerTable … />
</Section>
<Section title="Agent" tone="agent">…</Section>
```

- `padding={0}` removes the inner padding for edge-to-edge tables and KPI strips. The box is Astryx Section; the header is Kasturi's.
- The as-of in the header covers every figure inside; a figure region without one is a defect.
- `tone="agent"` tints the body, never the whole section; the agent surface only ever sits on a surface.

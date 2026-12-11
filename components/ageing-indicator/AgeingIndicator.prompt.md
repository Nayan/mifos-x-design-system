Use AgeingIndicator for portfolio DPD distribution (collections, non-performing dashboards) or a single account's DPD in a row.

```jsx
import { AgeingIndicator } from '@mifos/kasturi';
<AgeingIndicator title="Portfolio ageing" buckets={[{amount:3.91e9,count:18240},{amount:4.2e8,count:2110},{amount:2.1e8,count:964},{amount:1.4e8,count:612},{amount:1.6e8,count:701}]} />
<AgeingIndicator variant="inline" dpd={47} />   // full circle · 47 DPD
```

- Buckets are fixed at five; a tenant's regulatory buckets map onto them (India's RBI SMA-0/1/2 and non-performing are 2–5). Relabel via `labels`, don't add buckets.
- Use StatusChip family="ageing" when the bucket is a filterable state; AgeingIndicator when the number of days matters.

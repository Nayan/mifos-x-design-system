Use AuditTrailRow inside an `<ol>` for any record's history: loan account, mandate, user permissions, agent proposals.

```jsx
import { AuditTrailRow } from '@mifos/kasturi';
<ol style={{ margin: 0, padding: 0 }}>
  <AuditTrailRow isFirst at="2026-10-07T08:42:00Z" actor={{ name: 'Grace Wambui', role: 'Branch operations manager' }}
    action="approved late-payment interest waiver on" target="LN-0042-104017"
    changes={[{ field: 'Late-payment interest', from: 4250, to: 0, kind: 'money' }]} reason="Direct debit returned during a bank-side outage, ref DD-RET-2610050112" eventId="EVT-9F21A7" />
  <AuditTrailRow isLast at="…" actor={{ name: 'Collections agent', kind: 'agent', on: 'Grace Wambui' }} action="proposed waiver on" target="LN-0042-104017" />
</ol>
```

- Rows are read-only. Newest first. Agent and system actors are always tagged in text, not by colour.
- Money changes pass `kind: 'money'` so before/after use the figure grammar.

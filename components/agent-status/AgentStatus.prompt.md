Use AgentStatus wherever an agent works beside the operator: above the region it is changing, never in a floating bubble.

```jsx
import { AgentStatus } from '@mifos/kasturi';
<AgentStatus agent="Reconciliation agent" state="working" task="matching direct debit returns to instalments" progress={{ done: 9, total: 14, unit: 'allocations' }} actions={[{ label: 'Pause', onClick }]} />
<AgentStatus agent="Collections agent" state="done" changes={['Proposed Ksh 4,250.00 late-payment interest waiver on LN-0042-104017']} confidence={{ level: 'medium', basis: 'return code R03 is bank-side' }} sources={['DD-RET-2610050112', 'EVT-9E77C2']} />
```

- Astryx Spinner, Icon, Link and ProgressBar inside Kasturi's agent surface.
- Third person, named by job. Never "I". Never colour alone: state is a word plus a shape.
- An agent never posts. Anything that moves money goes through the human confirm; the agent's work appears in AuditTrailRow as kind="agent".

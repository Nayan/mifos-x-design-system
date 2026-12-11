Put one AsOfChip on every figure region (KPI band, totals band, statement header) so nobody reads a number without its time.

```jsx
import { AsOfChip } from '@mifos/kasturi';
<AsOfChip asOf="2026-10-07T15:42:00Z" />                                      // as of 07 Oct 2026 18:42 EAT
<AsOfChip asOf="2026-10-07T03:45:00Z" businessDate="2026-10-06" state="stale" onRefresh={refresh} />
<AsOfChip asOf="2026-10-07T15:42:00Z" state="refreshing" />
```

- fresh: clock + neutral tint. stale: warning triangle + "Stale ·" + warning tint + Refresh. refreshing: rotating refresh glyph (processing), no layout shift.
- Agent "Syncing → Synchronized" is this chip's refreshing → fresh transition.
